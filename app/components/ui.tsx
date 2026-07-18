import Image from "next/image";
import type { ReactNode } from "react";
import { Stagger, StaggerItem } from "./motion";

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

/** Aspect-ratio-reserved frame for /media assets. The files in /public/media
    are generated placeholders — swap by dropping the real file at the same path. */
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
  const isSvg = src.endsWith(".svg");
  const toneClasses = tone === "light" ? "bg-foreground" : "bg-surface-raised";
  return (
    <div
      className={`relative ${aspect} w-full overflow-hidden ${toneClasses} ${className}`}
    >
      {video ? (
        // Static first frame; playback happens in the hover preview / lightbox.
        <video
          src={src}
          muted
          playsInline
          preload="metadata"
          aria-label={label}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <Image
          src={src}
          alt={label ?? ""}
          fill
          unoptimized={isSvg}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className={isSvg ? "object-contain p-8" : "object-cover"}
        />
      )}
    </div>
  );
}
