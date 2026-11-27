import { toast } from "sonner";

const DEFAULT_API_URL = "https://fast-api-3-0.onrender.com";

export const API_BASE_URL = (
  import.meta.env["VITE_API_URL"] || DEFAULT_API_URL
).replace(/\/+$/, "");

export interface ApiRequestOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  timeoutMs?: number;
  silentError?: boolean;
}

export class ApiError extends Error {
  status: number | null;
  isCorsOrNetwork: boolean;

  constructor(message: string, status: number | null, isCorsOrNetwork = false) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.isCorsOrNetwork = isCorsOrNetwork;
  }
}

function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return (
      window.localStorage.getItem("token") ||
      window.localStorage.getItem("access_token")
    );
  } catch {
    return null;
  }
}

export async function apiFetch<T>(
  endpoint: string,
  options: ApiRequestOptions = {},
): Promise<T> {
  const { body, timeoutMs = 45000, silentError = false, headers, ...rest } = options;
  const url = endpoint.startsWith("http")
    ? endpoint
    : `${API_BASE_URL}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;

  const token = getAuthToken();
  const mergedHeaders = new Headers(headers);
  mergedHeaders.set("Content-Type", "application/json");
  mergedHeaders.set("Accept", "application/json");
  if (token) {
    mergedHeaders.set("Authorization", `Bearer ${token}`);
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const fetchInit: RequestInit = {
      ...rest,
      mode: "cors",
      credentials: "include",
      headers: mergedHeaders,
      signal: controller.signal,
    };
    if (body !== undefined) {
      fetchInit.body = JSON.stringify(body);
    }
    const response = await fetch(url, fetchInit);

    clearTimeout(timer);

    if (!response.ok) {
      let detail = `Error HTTP ${response.status}`;
      try {
        const errJson = (await response.json()) as { detail?: string; message?: string };
        detail = errJson.detail || errJson.message || detail;
      } catch {
        // ignore non-json error body
      }
      const err = new ApiError(detail, response.status, false);
      if (!silentError) {
        toast.error("Error del servidor Render", { description: detail });
      }
      throw err;
    }

    if (response.status === 204) {
      return undefined as T;
    }

    return (await response.json()) as T;
  } catch (error) {
    clearTimeout(timer);
    if (error instanceof ApiError) throw error;

    const isAbort = error instanceof DOMException && error.name === "AbortError";
    const message = isAbort
      ? "El servidor de Render tardó demasiado en responder (arranque en frío)."
      : "Error de red o bloqueo por CORS al conectar con Render.";

    if (!silentError) {
      toast.error(isAbort ? "Cold start en Render" : "Error de red / CORS", {
        description: message,
      });
    }
    throw new ApiError(message, null, true);
  }
}

export async function checkBackendHealth(): Promise<{ online: boolean; data?: unknown }> {
  try {
    const data = await apiFetch<unknown>("/", { method: "GET", timeoutMs: 25000, silentError: false });
    return { online: true, data };
  } catch {
    return { online: false };
  }
}