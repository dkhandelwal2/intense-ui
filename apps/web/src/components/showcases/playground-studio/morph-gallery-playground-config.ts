import type { MorphLayout } from "@/components/ui/morph-gallery";

export interface MorphGalleryOptionConfig {
  readonly value: MorphLayout;
  readonly label: string;
  readonly spec: string;
  readonly badge: string;
}

export const MORPH_GALLERY_MODE_OPTIONS: readonly MorphGalleryOptionConfig[] = [
  { value: "grid", label: "Grid", spec: "Equal square tiles", badge: "GRD" },
  {
    value: "masonry",
    label: "Masonry",
    spec: "Shortest-column packing",
    badge: "MSN",
  },
  { value: "list", label: "List", spec: "Compact row metadata", badge: "LST" },
  {
    value: "bento",
    label: "Bento",
    spec: "Asymmetric editorial mosaic",
    badge: "BNT",
  },
  { value: "fan", label: "Fan", spec: "Circular fanned deck", badge: "FAN" },
  {
    value: "stack",
    label: "Stack",
    spec: "Peelable polaroid deck",
    badge: "STK",
  },
  {
    value: "carousel",
    label: "Carousel",
    spec: "Draggable 3D coverflow",
    badge: "CAR",
  },
  {
    value: "orbit",
    label: "Orbit",
    spec: "Radial 3D turntable ring",
    badge: "ORB",
  },
  {
    value: "helix",
    label: "Helix",
    spec: "Depth-sorted 3D spiral",
    badge: "HLX",
  },
] as const;

export const MORPH_GALLERY_COUNT_OPTIONS = [
  { value: 6, label: "6 Cards", spec: "Minimal gallery", badge: "06" },
  { value: 9, label: "9 Cards", spec: "Balanced 3×3", badge: "09" },
  { value: 12, label: "12 Cards", spec: "Full collection", badge: "12" },
] as const;
