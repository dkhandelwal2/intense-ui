import type { LayoutOption, MorphItem, MorphLayout, StageSize } from "./types";

export const STAGE_COMPACT_BREAKPOINT = 460;
export const DEFAULT_DESKTOP_STAGE: StageSize = { width: 560, height: 320 };
export const FAN_RETURN_DELAY_MS = 280;
export const DEFAULT_FALLBACK_TONE =
  "linear-gradient(135deg, #27272a 0%, #52525b 100%)";

export const DRAG_LAYOUTS: ReadonlySet<MorphLayout> = new Set<MorphLayout>([
  "carousel",
  "helix",
  "stack",
  "orbit",
]);

export const LAYOUT_OPTIONS: readonly LayoutOption[] = [
  { id: "grid", label: "Grid", hint: "Equal square tiles" },
  { id: "masonry", label: "Masonry", hint: "Variable-height columns" },
  { id: "list", label: "List", hint: "Compact rows with metadata" },
  { id: "bento", label: "Bento", hint: "Asymmetric editorial mosaic" },
  { id: "fan", label: "Fan", hint: "Circular fanned deck" },
  { id: "stack", label: "Stack", hint: "Drag or click to peel the deck" },
  { id: "carousel", label: "Carousel", hint: "Drag or use arrows to browse" },
  { id: "orbit", label: "Orbit", hint: "Drag or use arrows to spin the ring" },
  { id: "helix", label: "Helix", hint: "Drag or use arrows to spin" },
] as const;

export const BENTO_COMPACT_SLOTS: ReadonlyArray<{
  col: number;
  row: number;
  colSpan: number;
  rowSpan: number;
}> = [
  { col: 0, row: 0, colSpan: 2, rowSpan: 1 },
  { col: 2, row: 0, colSpan: 1, rowSpan: 1 },
  { col: 0, row: 1, colSpan: 1, rowSpan: 1 },
  { col: 1, row: 1, colSpan: 1, rowSpan: 1 },
  { col: 2, row: 1, colSpan: 1, rowSpan: 1 },
  { col: 0, row: 2, colSpan: 1, rowSpan: 1 },
  { col: 1, row: 2, colSpan: 2, rowSpan: 1 },
  { col: 0, row: 3, colSpan: 1, rowSpan: 1 },
  { col: 1, row: 3, colSpan: 1, rowSpan: 1 },
  { col: 2, row: 3, colSpan: 1, rowSpan: 1 },
];

export const BENTO_DESKTOP_SLOTS: ReadonlyArray<{
  col: number;
  row: number;
  colSpan: number;
  rowSpan: number;
}> = [
  { col: 0, row: 0, colSpan: 2, rowSpan: 2 },
  { col: 2, row: 0, colSpan: 1, rowSpan: 1 },
  { col: 3, row: 0, colSpan: 1, rowSpan: 1 },
  { col: 4, row: 0, colSpan: 2, rowSpan: 1 },
  { col: 2, row: 1, colSpan: 1, rowSpan: 1 },
  { col: 3, row: 1, colSpan: 1, rowSpan: 1 },
  { col: 4, row: 1, colSpan: 1, rowSpan: 1 },
  { col: 5, row: 1, colSpan: 1, rowSpan: 1 },
  { col: 0, row: 2, colSpan: 2, rowSpan: 1 },
  { col: 2, row: 2, colSpan: 1, rowSpan: 1 },
  { col: 3, row: 2, colSpan: 1, rowSpan: 1 },
  { col: 4, row: 2, colSpan: 2, rowSpan: 1 },
];

