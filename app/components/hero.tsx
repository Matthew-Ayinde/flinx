import { Reveal, Stagger, StaggerItem } from "./motion";
import { PrimaryLink, SecondaryLink } from "./ui";
import { PlayIcon } from "./icons";

/* Placeholder clips for the hero background grid.
   Swap for real muted looping previews in /public/media. */
const heroClips = [
  "/media/hero-clip-1.mp4",
  "/media/hero-clip-2.mp4",
  "/media/hero-clip-3.mp4",
  "/media/hero-clip-4.mp4",
  "/media/hero-clip-5.mp4",
  "/media/hero-clip-6.mp4",
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Background: tilted clip grid, faded toward the text column */}
      <div
        aria-hidden
        className="absolute inset-y-0 right-0 hidden w-3/5 sm:block"
      >
        <div className="grid rotate-2 translate-x-16 -translate-y-8 grid-cols-2 gap-4 opacity-40">
          {heroClips.map((clip, i) => (
            <div
              key={clip}
              className={`relative aspect-video overflow-hidden rounded-2xl border border-line bg-surface-raised ${
                i % 2 === 1 ? "translate-y-10" : ""
              }`}
            >
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,var(--accent)_0%,transparent_55%)] opacity-10" />
              <span className="absolute bottom-2 left-3 font-mono text-[10px] text-faint">
                {clip}
              </span>
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />
      </div>

      <div className="relative mx-auto flex min-h-svh w-full max-w-5xl flex-col justify-center px-6 pb-24 pt-32 sm:px-8">
        <Stagger className="flex max-w-2xl flex-col items-start gap-6">
          <StaggerItem>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-accent">
              Video editor · Motion · Design
            </p>
          </StaggerItem>
          <StaggerItem>
            <h1 className="font-display text-5xl font-semibold tracking-tight leading-[1.05] sm:text-7xl">
              Every frame
              <br />
              earns its place.
            </h1>
          </StaggerItem>
          <StaggerItem>
            <p className="max-w-lg text-lg leading-8 text-muted">
              I&apos;m Sam — a freelance video editor and multidisciplinary
              creative. Edits, motion graphics, banners, logos, retouching and
              UI/UX, all cut from the same cloth: one brief, one voice, shipped
              fast.
            </p>
          </StaggerItem>
          <StaggerItem className="flex flex-col gap-4 pt-2 sm:flex-row">
            <PrimaryLink href="#work">
              <PlayIcon className="size-4" />
              View the reel
            </PrimaryLink>
            <SecondaryLink href="#contact">Get in touch</SecondaryLink>
          </StaggerItem>
        </Stagger>

        <Reveal delay={0.6} className="absolute bottom-8 left-6 sm:left-8">
          <p className="font-mono text-xs uppercase tracking-widest text-faint">
            Showreel 2026 · 60s · scroll for proof
          </p>
        </Reveal>
      </div>
    </section>
  );
}
