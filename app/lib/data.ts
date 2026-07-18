/* All site content lives here so sections stay presentational.
   Media paths are placeholders — drop real files into /public/media
   keeping the same names, and the site picks them up. */

export const site = {
  name: "SAM.",
  wordmark: "SAM",
  role: "Video Editor & Multidisciplinary Creative",
  email: "hello@sam.studio",
  socials: [
    { label: "Instagram", href: "https://instagram.com/", handle: "@sam.cuts" },
    { label: "YouTube", href: "https://youtube.com/", handle: "/sam" },
    { label: "Behance", href: "https://behance.net/", handle: "/sam" },
    { label: "X", href: "https://x.com/", handle: "@sam" },
  ],
};

export const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

/* ---------------- Work / portfolio ---------------- */

export type WorkCategory = "video" | "banner" | "logo" | "image" | "uiux";

export const workFilters: { id: WorkCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "video", label: "Video" },
  { id: "banner", label: "Banners" },
  { id: "logo", label: "Logos" },
  { id: "image", label: "Images" },
  { id: "uiux", label: "UI/UX" },
];

export type WorkItem = {
  id: string;
  title: string;
  meta: string; // client / year / one-liner shown under the title
  category: WorkCategory;
  /** Placeholder media path — swap for real assets in /public/media */
  src: string;
  /** Muted looping clip for hover preview (video items only) */
  previewSrc?: string;
  /** Tailwind aspect class — reserved so media never causes layout shift */
  aspect: string;
  /** Logos alternate light/dark cards to show mark versatility */
  tone?: "light" | "dark";
  span?: "wide" | "tall";
};

export const workItems: WorkItem[] = [
  {
    id: "reel-2026",
    title: "Showreel 2026",
    meta: "Director's cut · 60s",
    category: "video",
    src: "/media/reel-2026.mp4",
    previewSrc: "/media/reel-2026-preview.mp4",
    aspect: "aspect-video",
    span: "wide",
  },
  {
    id: "atlas-launch",
    title: "Atlas — Product Launch Film",
    meta: "Edit + motion graphics · 90s",
    category: "video",
    src: "/media/atlas-launch.mp4",
    previewSrc: "/media/atlas-launch-preview.mp4",
    aspect: "aspect-video",
  },
  {
    id: "novacast-promo",
    title: "Novacast — Podcast Promos",
    meta: "Short-form vertical series",
    category: "video",
    src: "/media/novacast-promo.mp4",
    previewSrc: "/media/novacast-promo-preview.mp4",
    aspect: "aspect-video",
  },
  {
    id: "keter-docu",
    title: "Keter — Brand Documentary",
    meta: "Edit + color + sound design · 3 min",
    category: "video",
    src: "/media/keter-docu.mp4",
    previewSrc: "/media/keter-docu-preview.mp4",
    aspect: "aspect-video",
  },
  {
    id: "haven-banners",
    title: "Haven — Campaign Banner Set",
    meta: "Display ads · 12 sizes",
    category: "banner",
    src: "/media/haven-banners.jpg",
    aspect: "aspect-[8/3]",
    span: "wide",
  },
  {
    id: "pulse-banners",
    title: "Pulse Fitness — Seasonal Banners",
    meta: "Social + web display",
    category: "banner",
    src: "/media/pulse-banners.jpg",
    aspect: "aspect-[8/3]",
    span: "wide",
  },
  {
    id: "orbit-logo",
    title: "Orbit — Identity Mark",
    meta: "Logo + type lockup",
    category: "logo",
    src: "/media/orbit-logo.svg",
    aspect: "aspect-square",
    tone: "dark",
  },
  {
    id: "fern-logo",
    title: "Fern & Co. — Wordmark",
    meta: "Naming + wordmark",
    category: "logo",
    src: "/media/fern-logo.svg",
    aspect: "aspect-square",
    tone: "light",
  },
  {
    id: "solace-logo",
    title: "Solace — Monogram",
    meta: "Mark + brand sheet",
    category: "logo",
    src: "/media/solace-logo.svg",
    aspect: "aspect-square",
    tone: "dark",
  },
  {
    id: "portrait-series",
    title: "Low-Light Portrait Series",
    meta: "Photography + retouch",
    category: "image",
    src: "/media/portrait-series.jpg",
    aspect: "aspect-[3/4]",
    span: "tall",
  },
  {
    id: "product-retouch",
    title: "Lumen Audio — Product Retouch",
    meta: "Compositing + cleanup",
    category: "image",
    src: "/media/product-retouch.jpg",
    aspect: "aspect-square",
  },
  {
    id: "editorial-set",
    title: "Editorial Set — 'Night Shift'",
    meta: "Photography · 8 frames",
    category: "image",
    src: "/media/editorial-set.jpg",
    aspect: "aspect-[3/4]",
    span: "tall",
  },
  {
    id: "ferry-app",
    title: "Ferry — Booking App Redesign",
    meta: "Case study · UX audit → hi-fi UI",
    category: "uiux",
    src: "/media/ferry-app.jpg",
    aspect: "aspect-[4/3]",
  },
  {
    id: "grain-dashboard",
    title: "Grain — Analytics Dashboard",
    meta: "Case study · design system + views",
    category: "uiux",
    src: "/media/grain-dashboard.jpg",
    aspect: "aspect-[4/3]",
  },
];