export const DEFAULT_MORPH_ITEMS: MorphItem[] = [
  {
    id: "aurora-desk",
    title: "Aurora Study",
    subtitle: "Glass desk & warm keylight",
    meta: "2025",
    description:
      "A calm monochrome workspace balanced with diffused north lighting and brushed aluminum hardware.",
    image: "https://picsum.photos/seed/intense-aurora/640/800",
    tone: "linear-gradient(135deg, #1d4ed8 0%, #3b82f6 52%, #93c5fd 100%)",
    aspect: 1.25,
  },
  {
    id: "cinder-clay",
    title: "Cinder Vessel",
    subtitle: "Wheel-thrown stoneware",
    meta: "Ceramics",
    description:
      "High-fired speckled clay finished with a matte iron wash that softens harsh midday shadows.",
    image: "https://picsum.photos/seed/intense-cinder/640/560",
    tone: "linear-gradient(135deg, #7c2d12 0%, #c2410c 55%, #fdba74 100%)",
    aspect: 0.88,
  },
  {
    id: "nordic-pine",
    title: "Nordic Timber",
    subtitle: "Architectural pavilion",
    meta: "2024",
    description:
      "Cross-laminated spruce beams arranged around an open courtyard designed to age gracefully outdoors.",
    image: "https://picsum.photos/seed/intense-nordic/640/880",
    tone: "linear-gradient(135deg, #064e3b 0%, #059669 55%, #6ee7b7 100%)",
    aspect: 1.38,
  },
  {
    id: "velvet-noir",
    title: "Velvet Noir",
    subtitle: "Editorial typography study",
    meta: "Print",
    description:
      "High-contrast serif display cuts set tight against deep charcoal rag stock for tactile rhythm.",
    image: "https://picsum.photos/seed/intense-velvet/640/600",
    tone: "linear-gradient(135deg, #18181b 0%, #3f3f46 58%, #a1a1aa 100%)",
    aspect: 0.94,
  },
  {
    id: "cobalt-wave",
    title: "Cobalt Tide",
    subtitle: "Generative shader series",
    meta: "Digital",
    description:
      "Real-time sine interference fields tuned to slow tidal frequencies and crisp cyan highlights.",
    image: "https://picsum.photos/seed/intense-cobalt/640/740",
    tone: "linear-gradient(135deg, #0c4a6e 0%, #0284c7 55%, #38bdf8 100%)",
    aspect: 1.15,
  },
  {
    id: "saffron-loom",
    title: "Saffron Loom",
    subtitle: "Hand-dyed linen weave",
    meta: "Textile",
    description:
      "Small-batch botanical pigment baths producing warm ochre gradients across heavy Belgian linen.",
    image: "https://picsum.photos/seed/intense-saffron/640/520",
    tone: "linear-gradient(135deg, #78350f 0%, #d97706 55%, #fde68a 100%)",
    aspect: 0.82,
  },
  {
    id: "iris-prism",
    title: "Iris Prism",
    subtitle: "Optical glass refraction",
    meta: "Lab",
    description:
      "Cut lead-free crystal blocks splitting collimated beams into layered violet and indigo bands.",
    image: "https://picsum.photos/seed/intense-iris/640/840",
    tone: "linear-gradient(135deg, #312e81 0%, #6366f1 55%, #c7d2fe 100%)",
    aspect: 1.32,
  },
  {
    id: "rose-quartz",
    title: "Rose Dune",
    subtitle: "Aerial desert survey",
    meta: "Photo",
    description:
      "Dusk shadows sweeping across iron-rich ridges captured at low altitude after windstorms.",
    image: "https://picsum.photos/seed/intense-rose/640/620",
    tone: "linear-gradient(135deg, #831843 0%, #db2777 55%, #fbcfe8 100%)",
    aspect: 0.96,
  },
  {
    id: "slate-harbor",
    title: "Slate Harbor",
    subtitle: "Coastal fog study",
    meta: "2025",
    description:
      "Early morning tide markers emerging through dense sea mist along a basalt breakwater.",
    image: "https://picsum.photos/seed/intense-slate/640/760",
    tone: "linear-gradient(135deg, #0f172a 0%, #334155 58%, #94a3b8 100%)",
    aspect: 1.18,
  },
  {
    id: "mint-botanic",
    title: "Mint Herbarium",
    subtitle: "Pressed specimen archive",
    meta: "Botany",
    description:
      "Catalogued alpine flora preserved between archival cotton sheets with fine pencil notes.",
    image: "https://picsum.photos/seed/intense-mint/640/540",
    tone: "linear-gradient(135deg, #134e4a 0%, #14b8a6 55%, #99f6e4 100%)",
    aspect: 0.85,
  },
  {
    id: "violet-echo",
    title: "Violet Echo",
    subtitle: "Modular synth visuals",
    meta: "Audio",
    description:
      "Oscilloscope traces mapped to layered translucent planes pulsing with analog filter sweeps.",
    image: "https://picsum.photos/seed/intense-violet/640/820",
    tone: "linear-gradient(135deg, #4c1d95 0%, #8b5cf6 55%, #ddd6fe 100%)",
    aspect: 1.28,
  },
  {
    id: "coral-arch",
    title: "Coral Arcade",
    subtitle: "Plaster courtyard study",
    meta: "Space",
    description:
      "Warm lime-washed colonnades shaping sharp geometric gradients throughout the late afternoon.",
    image: "https://picsum.photos/seed/intense-coral/640/650",
    tone: "linear-gradient(135deg, #881337 0%, #f43f5e 55%, #fecdd3 100%)",
    aspect: 1.02,
  },
];

export const CARD_SPRING = {
  type: "spring" as const,
  stiffness: 260,
  damping: 28,
  mass: 0.85,
};

export const FAN_PEEK_SPRING = {
  type: "spring" as const,
  stiffness: 340,
  damping: 30,
  mass: 0.72,
};

export const SWITCH_PILL_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 34,
};
