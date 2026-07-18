---
name: frontend-design
description: Design system for this portfolio — typography scale, spacing grid, color tokens, component patterns, and motion rules. Use whenever building, styling, or reviewing any UI (pages, sections, components, layouts).
---

# Portfolio Design System

Every piece of UI in this project follows this system. No improvised values.

## Ground rules

1. **This is a modified Next.js 16** — read `node_modules/next/dist/docs/` before writing framework code (see AGENTS.md).
2. **Tailwind v4, CSS-first config.** All tokens live in `app/globals.css` under `@theme`. There is no `tailwind.config.js`. New tokens go in `@theme`, never inline.
3. **No random hex codes in JSX.** Use token-backed utilities (`bg-surface`, `text-accent`, `text-muted`…). If a color isn't a token, it doesn't ship.
4. **Framer Motion only through `app/components/motion.tsx`** (`Reveal`, `Stagger`, `StaggerItem`, `Hover`). Don't scatter one-off `motion.div`s with ad-hoc timings; if a new pattern is needed, add it to motion.tsx with the shared `EASE` curve.

## Typography

Fonts: **Bricolage Grotesque** (`font-display`) for display/headings — this carries the personality; **Geist Sans** (`font-sans`) for body/UI; **Geist Mono** (`font-mono`) for code/labels/eyebrows. Use only these steps:

| Role | Classes |
|---|---|
| Display (hero) | `font-display text-5xl sm:text-7xl font-semibold tracking-tight leading-[1.05]` |
| Section heading | `font-display text-3xl sm:text-4xl font-semibold tracking-tight` |
| Card / sub-heading | `text-xl font-medium tracking-tight` |
| Body | `text-base leading-7 text-muted` |
| Lead paragraph | `text-lg leading-8 text-muted` |
| Caption / meta | `text-sm text-faint` |
| Overline / eyebrow | `text-xs font-mono uppercase tracking-[0.2em] text-accent` |

- One display heading per page. One `h1`.
- Body copy max width: `max-w-prose` (or `max-w-md`/`max-w-lg` in cards).
- Never use `font-bold` for headings — `font-semibold` max; contrast comes from size and color, not weight.

## Spacing — 8px grid

Use Tailwind steps that land on the 8px grid: `2, 4, 6, 8, 10, 12, 16, 20, 24, 32` (avoid odd steps like `3, 5, 7, 9, 11`).

- Section vertical rhythm: `py-24 sm:py-32`
- Page gutter: `px-6 sm:px-8`
- Content column: `max-w-5xl mx-auto` (text-heavy pages `max-w-3xl`)
- Gap inside a component: `gap-2` / `gap-4`; between components: `gap-6` / `gap-8`; between groups: `gap-12`+
- Heading → body: `gap-4`; eyebrow → heading: `gap-2`

## Color tokens

Defined in `app/globals.css`. Semantic names only:

| Token | Utility | Use |
|---|---|---|
| `background` | `bg-background` | Page background |
| `surface` | `bg-surface` | Cards, panels |
| `surface-raised` | `bg-surface-raised` | Hovered/elevated cards |
| `foreground` | `text-foreground` | Headings, primary text |
| `muted` | `text-muted` | Body copy |
| `faint` | `text-faint` | Captions, placeholders |
| `line` | `border-line` | All borders/dividers |
| `accent` | `text-accent` / `bg-accent` | ONE accent (sky blue). Links, eyebrows, primary CTA |
| `accent-hover` | `hover:bg-accent-hover` | Accent hover state |
| `accent-contrast` | `text-accent-contrast` | Text sitting ON an accent background |

- **Single cinematic dark theme.** The site is dark-mode-first by design — never write `dark:` variants in components; the tokens ARE the dark theme.
- Accent is used sparingly: at most one accent element per viewport-height of content.

## Component patterns

**Buttons** — fixed heights, generous horizontal padding, full-round:
- Primary: `h-12 px-6 rounded-full bg-accent text-accent-contrast font-medium hover:bg-accent-hover transition-colors`
- Secondary: `h-12 px-6 rounded-full border border-line font-medium hover:bg-surface transition-colors`
- Always wrap interactive CTAs in `<Hover>` from motion.tsx.
- Focus visible: `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`

**Cards**: `rounded-2xl border border-line bg-surface p-6 sm:p-8`. Hover: `hover:bg-surface-raised transition-colors`. No drop shadows heavier than `shadow-sm`; prefer borders over shadows for separation.

**Sections**: eyebrow (overline) → heading → lead paragraph → content, wrapped in `<Stagger>`/`<StaggerItem>` for entrance.

**Forms**: inputs `h-12 rounded-xl border border-line bg-surface px-4`, labels `text-sm font-medium`, errors in a semantic red added as a token if ever needed.

**Images**: always `next/image`, `rounded-2xl` when in cards, explicit width/height.

## Motion

- Entrances: `Reveal` (single element) or `Stagger` + `StaggerItem` (lists/groups). Once per element (`viewport once`), 0.6s, shared ease.
- Hover feedback: `Hover` wrapper only on genuinely interactive elements.
- No looping/infinite animations, no parallax, no animated gradients.
- Respect `prefers-reduced-motion` when adding any new motion primitive.

## Avoid the generic AI aesthetic

- **No** purple-to-blue gradients, glassmorphism blur cards, emoji as icons, or centered-everything layouts.
- **No** `shadow-2xl`, `backdrop-blur`, gradient text, or gratuitous `rounded-3xl` blobs.
- Prefer asymmetry: left-aligned hero text, uneven grid spans, generous whitespace over decoration.
- Contrast through scale and space, not through color noise. Neutral surfaces, one accent.
- Real copy over placeholder hype ("I build X" beats "Unleash your potential").
