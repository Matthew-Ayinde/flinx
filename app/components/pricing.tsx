"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { pricingTiers, type PricingMode } from "../lib/data";
import { EASE, Stagger, StaggerItem } from "./motion";
import { Section, SectionHeader } from "./ui";

const modes: { id: PricingMode; label: string }[] = [
  { id: "project", label: "Per project" },
  { id: "retainer", label: "Monthly retainer" },
];

export function Pricing() {
  const [mode, setMode] = useState<PricingMode>("project");

  return (
    <Section id="pricing" className="border-y border-line bg-surface">
      <SectionHeader
        eyebrow="Pricing"
        title="Simple numbers, no surprises."
        lead="Start with a single project or lock in a retainer for an always-on creative department. Every price includes revisions and delivery in all formats."
      />

      {/* Mode toggle */}
      <div className="mt-10 inline-flex rounded-full border border-line bg-background p-1">
        {modes.map((m) => {
          const selected = mode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setMode(m.id)}
              className={`relative h-10 rounded-full px-5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                selected ? "text-accent-contrast" : "text-muted hover:text-foreground"
              }`}
            >
              {selected ? (
                <motion.span
                  layoutId="pricing-mode-pill"
                  transition={{ duration: 0.4, ease: EASE }}
                  className="absolute inset-0 rounded-full bg-accent"
                />
              ) : null}
              <span className="relative">{m.label}</span>
            </button>
          );
        })}
      </div>

      <Stagger className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {pricingTiers.map((tier) => (
          <StaggerItem key={tier.id} className="h-full">
            <div
              className={`relative flex h-full flex-col gap-6 rounded-2xl border bg-background p-6 sm:p-8 ${
                tier.featured ? "border-accent" : "border-line"
              }`}
            >
              {tier.featured ? (
                <span className="absolute -top-3 left-6 rounded-full bg-accent px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-accent-contrast">
                  Most booked
                </span>
              ) : null}
              <div>
                <h3 className="text-xl font-medium tracking-tight">
                  {tier.name}
                </h3>
                <p className="pt-1 text-sm text-muted">{tier.blurb}</p>
              </div>
              <div className="flex items-baseline gap-2">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={mode}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    className="font-display text-4xl font-semibold tracking-tight"
                  >
                    {tier.price[mode]}
                  </motion.span>
                </AnimatePresence>
                <span className="text-sm text-faint">{tier.priceNote[mode]}</span>
              </div>
              <ul className="flex flex-1 flex-col gap-2 border-t border-line pt-6">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-base leading-7 text-muted">
                    <span aria-hidden className="select-none text-accent">
                      —
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`inline-flex h-12 items-center justify-center rounded-full px-6 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  tier.featured
                    ? "bg-accent text-accent-contrast hover:bg-accent-hover"
                    : "border border-line hover:bg-surface"
                }`}
              >
                Book {tier.name}
              </a>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
