import React from "react";
import type { ComponentDocData } from "./types";
import { MORPH_GALLERY_EXAMPLES } from "@/components/showcases/morph-gallery/constants";

export { MORPH_GALLERY_EXAMPLES };

export const MORPH_GALLERY_USAGE = `"use client";

import { MorphGallery } from "@/components/ui/morph-gallery";

export default function MorphGalleryDemo() {
  return (
    <div className="flex items-center justify-center p-8">
      <MorphGallery
        title="Visual archive"
        lede="Browse the same collection across six layouts."
        defaultLayout="grid"
      />
    </div>
  );
}`;

export const morphGalleryDoc: ComponentDocData = {
  usageCode: MORPH_GALLERY_USAGE,
  codeContent: MORPH_GALLERY_USAGE,
  codes: MORPH_GALLERY_EXAMPLES.reduce(
    (acc, ex) => {
      acc[ex.id] = ex.code;
      return acc;
    },
    {} as Record<string, string>
  ),
  tocItems: MORPH_GALLERY_EXAMPLES.map((ex) => ({
    id: ex.id,
    label: ex.label,
    icon: (
      <span
        role="img"
        aria-label={ex.label}
        className="inline-flex select-none items-center justify-center leading-none"
      >
        {ex.emoji}
      </span>
    ),
  })),
  dependencies: [
    { name: "framer-motion", command: "npm install framer-motion" },
    { name: "lucide-react", command: "npm install lucide-react" },
    { name: "clsx", command: "npm install clsx" },
    { name: "tailwind-merge", command: "npm install tailwind-merge" },
  ],
  propGroups: [
    {
      title: "Morph Gallery Props",
      props: [
        {
          prop: "items",
          type: "MorphItem[]",
          defaultValue: "DEFAULT_MORPH_ITEMS",
          description:
            "Cards arranged across layouts. Supports image URLs or rich CSS gradient tones with title, subtitle, description, and meta.",
        },
        {
          prop: "maxItems",
          type: "number",
          defaultValue: "-",
          description:
            "Optional limit on the number of items rendered from `items`. Omit (or pass <= 0) to render all items.",
        },
        {
          prop: "layouts",
          type: "readonly MorphLayout[]",
          defaultValue: "All 9 modes",
          description:
            'Restricts available modes (e.g. `["fan"]` for a single locked style or `["grid", "list"]` for a subset). Auto-hides the switcher when only 1 mode is provided.',
        },
        {
          prop: "showSwitch",
          type: "boolean",
          defaultValue: "true",
          description:
            "Explicitly shows or hides the layout switcher rail (always hidden when only 1 layout is available).",
        },
        {
          prop: "defaultLayout",
          type: '"grid" | "masonry" | "list" | "bento" | "fan" | "stack" | "carousel" | "orbit" | "helix"',
          defaultValue: '"grid"',
          description: "Initial layout mode when uncontrolled.",
        },
        {
          prop: "layout",
          type: "MorphLayout",
          defaultValue: "-",
          description: "Controlled active layout mode.",
        },
        {
          prop: "title",
          type: "string",
          defaultValue: "-",
          description: "Optional heading rendered above the layout switcher.",
        },
        {
          prop: "lede",
          type: "string",
          defaultValue: "-",
          description: "Optional supporting copy below the heading.",
        },
        {
          prop: "showCaption",
          type: "boolean",
          defaultValue: "true",
          description: "Displays the live caption bar below the gallery stage.",
        },
        {
          prop: "onLayoutChange",
          type: "(layout: MorphLayout) => void",
          defaultValue: "-",
          description: "Callback fired when switching between layout modes.",
        },
        {
          prop: "onOpen",
          type: "(item: MorphItem | null) => void",
          defaultValue: "-",
          description:
            "Callback fired when a card expands in place or closes.",
        },
        {
          prop: "className",
          type: "string",
          defaultValue: "-",
          description: "Additional Tailwind classes for the root container.",
        },
      ],
    },
  ],
};
