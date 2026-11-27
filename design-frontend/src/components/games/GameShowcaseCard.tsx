import {
  Bookmark,
  Compass,
  Globe,
  Info,
  Play,
  Share2,
  Skull,
  Sparkles,
  Terminal,
} from "lucide-react";
import { toast } from "sonner";
import type { ShowcaseGame } from "@/types/game";

interface GameShowcaseCardProps {
  game: ShowcaseGame;
  bookmarked: boolean;
  onToggleBookmark: (id: string) => void;
  index?: number;
}

const THEME_STYLES = {
  cyber: {
    glow: "from-cyan-500/20 via-transparent to-transparent",
    ring: "group-hover:ring-cyan-400/40",
    badge: "bg-cyan-500/20 text-cyan-300 border-cyan-400/30",
    dot: "bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]",
    meta: "text-cyan-300",
    play: "bg-cyan-400 text-slate-900 hover:bg-cyan-300",
    cta: "bg-gradient-to-r from-cyan-400 to-teal-400 text-slate-900 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-400/40",
    tag: "text-cyan-300",
    accent: "text-cyan-400",
  },
  ember: {
    glow: "from-orange-500/20 via-transparent to-transparent",
    ring: "group-hover:ring-orange-400/40",
    badge: "bg-orange-500/20 text-orange-300 border-orange-400/30",
    dot: "bg-orange-400 shadow-[0_0_8px_rgba(251,146,60,0.8)]",
    meta: "text-orange-300",
    play: "bg-orange-400 text-slate-900 hover:bg-orange-300",
    cta: "bg-gradient-to-r from-orange-400 to-amber-400 text-slate-900 shadow-lg shadow-orange-500/25 hover:shadow-orange-400/40",
    tag: "text-orange-300",
    accent: "text-orange-400",
  },
  "ember-soft": {
    glow: "from-amber-500/20 via-transparent to-transparent",
    ring: "group-hover:ring-amber-400/40",
    badge: "bg-amber-500/20 text-amber-200 border-amber-400/30",
    dot: "bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,0.7)]",
    meta: "text-amber-300",
    play: "bg-amber-400 text-slate-900 hover:bg-amber-300",
    cta: "bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-900 shadow-lg shadow-amber-500/25 hover:shadow-amber-400/40",
    tag: "text-amber-300",
    accent: "text-amber-400",
  },
  crimson: {
    glow: "from-rose-500/25 via-transparent to-transparent",
    ring: "group-hover:ring-rose-400/40",
    badge: "bg-rose-500/20 text-rose-300 border-rose-400/30",
    dot: "bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.8)]",
    meta: "text-rose-300",
    play: "bg-rose-400 text-white hover:bg-rose-300",
    cta: "bg-gradient-to-r from-rose-500 to-red-500 text-white shadow-lg shadow-rose-500/30 hover:shadow-rose-400/40",
    tag: "text-rose-300",
    accent: "text-rose-400",
  },
} as const;

function CtaIcon({ icon }: { icon: ShowcaseGame["ctaIcon"] }) {
  const cls = "size-4";
  switch (icon) {
    case "globe":
      return <Globe className={cls} />;
    case "terminal":
      return <Terminal className={cls} />;
    case "compass":
      return <Compass className={cls} />;
    case "skull":
      return <Skull className={cls} />;
    default:
      return <Info className={cls} />;
  }
}

