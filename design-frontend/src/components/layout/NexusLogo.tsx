interface NexusLogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
}

const SIZES = {
  sm: { icon: 28, text: "text-lg", sub: "text-[9px]" },
  md: { icon: 36, text: "text-xl", sub: "text-[10px]" },
  lg: { icon: 48, text: "text-2xl", sub: "text-xs" },
} as const;

export function NexusLogo({ size = "md", showText = true, className = "" }: NexusLogoProps) {
  const s = SIZES[size];

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Custom geometric logo mark */}
      <div
        className="relative flex shrink-0 items-center justify-center"
        style={{ width: s.icon, height: s.icon }}
      >
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full drop-shadow-[0_0_12px_color-mix(in_oklab,var(--cyber)_45%,transparent)]"
        >
          {/* Outer hex frame */}
          <path
            d="M24 2.5L42.5 13.5V34.5L24 45.5L5.5 34.5V13.5L24 2.5Z"
            stroke="url(#nexus-grad)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Inner diamond */}
          <path
            d="M24 12L34 24L24 36L14 24L24 12Z"
            fill="url(#nexus-fill)"
            opacity="0.9"
          />
          {/* Center core */}
          <circle cx="24" cy="24" r="4.5" fill="var(--primary)" />
          <circle cx="24" cy="24" r="2" fill="var(--on-cyber)" />
          {/* Accent lines */}
          <path
            d="M24 2.5V12M24 36V45.5M5.5 13.5L14 24M34 24L42.5 34.5"
            stroke="url(#nexus-grad)"
            strokeWidth="1.2"
            strokeOpacity="0.55"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="nexus-grad" x1="5" y1="5" x2="43" y2="43">
              <stop stopColor="var(--cyber-fixed)" />
              <stop offset="0.5" stopColor="var(--primary)" />
              <stop offset="1" stopColor="var(--ember-fixed)" />
            </linearGradient>
            <linearGradient id="nexus-fill" x1="14" y1="12" x2="34" y2="36">
              <stop stopColor="var(--cyber)" stopOpacity="0.35" />
              <stop offset="1" stopColor="var(--ember-container)" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-display font-bold tracking-[0.12em] uppercase text-gradient-cyber ${s.text}`}
          >
            NEXUS
          </span>
          <span
            className={`mt-0.5 font-mono font-bold tracking-[0.28em] text-on-surface-variant uppercase ${s.sub}`}
          >
            Showcase
          </span>
        </div>
      )}
    </div>
  );
}
