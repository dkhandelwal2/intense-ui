export interface MorphGalleryExample {
  readonly id: string;
  readonly label: string;
  readonly emoji: string;
  readonly description: string;
  readonly code: string;
}

export const MORPH_GALLERY_EXAMPLES: readonly MorphGalleryExample[] = [
  {
    id: "all-layouts",
    label: "All Layouts",
    emoji: "▦",
    description:
      "Switch smoothly between Grid, Masonry, List, Fan, Carousel, and 3D Helix from one interactive gallery.",
    code: `"use client";

import { MorphGallery } from "@/components/ui/morph-gallery";

export default function MorphGalleryDemo() {
  return <MorphGallery defaultLayout="grid" />;
}`,
  },
] as const;
