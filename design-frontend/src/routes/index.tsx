import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Clapperboard,
  Cpu,
  Gamepad2,
  Hash,
  LayoutGrid,
  Loader2,
  MessageSquare,
  PlayCircle,
  RefreshCw,
  Search,
  Tv,
  Wifi,
  WifiOff,
  Database,
  AlertCircle,
  X,
  Bookmark,
  Sparkles,
  ChevronRight,
  Star,
  PlusCircle,
} from "lucide-react";
import { toast } from "sonner";
import { GameShowcaseCard } from "@/components/games";
import { NexusLogo } from "@/components/layout/NexusLogo";
import {
  CATEGORY_TABS,
  type CategoryId,
} from "@/data/showcase-games";
import { API_BASE_URL, checkBackendHealth } from "@/services/api";
import { useGames } from "@/hooks/useGames";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NEXUS Showcase — Acción, Terror y Ciencia Ficción" },
      {
        name: "description",
        content:
          "Hub de videojuegos NEXUS Showcase con apartados de Acción, Terror y Ciencia Ficción.",
      },
      { property: "og:title", content: "NEXUS Showcase — Gaming Discovery Hub" },
      {
        property: "og:description",
        content:
          "Explora los 4 apartados del catálogo NEXUS: Todos, Acción, Terror y Ciencia Ficción.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [syncing, setSyncing] = useState(false);
  const [backendStatus, setBackendStatus] = useState<"idle" | "online" | "offline">("idle");
  const [activeNav, setActiveNav] = useState<"showcase" | "admin" | "hardware" | "reels" | "nexus">(
    "showcase",
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const { data, isLoading, isFetching, refetch } = useGames();
  const games = data?.games ?? [];
  const dataSource = data?.source ?? "fallback";

  useEffect(() => {
    try {
      const saved = localStorage.getItem("nexus-bookmarks");
      if (saved) setBookmarkedIds(JSON.parse(saved));
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("nexus-bookmarks", JSON.stringify(bookmarkedIds));
    } catch {
      /* ignore */
    }
  }, [bookmarkedIds]);

  const filteredGames = useMemo(() => {
    let list = games;
    if (activeCategory !== "all") {
      list = list.filter((g) => g.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.shortName.toLowerCase().includes(q) ||
          g.tags.some((t) => t.toLowerCase().includes(q)) ||
          g.description.toLowerCase().includes(q) ||
          g.subtitle.toLowerCase().includes(q),
      );
    }
    return list;
  }, [games, activeCategory, searchQuery]);

  const featuredGame = useMemo(() => {
    if (games.length === 0) return null;
    const bookmarked = games.find((g) => bookmarkedIds.includes(g.id));
    if (bookmarked) return bookmarked;
    return [...games].sort((a, b) => b.metascore - a.metascore)[0];
  }, [games, bookmarkedIds]);

  useEffect(() => {
    if (data?.source === "api") {
      toast.success("Juegos cargados desde la base de datos", {
        description: `${games.length} título(s) encontrados`,
      });
    } else if (data?.error) {
      toast.message("Usando catálogo demo", {
        description: data.error,
      });
    }
  }, [data?.source]);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 50);
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "/" || (e.key === "k" && (e.metaKey || e.ctrlKey))) && !searchOpen) {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === "Escape" && searchOpen) {
        setSearchOpen(false);
        setSearchQuery("");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen]);

  const handleToggleBookmark = useCallback((id: string) => {
    setBookmarkedIds((prev) => {
      const exists = prev.includes(id);
      toast(exists ? "Eliminado de guardados" : "Guardado en tu biblioteca");
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  }, []);

  const handleSyncRender = async () => {
    setSyncing(true);
    toast.info("Conectando con Render...", {
      description: "Cold start puede tardar unos segundos.",
    });
    const result = await checkBackendHealth();
    await refetch();
    setSyncing(false);
    if (result.online) {
      setBackendStatus("online");
      toast.success("Backend conectado", { description: API_BASE_URL });
    } else {
      setBackendStatus("offline");
    }
  };

  const handleCategoryChange = (id: CategoryId) => {
    setActiveCategory(id);
    setSearchQuery("");
    if (window.innerWidth < 768) {
      gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const categoryLabel =
    CATEGORY_TABS.find((t) => t.id === activeCategory)?.label ?? "Todos";

  return (
    <div className="flex min-h-screen flex-col bg-[#0a0b10] text-white">
      {/* Ambient background glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 size-[500px] rounded-full bg-cyan-500/5 blur-[120px]" />
        <div className="absolute top-1/3 -right-20 size-[400px] rounded-full bg-violet-500/5 blur-[100px]" />
        <div className="absolute bottom-0 left-1/2 size-[600px] -translate-x-1/2 rounded-full bg-orange-500/3 blur-[140px]" />
      </div>

      {/* ===== HEADER ===== */}
      <header className="fixed top-0 z-50 w-full border-b border-white/6 bg-[#0a0b10]/80 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-4 py-3 md:px-6">
          <div className="flex items-center justify-between">
            <NexusLogo size="md" />

            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={handleSyncRender}
                disabled={syncing}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-[11px] font-bold tracking-wider text-white/60 uppercase transition-all hover:border-cyan-400/30 hover:text-cyan-300 disabled:opacity-50 active:scale-95"
              >
                {syncing ? (
                  <Loader2 className="size-3.5 animate-spin text-cyan-400" />
                ) : backendStatus === "online" ? (
                  <Wifi className="size-3.5 text-cyan-400" />
                ) : backendStatus === "offline" ? (
                  <WifiOff className="size-3.5 text-rose-400" />
                ) : (
                  <RefreshCw className="size-3.5" />
                )}
                <span className="hidden sm:inline">
                  {syncing ? "Sync..." : "API"}
                </span>
              </button>

              <button
                type="button"
                aria-label="Buscar"
                onClick={() => setSearchOpen(true)}
                className="flex size-10 items-center justify-center rounded-full text-white/50 transition-all hover:bg-white/8 hover:text-white active:scale-95"
              >
                <Search className="size-5" />
              </button>

              <div className="relative">
                <div className="flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-teal-500 text-sm font-bold text-slate-900 shadow-lg shadow-cyan-500/30">
                  NX
                </div>
                {bookmarkedIds.length > 0 && (
                  <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-orange-400 text-[9px] font-bold text-slate-900">
                    {bookmarkedIds.length}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Quick tags */}
          <div className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 md:mx-0 md:px-0">
            {games.slice(0, 8).map((game) => (
              <a
                key={game.id}
                href={`#${game.slug}`}
                onClick={() => setActiveCategory("all")}
                className="whitespace-nowrap rounded-full bg-white/5 px-3 py-1 font-mono text-xs text-white/50 ring-1 ring-white/8 transition-all hover:bg-white/10 hover:text-cyan-300 active:scale-95"
              >
                {game.shortName}
              </a>
            ))}
            {dataSource === "api" && (
              <span className="inline-flex items-center gap-1 rounded-full bg-cyan-500/15 px-2.5 py-1 font-mono text-[10px] font-bold text-cyan-300">
                <Database className="size-3" />
                DB
              </span>
            )}
          </div>
        </div>
      </header>

      {/* ===== SEARCH OVERLAY ===== */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-[#0a0b10]/90 px-4 pt-[18vh] backdrop-blur-xl animate-fade-in"
          onClick={() => {
            setSearchOpen(false);
            setSearchQuery("");
          }}
        >
          <div
            className="w-full max-w-lg animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#161820] p-3.5 shadow-2xl shadow-black/50">
              <Search className="size-5 shrink-0 text-cyan-400" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar juegos, tags, géneros..."
                className="flex-1 bg-transparent text-base text-white outline-none placeholder:text-white/35"
                autoComplete="off"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="rounded-full p-1 text-white/40 hover:text-white"
                >
                  <X className="size-4" />
                </button>
              )}
              <kbd className="hidden rounded bg-white/8 px-1.5 py-0.5 font-mono text-[10px] text-white/30 sm:inline">
                ESC
              </kbd>
            </div>
            {searchQuery && (
              <p className="mt-2 px-1 font-mono text-xs text-white/40">
                {filteredGames.length} resultado
                {filteredGames.length !== 1 ? "s" : ""}
              </p>
            )}
          </div>
        </div>
      )}

      <main className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col pt-[6.5rem] pb-28">
        {/* ===== HERO ===== */}
        {featuredGame && !isLoading && !searchQuery && activeCategory === "all" && (
          <section className="relative mx-4 overflow-hidden rounded-3xl md:mx-6 animate-fade-in-up">
            <div className="relative min-h-[240px] w-full sm:min-h-[280px] md:min-h-[320px]">
              <img
                src={featuredGame.image}
                alt={featuredGame.imageAlt}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a0b10] via-[#0a0b10]/75 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b10] via-transparent to-[#0a0b10]/30" />

              <div className="relative flex h-full min-h-[240px] flex-col justify-end p-5 sm:min-h-[280px] sm:p-8 md:min-h-[320px] md:p-10">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/20 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-300 ring-1 ring-cyan-400/30">
                    <Sparkles className="size-3 animate-float" />
                    Destacado
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-orange-500/20 px-2.5 py-1 font-mono text-[10px] font-bold text-orange-300 ring-1 ring-orange-400/30">
                    <Star className="size-3 fill-current" />
                    META {featuredGame.metascore}
                  </span>
                </div>

                <h1 className="max-w-2xl font-display text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl md:text-5xl">
                  {featuredGame.title}
                </h1>

                <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/60 sm:text-base line-clamp-2">
                  {featuredGame.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={`#${featuredGame.slug}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 px-5 py-2.5 font-display text-sm font-bold text-slate-900 shadow-lg shadow-cyan-500/30 transition-all hover:brightness-110 active:scale-95"
                  >
                    Ver ficha
                    <ChevronRight className="size-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleToggleBookmark(featuredGame.id)}
                    className={`inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 font-mono text-xs font-bold uppercase ring-1 ring-white/10 transition-all hover:bg-white/15 active:scale-95 ${
                      bookmarkedIds.includes(featuredGame.id)
                        ? "text-cyan-300"
                        : "text-white/70"
                    }`}
                  >
                    <Bookmark
                      className={`size-4 ${bookmarkedIds.includes(featuredGame.id) ? "fill-current" : ""}`}
                    />
                    {bookmarkedIds.includes(featuredGame.id) ? "Guardado" : "Guardar"}
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ===== CATEGORY TABS ===== */}
        <section
          aria-label="Categorías"
          className="sticky top-[72px] z-40 mt-5 border-y border-white/6 bg-[#0a0b10]/85 px-4 py-3 backdrop-blur-xl md:px-6"
        >
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              const colors =
                tab.accent === "crimson"
                  ? "bg-rose-500 text-white shadow-lg shadow-rose-500/30"
                  : tab.accent === "ember"
                    ? "bg-orange-500 text-white shadow-lg shadow-orange-500/30"
                    : "bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-900 shadow-lg shadow-cyan-500/30";

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleCategoryChange(tab.id)}
                  className={`whitespace-nowrap rounded-full px-5 py-2 font-mono text-[11px] font-bold tracking-wider uppercase transition-all duration-200 active:scale-95 ${
                    isActive
                      ? colors
                      : "bg-white/5 text-white/50 ring-1 ring-white/8 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* ===== GRID ===== */}
        <div ref={gridRef} className="px-4 py-6 md:px-6">
          <div className="mb-5 flex items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                {searchQuery ? `\u201C${searchQuery}\u201D` : categoryLabel}
              </h2>
              <p className="mt-0.5 font-mono text-xs text-white/40">
                {filteredGames.length} juego
                {filteredGames.length !== 1 ? "s" : ""}
                {bookmarkedIds.length > 0 &&
                  activeCategory === "all" &&
                  !searchQuery && (
                    <span className="ml-2 text-cyan-400">
                      · {bookmarkedIds.length} guardado
                      {bookmarkedIds.length !== 1 ? "s" : ""}
                    </span>
                  )}
              </p>
            </div>
          </div>

          {!isLoading && dataSource === "fallback" && (
            <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3 text-sm text-white/50 animate-fade-in">
              <AlertCircle className="mt-0.5 size-4 shrink-0 text-orange-400" />
              <p>
                Catálogo demo. Conecta el backend en{" "}
                <code className="rounded bg-white/8 px-1.5 py-0.5 font-mono text-xs text-cyan-300">
                  /videojuegos
                </code>{" "}
                para datos en vivo.
              </p>
            </div>
          )}

          {isLoading || syncing || isFetching ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div
                  key={item}
                  className="overflow-hidden rounded-2xl border border-white/6 bg-[#12141c]"
                >
                  <div className="aspect-[16/10] animate-shimmer" />
                  <div className="flex flex-col gap-3 p-5">
                    <div className="h-3 w-1/3 animate-shimmer rounded" />
                    <div className="h-6 w-3/4 animate-shimmer rounded" />
                    <div className="h-12 w-full animate-shimmer rounded" />
                    <div className="h-11 w-full animate-shimmer rounded-xl" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredGames.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-white/10 py-20 text-center animate-fade-in">
              <Gamepad2 className="size-14 text-white/20" />
              <p className="font-display text-lg font-semibold text-white/80">
                No hay juegos aquí
              </p>
              <p className="max-w-xs text-sm text-white/40">
                {searchQuery
                  ? "Prueba otra búsqueda."
                  : "Cambia de categoría o añade títulos al backend."}
              </p>
              {(searchQuery || activeCategory !== "all") && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory("all");
                  }}
                  className="mt-2 rounded-full bg-cyan-400 px-5 py-2 font-mono text-xs font-bold uppercase text-slate-900"
                >
                  Ver todos
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredGames.map((game, i) => (
                <GameShowcaseCard
                  key={game.id}
                  game={game}
                  bookmarked={bookmarkedIds.includes(game.id)}
                  onToggleBookmark={handleToggleBookmark}
                  index={i}
                />
              ))}
            </div>
          )}
        </div>

        {/* ===== FOOTER ===== */}
        <footer className="mt-8 border-t border-white/6 px-4 py-10 md:px-6">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <NexusLogo size="sm" />
                <p className="mt-3 max-w-sm text-sm text-white/40">
                  The apex gaming showcase. Ray-traced previews, deep lore vaults
                  and next-gen benchmarks.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-8">
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-400">
                    Portals
                  </span>
                  {games.slice(0, 4).map((g) => (
                    <a
                      key={g.id}
                      href={`#${g.slug}`}
                      className="text-sm text-white/40 transition-colors hover:text-cyan-300"
                    >
                      {g.shortName}
                    </a>
                  ))}
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-orange-400">
                    Hardware
                  </span>
                  <span className="text-sm text-white/40">DirectX Raytracing</span>
                  <span className="text-sm text-white/40">DLSS 3.5 & FSR 3</span>
                  <span className="text-sm text-white/40">OLED HDR Rigs</span>
                  <span className="text-sm text-white/40">Audio Spatial</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/6 pt-6">
              <div className="flex items-center gap-2">
                {[Gamepad2, PlayCircle, Hash, Tv].map((Icon, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="flex size-9 items-center justify-center rounded-full bg-white/5 text-white/40 transition-all hover:bg-white/10 hover:text-cyan-300 active:scale-95"
                  >
                    <Icon className="size-4" />
                  </button>
                ))}
              </div>
              <span className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-[10px] font-bold text-cyan-400">
                4K UHD HDR
              </span>
            </div>

            <p className="text-center font-mono text-[11px] text-white/25">
              © 2025 NEXUS GAMES SHOWCASE · ALL RIGHTS RESERVED
            </p>
          </div>
        </footer>
      </main>

      {/* ===== BOTTOM NAV ===== */}
      <nav
        aria-label="Navegación principal"
        className="fixed bottom-0 z-50 w-full border-t border-white/6 bg-[#0a0b10]/90 backdrop-blur-2xl safe-bottom"
      >
        <div className="mx-auto flex h-[4.25rem] max-w-lg items-center justify-around px-2">
          {(
            [
              { id: "showcase", label: "Showcase", icon: LayoutGrid },
              { id: "admin", label: "Catálogo", icon: PlusCircle },
              { id: "hardware", label: "Hardware", icon: Cpu },
              { id: "reels", label: "Reels", icon: Clapperboard },
              { id: "nexus", label: "Nexus", icon: MessageSquare },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = activeNav === item.id;
            if (item.id === "admin") {
              return (
                <Link
                  key={item.id}
                  to="/admin"
                  className={`relative flex min-h-[52px] min-w-[56px] flex-col items-center justify-center gap-0.5 rounded-xl transition-all active:scale-95 ${
                    active ? "text-cyan-300" : "text-white/35 hover:text-white/70"
                  }`}
                >
                  <Icon className={`size-5 ${active ? "scale-110" : ""}`} />
                  <span className="font-mono text-[9px] font-bold uppercase tracking-wide">
                    {item.label}
                  </span>
                </Link>
              );
            }
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => {
                  setActiveNav(item.id);
                  if (item.id === "showcase") {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  } else {
                    toast.info(`${item.label} — próximamente`);
                  }
                }}
                className={`relative flex min-h-[52px] min-w-[56px] flex-col items-center justify-center gap-0.5 rounded-xl transition-all active:scale-95 ${
                  active ? "text-cyan-300" : "text-white/35 hover:text-white/70"
                }`}
              >
                <Icon className={`size-5 ${active ? "scale-110" : ""}`} />
                <span className="font-mono text-[9px] font-bold uppercase tracking-wide">
                  {item.label}
                </span>
                {active && (
                  <span className="absolute bottom-1 h-0.5 w-5 rounded-full bg-cyan-400" />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
