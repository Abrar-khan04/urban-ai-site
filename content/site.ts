/**
 * URBAN AI — all site copy lives here.
 *
 * Edit the words in quotes. Don't rename the keys (the words before the colons),
 * because the components look them up by name.
 *
 * Markers used in this file:
 *   [PLACEHOLDER] — stand-in content that must be replaced before launch.
 *   [DRAFT COPY]  — working copy written for this build; review and rewrite freely.
 */

// ─── The one call to action ───────────────────────────────────────────────────
export const cta = {
  /** Where every roadmap button goes: the existing chat. */
  href: "/walk-through",
  /** Header button (short, always visible). */
  headerLabel: "Free AI Roadmap",
  /** Hero button. */
  heroLabel: "Get my free AI Roadmap",
  /** Offer-screen button. */
  offerLabel: "Start my free AI Roadmap",
  offerSubtext: "Takes about two minutes.",
} as const;

export const brand = {
  wordmark: "URBAN AI",
  /** Used for <title> and social previews. [DRAFT COPY] */
  metaTitle: "URBAN AI: Your business, made intelligent",
  metaDescription:
    "URBAN AI builds AI systems that make established companies cost less, move faster and show their numbers live. Start with a free AI Roadmap.",
  closingLine: "Build what outlasts you.",
  skipLink: "Skip to the free AI Roadmap",
} as const;

// ─── Hero film (screen 00) ────────────────────────────────────────────────────
/**
 * Hero media. While `video` sources are null, only the still shows.
 * To add the Higgsfield film: drop the files in /public/video and fill in the paths.
 * "wide" plays on laptops (landscape), "tall" plays on phones (portrait).
 */
export const heroMedia = {
  still: { wide: "/hero-still.jpg", tall: "/hero-still-tall.jpg" }, // [PLACEHOLDER]
  video: {
    wide: { mp4: null as string | null, webm: null as string | null }, // e.g. "/video/hero-wide.mp4"
    tall: { mp4: null as string | null, webm: null as string | null }, // e.g. "/video/hero-tall.mp4"
  },
};

// ─── Chapters (the 8 screens, in order) ───────────────────────────────────────
export type ChapterId =
  | "film"
  | "fly"
  | "map"
  | "build"
  | "see"
  | "proof"
  | "stay"
  | "offer";

export type Chapter = {
  id: ChapterId;
  /** Two-digit screen number shown as a small label. */
  number: string;
  /** Short name used on the progress rail and labels. */
  name: string;
  headline: string;
  /** One or two sentences under the headline. [DRAFT COPY] */
  lede: string;
  /** Text inside the "More" sheet. [DRAFT COPY] */
  more: { title: string; paragraphs: string[] };
  /** Still image shown instead of 3D for visitors who prefer reduced motion. [PLACEHOLDER] */
  still: string;
  /** Quiet ambient loop for this chapter (silent placeholder for now). [PLACEHOLDER] */
  ambient: string;
};

