"use client";

// Progressive edge blur, adapted from GradualBlur by Ansh — github.com/ansh-dhanani

type GradualBlurProps = {
  /** "parent" pins to the nearest positioned ancestor; "page" fixes to the viewport. */
  target?: "parent" | "page";
  position?: "top" | "bottom";
  height?: string;
  /** Multiplier for the maximum blur radius. */
  strength?: number;
  /** Number of stacked blur layers; more layers = smoother ramp. */
  divCount?: number;
  curve?: "linear" | "bezier" | "ease-in" | "ease-out";
  /** Ramp blur exponentially instead of linearly across layers. */
  exponential?: boolean;
  opacity?: number;
  zIndex?: number;
  className?: string;
};

const CURVES: Record<NonNullable<GradualBlurProps["curve"]>, (p: number) => number> = {
  linear: (p) => p,
  bezier: (p) => p * p * (3 - 2 * p),
  "ease-in": (p) => p * p,
  "ease-out": (p) => 1 - (1 - p) * (1 - p),
};

export function GradualBlur({
  target = "parent",
  position = "bottom",
  height = "6rem",
  strength = 2,
  divCount = 5,
  curve = "linear",
  exponential = false,
  opacity = 1,
  zIndex = 30,
  className,
}: GradualBlurProps) {
  const increment = 100 / divCount;
  const direction = position === "top" ? "to top" : "to bottom";

  const layers = Array.from({ length: divCount }, (_, index) => {
    const i = index + 1;
    const progress = CURVES[curve](i / divCount);
    const blur = exponential
      ? 2 ** (progress * 4) * 0.0625 * strength
      : 0.0625 * (progress * divCount + 1) * strength;

    // Trapezoid mask: each layer's blur fades in over one segment and out over
    // the next, so adjacent layers overlap into a continuous ramp.
    const stops = [
      `transparent ${increment * (i - 1)}%`,
      `black ${increment * i}%`,
      increment * (i + 1) <= 100 && `black ${increment * (i + 1)}%`,
      increment * (i + 2) <= 100 && `transparent ${increment * (i + 2)}%`,
    ]
      .filter(Boolean)
      .join(", ");
    const mask = `linear-gradient(${direction}, ${stops})`;

    return (
      <div
        key={i}
        className="absolute inset-0"
        style={{
          maskImage: mask,
          WebkitMaskImage: mask,
          backdropFilter: `blur(${blur.toFixed(3)}rem)`,
          WebkitBackdropFilter: `blur(${blur.toFixed(3)}rem)`,
        }}
      />
    );
  });

  return (
    <div
      aria-hidden="true"
      className={`${target === "page" ? "fixed" : "absolute"} inset-x-0 pointer-events-none ${className ?? ""}`}
      style={{ [position]: 0, height, opacity, zIndex }}
    >
      {layers}
    </div>
  );
}
