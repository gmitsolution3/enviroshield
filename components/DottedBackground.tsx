export type DottedGlowColor =
  | "multi"
  | "purple"
  | "sky"
  | "cyan"
  | "green"
  | "orange"
  | "slate";

const GLOW_PALETTES: Record<DottedGlowColor, { left: string; right: string }> = {
  multi: {
    left: "bg-paint-purple/12",
    right: "bg-paint-cyan/14",
  },
  purple: {
    left: "bg-paint-purple/14",
    right: "bg-paint-sky/14",
  },
  sky: {
    left: "bg-paint-sky/14",
    right: "bg-paint-cyan/14",
  },
  cyan: {
    left: "bg-paint-cyan/14",
    right: "bg-paint-green/12",
  },
  green: {
    left: "bg-paint-green/14",
    right: "bg-paint-orange/12",
  },
  orange: {
    left: "bg-paint-orange/12",
    right: "bg-paint-purple/12",
  },
  slate: {
    left: "bg-paint-slate/12",
    right: "bg-paint-sky/14",
  },
};

export default function DottedBackground({
  className = "",
  withGlow = true,
  color = "multi",
}: {
  className?: string;
  withGlow?: boolean;
  color?: DottedGlowColor;
}) {
  const palette = GLOW_PALETTES[color];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(rgba(0,51,78,0.14)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,transparent,black_8%,black_92%,transparent)]" />
      {withGlow && (
        <>
          <div
            className={`absolute -left-28 top-10 h-[420px] w-[420px] rounded-full blur-3xl ${palette.left}`}
          />
          <div
            className={`absolute -right-28 bottom-0 h-[460px] w-[460px] rounded-full blur-3xl ${palette.right}`}
          />
        </>
      )}
    </div>
  );
}
