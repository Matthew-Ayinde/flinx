import { Reveal, Stagger, StaggerItem } from "./motion";
import { MediaPlaceholder, Section } from "./ui";

const stats = [
  { value: "120+", label: "Projects delivered" },
  { value: "6", label: "Disciplines, one voice" },
  { value: "72h", label: "Priority turnaround" },
];

export function About() {
  return (
    <Section id="about" className="border-y border-line bg-surface">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <MediaPlaceholder
            src="/media/sam-portrait.jpg"
            aspect="aspect-[3/4]"
            label="Portrait of Sam at the edit desk"
            className="rounded-2xl border border-line"
          />
        </Reveal>
        <Stagger className="flex flex-col items-start gap-6 lg:col-span-3">
          <StaggerItem>
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-accent">
              About
            </p>
          </StaggerItem>
          <StaggerItem>
            <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              An editor first. Everything else follows the cut.
            </h2>
          </StaggerItem>
          <StaggerItem>
            <p className="max-w-prose text-lg leading-8 text-muted">
              I started in the timeline — trailers, ads, docs — and picked up
              motion graphics, design and photography because every edit
              eventually needs them. That&apos;s the advantage: your banner ads
              match your film&apos;s grade, your logo animates like it was born
              to, and your product shots sit in the same world as your reel.
            </p>
          </StaggerItem>
          <StaggerItem className="w-full">
            <dl className="grid w-full grid-cols-3 gap-4 border-t border-line pt-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="order-last text-sm text-faint">{stat.label}</dt>
                  <dd className="font-display text-3xl font-semibold tracking-tight text-foreground">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </StaggerItem>
        </Stagger>
      </div>
    </Section>
  );
}