export const chapters: Chapter[] = [
  {
    id: "film",
    number: "00",
    name: "Film",
    headline: "Your business, made intelligent.",
    lede: "AI systems that make established companies cost less, move faster and show their numbers live.",
    more: {
      title: "What URBAN AI does",
      paragraphs: [
        "We build AI systems for established companies. They take on the repeated work your people do every day: quoting, re-typing orders, chasing invoices, building reports.",
        "The result is a business that costs less to run, moves faster and shows its numbers live, without replacing the systems you already trust.",
        "It starts with a free AI Roadmap, a written plan for your company.",
      ],
    },
    still: "/stills/00-film.jpg",
    ambient: "/audio/00-film.mp3",
  },
  {
    id: "fly",
    number: "01",
    name: "Fly",
    headline: "Pick a company. Step inside.",
    lede: "Every company is a building with work happening on every floor. Choose one and we will walk you through it.",
    more: {
      title: "Built for established companies",
      paragraphs: [
        "We work with owners and leadership teams of established companies in the UAE and abroad: trading, real estate, healthcare, hospitality and logistics.",
        "Each industry has its own rhythm, but the costs usually hide in the same places: work done twice, work that waits, and numbers nobody sees until month end.",
      ],
    },
    still: "/stills/01-fly.jpg",
    ambient: "/audio/01-fly.mp3",
  },
  {
    id: "map",
    number: "02",
    name: "Map",
    headline: "We find what costs you.",
    lede: "We go floor by floor (sales, operations, finance, service) and mark every place where time and money leak.",
    more: {
      title: "How we map the costs",
      paragraphs: [
        "We spend time on your floor with the people who do the work. We watch how a quote, an order, an invoice and a report actually move through your company.",
        "Every delay, every re-typed number and every manual check becomes a point on the map, with an estimate of what it costs you each month.",
      ],
    },
    still: "/stills/02-map.jpg",
    ambient: "/audio/02-map.mp3",
  },
  {
    id: "build",
    number: "03",
    name: "Build",
    headline: "AI does the work.",
    lede: "We connect the floors with AI that takes the repeated work off your people. One cost at a time turns into a fix.",
    more: {
      title: "What we build",
      paragraphs: [
        "We build AI systems that sit on top of the tools you already use. They draft quotes, move orders between systems, follow up on invoices and assemble reports.",
        "Your people keep making the decisions. The AI does the typing, the chasing and the waiting.",
        "Each system is ranked by payback, so the first one we build is the one that returns the most, soonest.",
      ],
    },
    still: "/stills/03-build.jpg",
    ambient: "/audio/03-build.mp3",
  },
  {
    id: "see",
    number: "04",
    name: "See",
    headline: "See every number, live.",
    lede: "Every floor reports what it costs, how fast it moves and what money comes in, as it happens.",
    more: {
      title: "Live numbers",
      paragraphs: [
        "When the work runs through AI systems, every step leaves a number behind. We bring those numbers into one live view of your company.",
        "You see cost, speed and money coming in per floor, today rather than at month end.",
        "The numbers on this page are samples for illustration only.",
      ],
    },
    still: "/stills/04-see.jpg",
    ambient: "/audio/04-see.mp3",
  },
  {
    id: "proof",
    number: "05",
    name: "Proof",
    headline: "Real companies. Real numbers.",
    lede: "Placeholder case studies. Real client results will be published here with permission.",
    more: {
      title: "About these results",
      paragraphs: [
        "[PLACEHOLDER] The cases on this screen are placeholders for layout only. They are not real clients and not real results.",
        "Real case studies will be added once clients approve publishing their numbers.",
      ],
    },
    still: "/stills/05-proof.jpg",
    ambient: "/audio/05-proof.mp3",
  },
  {
    id: "stay",
    number: "06",
    name: "Stay",
    headline: "We stay.",
    lede: "We don't hand over a system and leave. We keep it running, keep improving it and keep the numbers honest.",
    more: {
      title: "After launch",
      paragraphs: [
        "AI systems need care. Your business changes, your data changes and the models improve. We monitor every system we build and tune it as you grow.",
        "You get one team that knows your company and stays accountable for the numbers.",
      ],
    },
    still: "/stills/06-stay.jpg",
    ambient: "/audio/06-stay.mp3",
  },
  {
    id: "offer",
    number: "07",
    name: "Offer",
    headline: "Your free AI Roadmap.",
    lede: "A written plan for your company: where it loses time and money, and which AI systems pay back first.",
    more: {
      title: "What the roadmap includes",
      paragraphs: [
        "The roadmap is free and yours to keep, whether or not you work with us afterwards.",
        "It starts with a short chat (about two minutes) so we understand your company before we visit.",
      ],
    },
    still: "/stills/07-offer.jpg",
    ambient: "/audio/07-offer.mp3",
  },
];

export const chapterById = Object.fromEntries(
  chapters.map((c) => [c.id, c]),
) as Record<ChapterId, Chapter>;

