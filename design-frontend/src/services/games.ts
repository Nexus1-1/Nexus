import { apiFetch, ApiError } from "@/services/api";
import type { DbVideojuego, ShowcaseGame } from "@/types/game";
import { SHOWCASE_GAMES } from "@/data/showcase-games";

/**
 * Intenta obtener los videojuegos desde el backend (FastAPI en Render).
 * Endpoints probados en orden: /videojuegos, /games, /api/videojuegos
 * Si falla o la respuesta no tiene la forma esperada, se usa el catálogo
 * de showcase (fallback) para que la UI nunca quede vacía.
 */
export async function fetchGamesFromApi(): Promise<{
  games: ShowcaseGame[];
  source: "api" | "fallback";
  error?: string;
}> {
  const endpoints = ["/videojuegos", "/games", "/api/videojuegos", "/api/games"];

  for (const endpoint of endpoints) {
    try {
      const data = await apiFetch<DbVideojuego[] | { items?: DbVideojuego[]; data?: DbVideojuego[] }>(
        endpoint,
        { method: "GET", silentError: true, timeoutMs: 20000 },
      );

      const list = Array.isArray(data)
        ? data
        : Array.isArray((data as any)?.items)
          ? (data as any).items
          : Array.isArray((data as any)?.data)
            ? (data as any).data
            : null;

      if (!list || list.length === 0) continue;

      const mapped = list.map(mapDbGameToShowcase).filter(Boolean) as ShowcaseGame[];
      if (mapped.length > 0) {
        return { games: mapped, source: "api" };
      }
    } catch (err) {
      // Silencioso: probamos el siguiente endpoint
      if (err instanceof ApiError && err.status === 404) continue;
    }
  }

  return {
    games: SHOWCASE_GAMES,
    source: "fallback",
    error:
      "No se pudo cargar desde la base de datos. Usando catálogo de demostración. Verifica que el endpoint /videojuegos o /games exista en el backend.",
  };
}

function mapDbGameToShowcase(raw: DbVideojuego): ShowcaseGame | null {
  if (!raw || !raw.id) return null;

  const title =
    (raw.title as string) ||
    (raw.nombre as string) ||
    (raw.name as string) ||
    `Juego ${String(raw.id).slice(0, 8)}`;

  const description =
    (raw.description as string) ||
    (raw.descripcion as string) ||
    (raw.valoracion ? `Valoración: ${raw.valoracion}` : "Sin descripción disponible.");

  const image =
    (raw.image as string) ||
    (raw.imagen as string) ||
    "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80";

  const categoryRaw = (
    (raw.category as string) ||
    (raw.categoria as string) ||
    "accion"
  ).toLowerCase();

  let category: ShowcaseGame["category"] = "accion";
  if (categoryRaw.includes("terror") || categoryRaw.includes("horror")) category = "terror";
  else if (
    categoryRaw.includes("ciencia") ||
    categoryRaw.includes("sci") ||
    categoryRaw.includes("ficcion")
  )
    category = "ciencia-ficcion";

  const themes: ShowcaseGame["theme"][] = ["cyber", "ember", "ember-soft", "crimson"];
  const theme = themes[Math.abs(hashCode(String(raw.id))) % themes.length];

  const metascore =
    typeof raw.metascore === "number"
      ? raw.metascore
      : typeof raw.rating === "number"
        ? Math.round(raw.rating)
        : typeof raw.valoracion === "number"
          ? Math.round(Number(raw.valoracion))
          : 80;

  return {
    id: String(raw.id),
    slug: slugify(title) || String(raw.id),
    shortName: title.split(":")[0].trim().slice(0, 18) || "Juego",
    category,
    theme,
    badge: raw.valoracion ? `Valoración ${raw.valoracion}` : "Desde DB",
    metascore: Math.min(99, Math.max(1, metascore)),
    image,
    imageAlt: title,
    tags: ["Base de datos", category],
    title,
    subtitle: raw.created_at
      ? `Agregado • ${new Date(raw.created_at).toLocaleDateString("es-ES")}`
      : "Desde base de datos",
    description,
    ctaLabel: "Ver detalles",
    ctaIcon: "info",
    secondaryAction: "bookmark",
    valoracion: raw.valoracion as any,
    created_at: raw.created_at,
  };
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 40);
}

function hashCode(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}
