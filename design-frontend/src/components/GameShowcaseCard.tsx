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
import type { ShowcaseGame } from "@/data/showcase-games";

interface GameShowcaseCardProps {
  game: ShowcaseGame;
  bookmarked: boolean;
  onToggleBookmark: (id: string) => void;
}

const THEME_STYLES = {
  cyber: {
    glow: "bg-cyber/10",
    dot: "bg-cyber glow-cyber",
    badgeText: "text-cyber-fixed",
    metaScore: "text-primary",
    playBtn: "text-primary hover:bg-primary hover:text-on-cyber",
    tagAccent: "text-cyber-fixed",
    subtitle: "text-cyber-dim",
    cta: "bg-cyber text-on-cyber glow-cyber",
    actionHover: "hover:text-cyber",
    specHighlight: "text-cyber-fixed",
  },
  ember: {
    glow: "bg-ember-container/15",
    dot: "bg-ember-fixed glow-ember",
    badgeText: "text-ember",
    metaScore: "text-ember",
    playBtn: "text-ember hover:bg-ember-container hover:text-on-ember",
    tagAccent: "text-ember",
    subtitle: "text-ember",
    cta: "bg-ember-container text-on-ember glow-ember",
    actionHover: "hover:text-ember",
    specHighlight: "text-ember",
  },
  "ember-soft": {
    glow: "bg-ember-fixed/15",
    dot: "bg-ember-fixed glow-ember",
    badgeText: "text-ember-fixed",
    metaScore: "text-ember",
    playBtn: "text-ember-fixed hover:bg-ember hover:text-on-ember",
    tagAccent: "text-ember",
    subtitle: "text-ember-fixed",
    cta: "bg-ember text-on-ember glow-ember",
    actionHover: "hover:text-ember-fixed",
    specHighlight: "text-ember-fixed",
  },
  crimson: {
    glow: "bg-crimson/15",
    dot: "bg-crimson glow-crimson",
    badgeText: "text-crimson-soft",
    metaScore: "text-crimson-soft",
    playBtn: "text-crimson-soft hover:bg-crimson hover:text-on-crimson",
    tagAccent: "text-crimson-soft",
    subtitle: "text-crimson-soft",
    cta: "bg-crimson text-on-crimson glow-crimson",
    actionHover: "hover:text-crimson-soft",
    specHighlight: "text-crimson-soft",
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
}: GameShowcaseCardProps) {
  const style = THEME_STYLES[game.theme];

  const handleShare = () => {
    toast.success(`Enlace copiado: ${game.title}`);
  };

  return (
    <article
      id={game.slug}
      data-game={game.slug}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-surface-container shadow-2xl transition-transform duration-300 hover:scale-[1.01]"
    >
      <div
        className={`pointer-events-none absolute -top-10 -right-10 size-48 rounded-full blur-3xl ${style.glow}`}
      />

      <div className="relative aspect-video w-full overflow-hidden bg-surface-lowest">
        <img
          src={game.image}
          alt={game.imageAlt}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-surface-container/25 to-transparent" />

        <div className="pointer-events-none absolute top-2.5 right-2.5 left-2.5 flex items-center justify-between">
          <div className="pointer-events-auto flex items-center gap-1.5 rounded-full bg-surface-lowest/80 px-2.5 py-1 backdrop-blur-md">
            <span className={`size-2 rounded-full ${style.dot}`} />
            <span
              className={`font-mono text-[11px] font-bold tracking-wider uppercase ${style.badgeText}`}
            >
              {game.badge}
            </span>
          </div>
          <div className="pointer-events-auto flex items-center gap-1.5 rounded-lg bg-surface-lowest/90 px-2.5 py-1 backdrop-blur-md">
            <span className="font-mono text-xs text-outline">META</span>
            <span className={`font-mono text-xs font-bold ${style.metaScore}`}>
              {game.metascore}
            </span>
            <span className="font-mono text-[11px] text-outline-variant">/ 100</span>
          </div>
        </div>

        <button
          type="button"
          aria-label={`Reproducir tráiler de ${game.title}`}
          onClick={() => toast.info(`Tráiler 4K HDR: ${game.title}`)}
          className={`absolute right-2.5 bottom-2.5 flex size-11 items-center justify-center rounded-full bg-surface-highest/80 shadow-lg backdrop-blur-md transition-all ${style.playBtn}`}
        >
          <Play className="size-5 fill-current" />
        </button>
      </div>

      <div className="relative flex flex-1 flex-col gap-3 p-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {game.tags.map((tag, index) => (
            <span key={tag} className="inline-flex items-center gap-1.5">
              {index > 0 && <span className="text-[10px] text-outline-variant">•</span>}
              <span
                className={`font-mono text-[11px] font-bold tracking-widest uppercase ${
                  index === 0 ? style.tagAccent : "text-on-surface-variant"
                }`}
              >
                {tag}
              </span>
            </span>
          ))}
        </div>

        <div className="flex flex-col gap-0.5">
          <h2 className="font-display text-2xl leading-snug font-semibold tracking-tight text-on-surface">
            {game.title}
          </h2>
          <span className={`font-mono text-xs ${style.subtitle}`}>{game.subtitle}</span>
        </div>

        <p className="text-sm leading-relaxed text-on-surface-variant">{game.description}</p>

        {game.specs && (
          <div className="grid grid-cols-2 gap-1.5 pt-1">
            {game.specs.map((spec) => (
              <div key={spec.label} className="flex flex-col rounded bg-surface-high p-2">
                <span className="font-mono text-[10px] font-bold text-outline uppercase">
                  {spec.label}
                </span>
                <span
                  className={`font-mono text-xs ${
                    spec.highlight ? style.specHighlight : "text-on-surface"
                  }`}
                >
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        )}

        {game.chips && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {game.chips.map((chip, idx) => (
              <span
                key={chip}
                className={`rounded bg-surface-high px-2 py-0.5 font-mono text-[11px] font-bold uppercase ${
                  idx === 0
                    ? "text-cyber-fixed"
                    : idx === 1
                      ? "text-ember"
                      : "text-on-surface-variant"
                }`}
              >
                {chip}
              </span>
            ))}
          </div>
        )}

        {game.loreRow && (
          <div className="flex items-center justify-between rounded bg-surface-high p-2.5">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-ember" />
              <span className="font-mono text-xs text-on-surface">{game.loreRow.text}</span>
            </div>
            <span className="font-mono text-[11px] font-bold text-ember-fixed">
              {game.loreRow.badge}
            </span>
          </div>
        )}

        <div className="mt-auto flex items-center gap-2 pt-2">
          <button
            type="button"
            onClick={() => toast.info(`Abriendo ficha oficial de ${game.title}`)}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 font-display text-sm font-semibold tracking-wide transition-transform active:scale-[0.98] ${style.cta}`}
          >
            <CtaIcon icon={game.ctaIcon} />
            <span>{game.ctaLabel}</span>
          </button>

          {game.secondaryAction === "bookmark" ? (
            <button
              type="button"
              aria-label={`Guardar ${game.title}`}
              onClick={() => onToggleBookmark(game.id)}
              className={`flex size-11 items-center justify-center rounded-lg bg-surface-high transition-colors ${
                bookmarked ? "text-cyber" : `text-on-surface ${style.actionHover}`
              }`}
            >
              <Bookmark className={`size-5 ${bookmarked ? "fill-current" : ""}`} />
            </button>
          ) : (
            <button
              type="button"
              aria-label={`Compartir ${game.title}`}
              onClick={handleShare}
              className={`flex size-11 items-center justify-center rounded-lg bg-surface-high text-on-surface transition-colors ${style.actionHover}`}
            >
              <Share2 className="size-5" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}