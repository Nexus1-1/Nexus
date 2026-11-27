import { useState, useEffect, useCallback } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Loader2,
  Plus,
  Pencil,
  Trash2,
  AlertCircle,
  RefreshCw,
  X,
  Save,
  Gamepad2,
} from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "GAMEDEX — Catálogo de Videojuegos" },
      {
        name: "description",
        content: "Tu catálogo de videojuegos. Agrega, edita y borra títulos.",
      },
    ],
  }),
  component: GamedexCatalog,
});

const API_URL = "https://nexus-tl7l.onrender.com";

export type GameItem = {
  id: number | string;
  titulo: string;
  plataforma?: string | null;
  horas?: number | null;
  puntuacion?: number | null;
  valoracion?: number | null;
  precio?: number | null;
  precios?: number | null;
  imagen_url?: string | null;
  image?: string | null;
  created_at?: string | null;
};

type FormState = {
  titulo: string;
  plataforma: string;
  horas: string;
  puntuacion: string;
  precio: string;
  imagen_url: string;
};

const emptyForm: FormState = {
  titulo: "",
  plataforma: "",
  horas: "0",
  puntuacion: "0",
  precio: "0",
  imagen_url: "",
};

function GamedexCatalog() {
  const [games, setGames] = useState<GameItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [editingId, setEditingId] = useState<number | string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<number | string | null>(null);

  const fetchGames = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 90000);

      const res = await fetch(`${API_URL}/videojuegos/`, {
        method: "GET",
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });
      clearTimeout(timer);

      if (!res.ok) {
        const detail = await res.text().catch(() => "");
        throw new Error(
          res.status === 500
            ? "El servidor respondió con error interno (500). Puede estar iniciando o hay un problema en la base de datos."
            : `Error HTTP ${res.status}${detail ? `: ${detail.slice(0, 120)}` : ""}`,
        );
      }

      const data = await res.json();
      const list = Array.isArray(data) ? data : data?.items ?? data?.data ?? [];
      setGames(list);
    } catch (err: unknown) {
      const isAbort = err instanceof DOMException && err.name === "AbortError";
      const message = isAbort
        ? "El servidor de Render tardó demasiado (arranque en frío). Intenta de nuevo en unos segundos."
        : err instanceof Error
          ? err.message
          : "No se pudo cargar el catálogo.";
      setError(message);
      setGames([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGames();
  }, [fetchGames]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.titulo.trim()) {
      toast.error("El título es obligatorio");
      return;
    }

    setSubmitting(true);
    try {
      const body: Record<string, unknown> = {
        titulo: form.titulo.trim(),
      };

      const puntuacion = Number(form.puntuacion);
      if (!Number.isNaN(puntuacion)) {
        body.valoracion = Math.min(10, Math.max(0, puntuacion));
        body.puntuacion = body.valoracion;
      }

      const precio = Number(form.precio);
      if (!Number.isNaN(precio) && precio >= 0) {
        body.precios = precio;
        body.precio = precio;
      }

      if (form.plataforma.trim()) body.plataforma = form.plataforma.trim();
      const horas = Number(form.horas);
      if (!Number.isNaN(horas) && horas >= 0) body.horas = horas;
      if (form.imagen_url.trim()) {
        body.imagen_url = form.imagen_url.trim();
        body.image = form.imagen_url.trim();
      }

      let res: Response;
      if (editingId !== null) {
        res = await fetch(`${API_URL}/videojuegos/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(body),
        });
        if (res.status === 404 || res.status === 405) {
          res = await fetch(`${API_URL}/videojuegos/${editingId}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(body),
          });
        }
      } else {
        res = await fetch(`${API_URL}/videojuegos/`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(body),
        });
      }

      if (!res.ok) {
        let detail = `Error HTTP ${res.status}`;
        try {
          const j = await res.json();
          detail = j.detail || j.message || detail;
          if (Array.isArray(j.detail)) {
            detail = j.detail.map((d: any) => d.msg || JSON.stringify(d)).join(", ");
          }
        } catch {
          /* ignore */
        }
        throw new Error(detail);
      }

      toast.success(editingId !== null ? "Juego actualizado" : "Juego agregado");
      setForm(emptyForm);
      setEditingId(null);
      await fetchGames();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "No se pudo guardar el juego.";
      toast.error("Error al guardar", { description: message });
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (game: GameItem) => {
    setEditingId(game.id);
    setForm({
      titulo: game.titulo || "",
      plataforma: game.plataforma || "",
      horas: game.horas != null ? String(game.horas) : "0",
      puntuacion:
        game.puntuacion != null
          ? String(game.puntuacion)
          : game.valoracion != null
            ? String(game.valoracion)
            : "0",
      precio:
        game.precio != null
          ? String(game.precio)
          : game.precios != null
            ? String(game.precios)
            : "0",
      imagen_url: game.imagen_url || game.image || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: number | string) => {
    setDeleteConfirmId(null);
    try {
      const res = await fetch(`${API_URL}/videojuegos/${id}`, {
        method: "DELETE",
        headers: { Accept: "application/json" },
      });

      if (!res.ok && res.status !== 204) {
        let detail = `Error HTTP ${res.status}`;
        try {
          const j = await res.json();
          detail = j.detail || j.mensaje || j.message || detail;
        } catch {
          /* ignore */
        }
        if (res.status === 404 || res.status === 405) {
          throw new Error(
            "El backend aún no tiene el endpoint DELETE. Solo se soportan listar y crear por ahora.",
          );
        }
        throw new Error(detail);
      }

      toast.success("Juego eliminado");
      setGames((prev) => prev.filter((g) => g.id !== id));
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "No se pudo borrar el juego.";
      toast.error("Error al borrar", { description: message });
    }
  };

  const cancelEdit = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  return (
    <div className="gamedex-root min-h-screen text-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Share+Tech+Mono&display=swap');

        .gamedex-root {
          --gamedex-bg: #020617;
          --gamedex-card: #0a1628;
          --gamedex-input: #0e2a4a;
          --gamedex-cyan: #00e5ff;
          --gamedex-cyan-dim: #00b8d4;
          --gamedex-grid: rgba(0, 180, 255, 0.07);
          background-color: var(--gamedex-bg);
          background-image:
            linear-gradient(var(--gamedex-grid) 1px, transparent 1px),
            linear-gradient(90deg, var(--gamedex-grid) 1px, transparent 1px);
          background-size: 40px 40px;
          font-family: 'Share Tech Mono', ui-monospace, monospace;
        }

        .gamedex-pixel {
          font-family: 'Press Start 2P', cursive;
          letter-spacing: 0.04em;
        }

        .gamedex-title {
          font-family: 'Press Start 2P', cursive;
          font-size: clamp(1.6rem, 6vw, 2.75rem);
          color: #00e5ff;
          text-shadow:
            0 0 8px #00e5ff,
            0 0 20px #00b8d4,
            0 0 40px rgba(0, 229, 255, 0.5);
          line-height: 1.3;
        }

        .gamedex-subtitle {
          font-family: 'Share Tech Mono', monospace;
          color: rgba(0, 229, 255, 0.65);
          font-size: 0.95rem;
          letter-spacing: 0.08em;
        }

        .gamedex-card {
          background: linear-gradient(180deg, #0c1e36 0%, #081422 100%);
          border: 1.5px solid rgba(0, 229, 255, 0.35);
          border-radius: 18px;
          box-shadow:
            0 0 0 1px rgba(0, 180, 255, 0.08),
            0 0 30px rgba(0, 180, 255, 0.12),
            inset 0 1px 0 rgba(255, 255, 255, 0.04);
        }

        .gamedex-label {
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.8rem;
          color: rgba(0, 229, 255, 0.85);
          margin-bottom: 0.35rem;
          display: block;
        }

        .gamedex-input {
          width: 100%;
          background: #0a2744;
          border: 1px solid rgba(0, 180, 255, 0.25);
          border-radius: 10px;
          padding: 0.65rem 0.9rem;
          color: #e0f7ff;
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.95rem;
          outline: none;
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        .gamedex-input:focus {
          border-color: #00e5ff;
          box-shadow: 0 0 0 2px rgba(0, 229, 255, 0.2);
        }
        .gamedex-input::placeholder {
          color: rgba(0, 180, 255, 0.35);
        }

        .gamedex-section-title {
          font-family: 'Press Start 2P', cursive;
          font-size: 0.85rem;
          color: #00e5ff;
          text-shadow: 0 0 10px rgba(0, 229, 255, 0.6);
          margin-bottom: 1.25rem;
        }

        .gamedex-btn-primary {
          background: linear-gradient(180deg, #00e5ff 0%, #0097a7 100%);
          color: #021018;
          font-family: 'Press Start 2P', cursive;
          font-size: 0.65rem;
          padding: 0.85rem 1.4rem;
          border-radius: 10px;
          border: none;
          cursor: pointer;
          text-transform: uppercase;
          box-shadow: 0 0 18px rgba(0, 229, 255, 0.4);
          transition: transform 0.1s, box-shadow 0.15s;
        }
        .gamedex-btn-primary:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 0 28px rgba(0, 229, 255, 0.55);
        }
        .gamedex-btn-primary:disabled {
          opacity: 0.55;
          cursor: not-allowed;
        }

        .gamedex-btn-ghost {
          background: transparent;
          border: 1px solid rgba(0, 180, 255, 0.3);
          color: rgba(0, 229, 255, 0.8);
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.8rem;
          padding: 0.6rem 1rem;
          border-radius: 10px;
          cursor: pointer;
          transition: background 0.15s, border-color 0.15s;
        }
        .gamedex-btn-ghost:hover {
          background: rgba(0, 180, 255, 0.1);
          border-color: #00e5ff;
        }

        .gamedex-game-card {
          background: linear-gradient(160deg, #0c1e36 0%, #071018 100%);
          border: 1px solid rgba(0, 180, 255, 0.22);
          border-radius: 14px;
          overflow: hidden;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .gamedex-game-card:hover {
          border-color: rgba(0, 229, 255, 0.5);
          box-shadow: 0 0 20px rgba(0, 180, 255, 0.15);
        }

        .press-start {
          font-family: 'Press Start 2P', cursive;
          font-size: 0.55rem;
          color: #00e5ff;
          letter-spacing: 0.15em;
          text-shadow: 0 0 8px rgba(0, 229, 255, 0.7);
          animation: blink 1.6s step-end infinite;
        }
        @keyframes blink {
          50% { opacity: 0.35; }
        }
      `}</style>

      <header className="sticky top-0 z-50 border-b border-cyan-500/15 bg-[#020617]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
          <Link
            to="/"
            className="flex items-center gap-2 rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-3 py-1.5 text-xs text-cyan-300/80 transition hover:border-cyan-400/40 hover:text-cyan-300"
          >
            <ArrowLeft className="size-4" />
            <span className="hidden sm:inline">NEXUS</span>
          </Link>
          <button
            type="button"
            onClick={() => fetchGames()}
            disabled={loading}
            className="gamedex-btn-ghost inline-flex items-center gap-1.5 !py-1.5 !px-3"
          >
            {loading ? <Loader2 className="size-3.5 animate-spin" /> : <RefreshCw className="size-3.5" />}
            Recargar
          </button>
        </div>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-3xl px-4 py-8 md:py-12">
        <div className="mb-10 text-center">
          <p className="press-start mb-4 flex items-center justify-center gap-2">
            <span className="text-[0.7rem]">▶</span> PRESS START
          </p>
          <h1 className="gamedex-title mb-3">GAMEDEX</h1>
          <p className="gamedex-subtitle">Tu catálogo de videojuegos</p>
        </div>

        <section className="gamedex-card mb-10 p-5 md:p-7">
          <h2 className="gamedex-section-title">
            {editingId !== null ? "EDITAR JUEGO" : "NUEVO JUEGO"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="gamedex-label">Título</label>
                <input
                  type="text"
                  className="gamedex-input"
                  value={form.titulo}
                  onChange={(e) => setForm((f) => ({ ...f, titulo: e.target.value }))}
                  required
                />
              </div>
              <div>
                <label className="gamedex-label">Plataforma</label>
                <input
                  type="text"
                  className="gamedex-input"
                  value={form.plataforma}
                  onChange={(e) => setForm((f) => ({ ...f, plataforma: e.target.value }))}
                  placeholder="PS5 / PC"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="gamedex-label">Horas</label>
                <input
                  type="number"
                  min={0}
                  step={1}
                  className="gamedex-input"
                  value={form.horas}
                  onChange={(e) => setForm((f) => ({ ...f, horas: e.target.value }))}
                />
              </div>
              <div>
                <label className="gamedex-label">Puntuación (0-10)</label>
                <input
                  type="number"
                  min={0}
                  max={10}
                  step={0.1}
                  className="gamedex-input"
                  value={form.puntuacion}
                  onChange={(e) => setForm((f) => ({ ...f, puntuacion: e.target.value }))}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="gamedex-label">Precio (€)</label>
                <input
                  type="number"
                  min={0}
                  step={0.01}
                  className="gamedex-input"
                  value={form.precio}
                  onChange={(e) => setForm((f) => ({ ...f, precio: e.target.value }))}
                />
              </div>
              <div>
                <label className="gamedex-label">URL de la portada</label>
                <input
                  type="url"
                  className="gamedex-input"
                  value={form.imagen_url}
                  onChange={(e) => setForm((f) => ({ ...f, imagen_url: e.target.value }))}
                  placeholder="https://..."
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button type="submit" disabled={submitting} className="gamedex-btn-primary inline-flex items-center gap-2">
                {submitting ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : editingId !== null ? (
                  <Save className="size-4" />
                ) : (
                  <Plus className="size-4" />
                )}
                {editingId !== null ? "GUARDAR" : "AÑADIR"}
              </button>
              {editingId !== null && (
                <button type="button" onClick={cancelEdit} className="gamedex-btn-ghost">
                  Cancelar
                </button>
              )}
            </div>
          </form>
        </section>

        {loading && (
          <div className="flex flex-col items-center justify-center gap-4 py-16">
            <div className="relative">
              <div className="size-14 rounded-full border-2 border-cyan-500/30 border-t-cyan-400 animate-spin" />
              <Gamepad2 className="absolute inset-0 m-auto size-5 text-cyan-400" />
            </div>
            <p className="gamedex-pixel text-[0.55rem] text-cyan-300/90">
              CARGANDO ÁLBUMES...
            </p>
            <p className="max-w-xs text-center text-xs text-cyan-500/50">
              El servidor gratuito puede tardar casi un minuto en despertar.
            </p>
          </div>
        )}

        {!loading && error && (
          <div className="mb-8 flex items-start gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4">
            <AlertCircle className="mt-0.5 size-5 shrink-0 text-rose-400" />
            <div className="flex-1">
              <p className="font-semibold text-rose-200">Error al cargar</p>
              <p className="mt-1 text-sm text-rose-200/80">{error}</p>
              <button
                type="button"
                onClick={() => fetchGames()}
                className="mt-3 gamedex-btn-ghost !border-rose-500/30 !text-rose-200"
              >
                Reintentar
              </button>
            </div>
          </div>
        )}

        {!loading && !error && games.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
            <Gamepad2 className="size-12 text-cyan-500/25" />
            <p className="gamedex-pixel text-[0.6rem] text-cyan-400/50">SIN JUEGOS</p>
            <p className="text-sm text-cyan-500/40">Usa el formulario de arriba para agregar el primero</p>
          </div>
        )}

        {!loading && games.length > 0 && (
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="gamedex-section-title !mb-0">
                CATÁLOGO ({games.length})
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {games.map((game) => {
                const score = game.puntuacion ?? game.valoracion;
                const price = game.precio ?? game.precios;
                const img = game.imagen_url || game.image;

                return (
                  <article key={String(game.id)} className="gamedex-game-card flex flex-col">
                    {img ? (
                      <div className="relative aspect-[3/4] max-h-48 w-full overflow-hidden bg-[#061018]">
                        <img
                          src={img}
                          alt={game.titulo}
                          className="h-full w-full object-cover object-top"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = "none";
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#081422] via-transparent to-transparent" />
                      </div>
                    ) : null}

                    <div className="flex flex-1 flex-col p-4">
                      <h3 className="gamedex-pixel text-[0.7rem] leading-relaxed text-cyan-100">
                        {game.titulo}
                      </h3>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {game.plataforma && (
                          <span className="rounded border border-cyan-500/25 bg-cyan-500/10 px-2 py-0.5 text-[0.7rem] text-cyan-300/90">
                            {game.plataforma}
                          </span>
                        )}
                        {score != null && (
                          <span className="rounded border border-cyan-500/25 bg-cyan-500/10 px-2 py-0.5 text-[0.7rem] text-cyan-300/90">
                            ★ {score}
                          </span>
                        )}
                        {game.horas != null && (
                          <span className="rounded border border-cyan-500/25 bg-cyan-500/10 px-2 py-0.5 text-[0.7rem] text-cyan-300/90">
                            {game.horas}h
                          </span>
                        )}
                        {price != null && (
                          <span className="rounded border border-cyan-500/25 bg-cyan-500/10 px-2 py-0.5 text-[0.7rem] text-cyan-300/90">
                            {Number(price).toFixed(2)} €
                          </span>
                        )}
                      </div>

                      <p className="mt-2 text-[0.65rem] text-cyan-500/35">
                        ID: {game.id}
                      </p>

                      <div className="mt-auto flex gap-2 pt-4">
                        <button
                          type="button"
                          onClick={() => handleEdit(game)}
                          className="gamedex-btn-ghost flex flex-1 items-center justify-center gap-1.5 !py-2"
                        >
                          <Pencil className="size-3.5" />
                          Editar
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteConfirmId(game.id)}
                          className="flex flex-1 items-center justify-center gap-1.5 rounded-[10px] border border-rose-500/30 bg-rose-500/10 py-2 text-xs text-rose-300 transition hover:border-rose-400/50 hover:bg-rose-500/20"
                        >
                          <Trash2 className="size-3.5" />
                          Borrar
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}
      </main>

      {deleteConfirmId !== null && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm">
          <div className="gamedex-card w-full max-w-sm p-6">
            <h3 className="gamedex-pixel text-[0.7rem] text-cyan-200">
              ¿BORRAR JUEGO?
            </h3>
            <p className="mt-3 text-sm text-cyan-400/60">
              Esta acción no se puede deshacer.
            </p>
            <div className="mt-5 flex gap-2">
              <button
                type="button"
                onClick={() => setDeleteConfirmId(null)}
                className="gamedex-btn-ghost flex-1 !py-2.5"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => handleDelete(deleteConfirmId)}
                className="flex-1 rounded-[10px] bg-rose-500 py-2.5 text-sm font-medium text-white transition hover:bg-rose-400"
              >
                Sí, borrar
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="border-t border-cyan-500/10 py-5 text-center">
        <p className="text-[0.65rem] tracking-wider text-cyan-500/30">
          GAMEDEX · NEXUS · {API_URL}
        </p>
      </footer>
    </div>
  );
}