export function GameShowcaseCard({
  game,
  bookmarked,
  onToggleBookmark,
  index = 0,
}: GameShowcaseCardProps) {
  const style = THEME_STYLES[game.theme];
  const delay = Math.min(index, 5) * 60;

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: game.title, text: game.description });
      } else {
        await navigator.clipboard.writeText(
          `${window.location.origin}/#${game.slug}`,
        );
        toast.success(`Enlace copiado: ${game.title}`);
      }
    } catch {
      toast.success(`Enlace copiado: ${game.title}`);
    }
  };

  return (
    <article
      id={game.slug}
      data-game={game.slug}
      style={{ animationDelay: `${delay}ms` }}
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-[#12141c] ring-1 ring-white/5 transition-all duration-400 ease-out hover:-translate-y-1.5 hover:border-white/15 hover:shadow-2xl ${style.ring} animate-fade-in-up`}
    >
      {/* Gradient glow blob */}
      <div
        className={`pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br ${style.glow} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
      />

      {/* Image */}
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden">
        <img
          src={game.image}
          alt={game.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#12141c] via-[#12141c]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Top badges */}
        <div className="absolute left-3 right-3 top-3 flex items-start justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider backdrop-blur-md ${style.badge}`}
          >
            <span className={`size-1.5 rounded-full ${style.dot}`} />
            {game.badge}
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg bg-black/60 px-2.5 py-1 font-mono text-[11px] backdrop-blur-md">
            <span className="text-white/40">META</span>
            <span className={`font-bold ${style.meta}`}>{game.metascore}</span>
            <span className="text-white/30">/100</span>
          </span>
        </div>

        {/* Play button */}
        <button
          type="button"
          aria-label={`Tráiler de ${game.title}`}
          onClick={() => toast.info(`Tráiler 4K HDR: ${game.title}`)}
          className={`absolute bottom-3 right-3 flex size-12 items-center justify-center rounded-full shadow-xl transition-all duration-300 hover:scale-110 active:scale-95 ${style.play}`}
        >
          <Play className="ml-0.5 size-5 fill-current" />
        </button>
      </div>

      {/* Body */}
      <div className="relative flex flex-1 flex-col gap-3 p-4 sm:p-5">
        {/* Tags */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {game.tags.map((tag, i) => (
            <span key={tag} className="inline-flex items-center gap-1.5">
              {i > 0 && <span className="text-[9px] text-white/20">•</span>}
              <span
                className={`font-mono text-[10px] font-bold uppercase tracking-widest ${
                  i === 0 ? style.tag : "text-white/45"
                }`}
              >
                {tag}
              </span>
            </span>
          ))}
        </div>

        {/* Title */}
        <div className="flex flex-col gap-0.5">
          <h2 className="font-display text-xl font-bold leading-snug tracking-tight text-white sm:text-[1.35rem]">
            {game.title}
          </h2>
          <span className={`font-mono text-[11px] ${style.accent}`}>
            {game.subtitle}
          </span>
        </div>

        {/* Description */}
        <p className="line-clamp-3 text-sm leading-relaxed text-white/55">
          {game.description}
        </p>

        {/* Specs */}
        {game.specs && (
          <div className="grid grid-cols-2 gap-2">
            {game.specs.map((spec) => (
              <div
                key={spec.label}
                className="flex flex-col rounded-lg bg-white/[0.04] px-2.5 py-2 ring-1 ring-white/5"
              >
                <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-white/35">
                  {spec.label}
                </span>
                <span
                  className={`font-mono text-xs font-medium ${
                    spec.highlight ? style.meta : "text-white/80"
                  }`}
                >
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Chips */}
        {game.chips && (
          <div className="flex flex-wrap gap-1.5">
            {game.chips.map((chip, idx) => (
              <span
                key={chip}
                className={`rounded-md bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide ${
                  idx === 0
                    ? "text-cyan-300"
                    : idx === 1
                      ? "text-orange-300"
                      : "text-white/50"
                }`}
              >
                {chip}
              </span>
            ))}
          </div>
        )}

        {/* Lore row */}
        {game.loreRow && (
          <div className="flex items-center justify-between rounded-lg bg-white/[0.04] px-3 py-2 ring-1 ring-white/5">
            <div className="flex items-center gap-2">
              <Sparkles className="size-3.5 text-amber-400" />
              <span className="font-mono text-xs text-white/70">
                {game.loreRow.text}
              </span>
            </div>
            <span className="font-mono text-[10px] font-bold text-amber-300">
              {game.loreRow.badge}
            </span>
          </div>
        )}

        {/* CTA row */}
        <div className="mt-auto flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() =>
              toast.info(`Abriendo ficha oficial de ${game.title}`)
            }
            className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-display text-sm font-bold tracking-wide transition-all duration-200 active:scale-[0.97] ${style.cta}`}
          >
            <CtaIcon icon={game.ctaIcon} />
            <span className="truncate">{game.ctaLabel}</span>
          </button>

          {game.secondaryAction === "bookmark" ? (
            <button
              type="button"
              aria-label={`Guardar ${game.title}`}
              onClick={() => onToggleBookmark(game.id)}
              className={`flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] ring-1 ring-white/8 transition-all hover:bg-white/10 active:scale-95 ${
                bookmarked ? "text-cyan-300" : "text-white/50 hover:text-white"
              }`}
            >
              <Bookmark
                className={`size-5 ${bookmarked ? "fill-current" : ""}`}
              />
            </button>
          ) : (
            <button
              type="button"
              aria-label={`Compartir ${game.title}`}
              onClick={handleShare}
              className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-white/50 ring-1 ring-white/8 transition-all hover:bg-white/10 hover:text-white active:scale-95"
            >
              <Share2 className="size-5" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
