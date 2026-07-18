import { clientLogos, testimonials } from "../lib/data";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { Section, SectionHeader } from "./ui";

export function SocialProof() {
  return (
    <Section>
      <SectionHeader
        eyebrow="Trusted by"
        title="Teams that came for one edit and stayed."
      />

      {/* Client wordmark strip — swap text for SVG marks when supplied */}
      <Reveal className="mt-10">
        <ul className="flex flex-wrap items-center gap-x-10 gap-y-4 border-y border-line py-6">
          {clientLogos.map((client) => (
            <li
              key={client}
              className="font-display text-lg font-semibold tracking-tight text-faint"
            >
              {client}
            </li>
          ))}
        </ul>
      </Reveal>

      <Stagger className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
        {testimonials.map((t) => (
          <StaggerItem key={t.name}>
            <figure className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <blockquote className="text-base leading-7 text-muted">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption>
                <p className="text-sm font-medium text-foreground">{t.name}</p>
                <p className="text-sm text-faint">{t.role}</p>
              </figcaption>
            </figure>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
