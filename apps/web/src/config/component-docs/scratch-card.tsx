import React from "react";
import type { ComponentDocData } from "./types";
import { SCRATCH_CARD_EXAMPLES } from "@/components/showcases/scratch-card/constants";

export { SCRATCH_CARD_EXAMPLES };

export const SCRATCH_CARD_USAGE = `"use client";

import { ScratchCard } from "@/components/ui/scratch-card";

export default function ScratchCardDemo() {
  return (
    <div className="flex items-center justify-center p-8">
      <ScratchCard foilPreset="silver" showProgress>
        <div className="text-center space-y-1">
          <p className="text-2xl font-black tracking-tight">50% OFF</p>
          <p className="text-xs font-mono text-[var(--theme-primary)]">
            CODE: INTENSE50
          </p>
        </div>
      </ScratchCard>
    </div>
  );
}`;

export const scratchCardDoc: ComponentDocData = {
  usageCode: SCRATCH_CARD_USAGE,
  codeContent: SCRATCH_CARD_USAGE,
  codes: SCRATCH_CARD_EXAMPLES.reduce((acc, ex) => {
    acc[ex.id] = ex.code;
    return acc;
  }, {} as Record<string, string>),
  tocItems: SCRATCH_CARD_EXAMPLES.map((ex) => ({
    id: ex.id,
    label: ex.label,
    icon: (
      <span
        role="img"
        aria-label={ex.label}
        className="inline-flex items-center justify-center select-none leading-none"
      >
        {ex.emoji}
      </span>
    ),
  })),
  dependencies: [
    { name: "lucide-react", command: "npm install lucide-react" },
    { name: "clsx", command: "npm install clsx" },
    { name: "tailwind-merge", command: "npm install tailwind-merge" },
  ],
  propGroups: [
    {
      title: "Scratch Card Props",
      props: [
        { prop: "children", type: "React.ReactNode", defaultValue: "-", description: "Hidden reward or content revealed underneath the scratchable foil." },
        { prop: "width", type: "number", defaultValue: "320", description: "Width of the scratch card in pixels." },
        { prop: "height", type: "number", defaultValue: "200", description: "Height of the scratch card in pixels." },
        { prop: "brushSize", type: "number", defaultValue: "28", description: "Scratch brush diameter in pixels." },
        { prop: "finishPercent", type: "number", defaultValue: "55", description: "Percentage (0-100) of scratched area required to auto-reveal the rest." },
        { prop: "variant", type: '"classic" | "gift-ribbon" | "lottery-ticket" | "holographic"', defaultValue: '"classic"', description: "Visual surface style such as wrapped gift ribbon, perforated lottery ticket, holographic prism, or classic brushed foil." },
        { prop: "foilPreset", type: '"silver" | "gold" | "obsidian" | "theme"', defaultValue: '"silver"', description: "Metallic or theme-accented foil gradient preset." },
        { prop: "coverColor", type: "string", defaultValue: "-", description: "Custom solid color override for the foil layer." },
        { prop: "coverText", type: "string", defaultValue: '"Scratch to reveal"', description: "Prompt text painted onto the foil surface." },
        { prop: "coverImage", type: "string", defaultValue: "-", description: "Optional image URL drawn onto the scratchable canvas." },
        { prop: "showProgress", type: "boolean", defaultValue: "false", description: "Shows a live scratched percentage badge." },
        { prop: "showReset", type: "boolean", defaultValue: "true", description: "Shows a reset button once scratching begins." },
        { prop: "disabled", type: "boolean", defaultValue: "false", description: "Disables pointer and keyboard reveal interactions." },
        { prop: "onScratchStart", type: "() => void", defaultValue: "-", description: "Callback fired when scratching begins." },
        { prop: "onScratchProgress", type: "(percent: number) => void", defaultValue: "-", description: "Callback fired with the current scratched percentage." },
        { prop: "onComplete", type: "() => void", defaultValue: "-", description: "Callback fired when the card is revealed." },
        { prop: "onReset", type: "() => void", defaultValue: "-", description: "Callback fired when the foil is reset." },
      ],
    },
  ],
};