// ─── 01 FLY: tower types ──────────────────────────────────────────────────────
/** One tower per entry. Order = position in the city. [PLACEHOLDER] industries. */
export const towers = [
  { id: "trading", label: "Trading" },
  { id: "real-estate", label: "Real estate" },
  { id: "healthcare", label: "Healthcare" },
  { id: "hospitality", label: "Hospitality" },
  { id: "logistics", label: "Logistics" },
] as const;

export type TowerId = (typeof towers)[number]["id"];

// ─── 02 MAP / 03 BUILD / 04 SEE: floors ───────────────────────────────────────
/**
 * The four floors, top to bottom.
 * costTag = the warm "cost light" label (02 MAP).
 * fix     = what the AI does about it (03 BUILD).
 * metric  = the live sample number (04 SEE). Always labelled "sample".
 */
export const floors = [
  {
    id: "sales",
    label: "Sales",
    costTag: "A quote that takes three days", // [PLACEHOLDER]
    fix: "Quotes drafted in minutes, checked by your team", // [DRAFT COPY]
    metric: { label: "Quote time", from: 72, to: 2, unit: "hours" }, // [PLACEHOLDER] sample
  },
  {
    id: "operations",
    label: "Operations",
    costTag: "An order typed into two systems", // [PLACEHOLDER]
    fix: "Orders entered once, synced everywhere", // [DRAFT COPY]
    metric: { label: "Re-typed orders", from: 100, to: 0, unit: "%" }, // [PLACEHOLDER] sample
  },
  {
    id: "finance",
    label: "Finance",
    costTag: "An invoice 38 days late", // [PLACEHOLDER]
    fix: "Invoices followed up automatically", // [DRAFT COPY]
    metric: { label: "Days to get paid", from: 38, to: 12, unit: "days" }, // [PLACEHOLDER] sample
  },
  {
    id: "service",
    label: "Service",
    costTag: "A report that takes a week", // [PLACEHOLDER]
    fix: "Reports assembled overnight", // [DRAFT COPY]
    metric: { label: "Report time", from: 7, to: 1, unit: "days" }, // [PLACEHOLDER] sample
  },
] as const;

export const beforeAfter = {
  before: "Today",
  after: "With URBAN AI",
  sampleLabel: "sample",
} as const;

// ─── 05 PROOF: case studies ───────────────────────────────────────────────────
/**
 * [PLACEHOLDER] Not real companies or results. Every card says so on screen.
 * Replace with approved client cases before launch.
 */
export const cases = [
  {
    id: "case-a",
    company: "Placeholder: Trading company",
    sector: "Trading",
    metricLabel: "Quote turnaround",
    from: 3,
    to: 0.5,
    unit: "days",
    summary: "Placeholder text describing what changed. Not a real result.",
  },
  {
    id: "case-b",
    company: "Placeholder: Real estate group",
    sector: "Real estate",
    metricLabel: "Hours of manual reporting per month",
    from: 120,
    to: 10,
    unit: "hours",
    summary: "Placeholder text describing what changed. Not a real result.",
  },
  {
    id: "case-c",
    company: "Placeholder: Logistics operator",
    sector: "Logistics",
    metricLabel: "Average days to get paid",
    from: 45,
    to: 21,
    unit: "days",
    summary: "Placeholder text describing what changed. Not a real result.",
  },
] as const;

export const proofNotice = "Placeholder data. Not real clients or results.";

// ─── 07 OFFER ─────────────────────────────────────────────────────────────────
export const offer = {
  items: [
    "Half a day on your floor with our team",
    "A map of where your business loses time and money",
    "Your goals. The systems that reach them, ranked by payback.",
    "A written roadmap in 48 hours. You keep it.",
  ],
  priceLabel: "Price:",
  priceValue: "Free.",
} as const;

// ─── Interface labels ─────────────────────────────────────────────────────────
export const ui = {
  more: "More",
  close: "Close",
  railLabel: "Story progress",
  soundOn: "Sound on",
  soundOff: "Sound off",
  sampleBadge: "Sample",
  placeholderBadge: "Placeholder",
  walkThroughPlaceholder:
    "[PLACEHOLDER] The existing URBAN AI chat lives at this address. This page only exists so links work in local development.",
} as const;