/* ---------------- Services ---------------- */

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: "clapper" | "orbit" | "layout" | "pen" | "camera" | "grid";
};

export const services: Service[] = [
  {
    id: "video",
    title: "Video Editing",
    description:
      "Narrative-first cuts for reels, ads, docs and social — pacing, sound design and color that hold attention to the last frame.",
    icon: "clapper",
  },
  {
    id: "motion",
    title: "Motion Graphics",
    description:
      "Title sequences, lower thirds, animated logos and kinetic type that give footage a produced, broadcast-level finish.",
    icon: "orbit",
  },
  {
    id: "banners",
    title: "Banner & Graphic Design",
    description:
      "Campaign-ready display and social banners in every size you need, built on a consistent visual system.",
    icon: "layout",
  },
  {
    id: "logos",
    title: "Logo Design",
    description:
      "Distinctive marks and wordmarks with the lockups, spacing rules and file kit to use them everywhere.",
    icon: "pen",
  },
  {
    id: "retouch",
    title: "Photo & Image Retouching",
    description:
      "Product cleanup, compositing, skin work and color grading that stays invisible — the image just looks right.",
    icon: "camera",
  },
  {
    id: "uiux",
    title: "UI/UX Design",
    description:
      "Interfaces for web and mobile: UX audits, flows, and hi-fi UI handed off developer-ready.",
    icon: "grid",
  },
];

/* ---------------- Social proof ---------------- */

export const clientLogos = [
  "Atlas",
  "Novacast",
  "Haven",
  "Pulse",
  "Lumen Audio",
  "Ferry",
  "Grain",
  "Keter",
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Sam turned 40 hours of raw footage into a 90-second launch film that doubled our demo signups. The pacing instinct is unreal.",
    name: "Dana Okafor",
    role: "Head of Marketing, Atlas",
  },
  {
    quote:
      "One brief, twelve banner sizes, zero revisions. It's rare to find someone who moves this fast without the quality dipping.",
    name: "Marcus Feld",
    role: "Founder, Haven",
  },
  {
    quote:
      "We hired Sam for an edit and ended up rebranding with him. The logo, the motion package, the app screens — all one voice.",
    name: "Ivy Tran",
    role: "CEO, Ferry",
  },
];

/* ---------------- Pricing ---------------- */

export type PricingMode = "project" | "retainer";

export type PricingTier = {
  id: string;
  name: string;
  price: { project: string; retainer: string };
  priceNote: { project: string; retainer: string };
  blurb: string;
  features: string[];
  featured?: boolean;
};

export const pricingTiers: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    price: { project: "$450", retainer: "$900" },
    priceNote: { project: "per project", retainer: "per month" },
    blurb: "One deliverable, done properly.",
    features: [
      "1 video edit (≤90s) or design set",
      "2 revision rounds",
      "5-day turnaround",
      "Delivery in all required formats",
    ],
  },
  {
    id: "studio",
    name: "Studio",
    price: { project: "$1,200", retainer: "$2,400" },
    priceNote: { project: "per project", retainer: "per month" },
    blurb: "For campaigns that need edit + design working together.",
    features: [
      "Up to 4 deliverables per cycle",
      "Motion graphics included",
      "Unlimited revisions within scope",
      "72-hour priority turnaround",
      "Direct Slack/WhatsApp line",
    ],
    featured: true,
  },
  {
    id: "partner",
    name: "Partner",
    price: { project: "Custom", retainer: "$4,800" },
    priceNote: { project: "scoped per brief", retainer: "per month" },
    blurb: "An embedded creative department, minus the headcount.",
    features: [
      "Unlimited request queue",
      "All six disciplines covered",
      "Same-week turnaround",
      "Monthly strategy call",
      "Pause or cancel anytime",
    ],
  },
];

/* ---------------- FAQ ---------------- */

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "How fast is a typical turnaround?",
    a: "Most single edits and design sets deliver in 3–5 business days. Retainer clients get 72-hour priority, and genuine rush jobs are possible — just flag the deadline in your first message.",
  },
  {
    q: "What do you need from me to start?",
    a: "Raw footage or assets (a Drive/Dropbox link is fine), any brand files you have, and 2–3 references of work you like. If you don't have references, I'll propose a direction before cutting.",
  },
  {
    q: "How do revisions work?",
    a: "Every project includes structured revision rounds — you leave timestamped or annotated comments, I turn them around in one pass. Scope creep is handled honestly: I'll tell you before anything costs extra.",
  },
  {
    q: "Who owns the final files?",
    a: "You do, fully, on final payment — including source/project files on request. I only ask for permission to show the work in this portfolio.",
  },
  {
    q: "Can you match an existing brand or editor's style?",
    a: "Yes. Matching an established style guide, channel look, or a previous editor's pacing is a normal part of the brief — send examples and I'll cut a short style test first.",
  },
];
