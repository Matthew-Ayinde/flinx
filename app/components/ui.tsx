import type { ReactNode } from "react";
import { Stagger, StaggerItem } from "./motion";
import { PlayIcon } from "./icons";

/** Eyebrow → heading → optional lead, with staggered entrance. */
export function SectionHeader({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <Stagger className="flex flex-col gap-2">
      <StaggerItem>
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-accent">
          {eyebrow}
        </p>
      </StaggerItem>
      <StaggerItem>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">
          {title}
        </h2>
      </StaggerItem>
      {lead ? (
        <StaggerItem>
          <p className="mt-2 max-w-prose text-lg leading-8 text-muted">{lead}</p>
        </StaggerItem>
      ) : null}
    </Stagger>
  );
}

export function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-24 py-24 sm:py-32 ${className}`}>
      <div className="mx-auto w-full max-w-5xl px-6 sm:px-8">{children}</div>
    </section>
  );
}

const buttonBase =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function PrimaryLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={`${buttonBase} bg-accent text-accent-contrast hover:bg-accent-hover`}
    >
      {children}
    </a>
  );
}

export function SecondaryLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={`${buttonBase} border border-line hover:bg-surface`}
    >
      {children}
    </a>
  );
}

/** Aspect-ratio-reserved placeholder for media that isn't shot/exported yet.
    Swap by dropping the real file at the printed /media path. */
export function MediaPlaceholder({
  src,
  aspect,
  label,
  video = false,
  tone = "dark",
  className = "",
}: {
  src: string;
  aspect: string;
  label?: string;
  video?: boolean;
  tone?: "dark" | "light";
  className?: string;
}) {
  const toneClasses =
    tone === "light"
      ? "bg-foreground text-background"
      : "bg-surface-raised text-faint";
  return (
    <div
      role="img"
      aria-label={label ?? `Placeholder for ${src}`}
      className={`relative flex ${aspect} w-full items-center justify-center overflow-hidden ${toneClasses} ${className}`}
    >
      {/* subtle cinematic vignette so placeholder frames don't read flat */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,var(--accent)_0%,transparent_55%)] opacity-[0.07]" />
      <div className="flex flex-col items-center gap-2 p-4 text-center">
        {video ? (
          <span className="flex size-12 items-center justify-center rounded-full border border-current/30">
            <PlayIcon className="size-5 translate-x-px" />
          </span>
        ) : null}
        <span className="font-mono text-[10px] uppercase tracking-widest opacity-70">
          placeholder
        </span>
        <span className="font-mono text-xs break-all opacity-90">{src}</span>
      </div>
    </div>
  );
}
