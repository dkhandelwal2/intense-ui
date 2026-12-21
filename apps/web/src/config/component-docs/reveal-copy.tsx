import React from "react";
import type { ComponentDocData } from "./types";
import { REVEAL_COPY_EXAMPLES } from "@/components/showcases/reveal-copy/constants";

export { REVEAL_COPY_EXAMPLES };

export const REVEAL_COPY_USAGE = `"use client";

import { RevealCopy } from "@/components/ui/reveal-copy";

export default function RevealCopyDemo() {
  return (
    <div className="flex items-center justify-center p-8">
      <RevealCopy
        value="4485 1996 2057 7516"
        onCopy={(val) => console.log("Copied:", val)}
      />
    </div>
  );
}`;

export const revealCopyDoc: ComponentDocData = {
  usageCode: REVEAL_COPY_USAGE,
  codeContent: REVEAL_COPY_USAGE,
  codes: REVEAL_COPY_EXAMPLES.reduce((acc, ex) => {
    acc[ex.id] = ex.code;
    return acc;
  }, {} as Record<string, string>),
  tocItems: REVEAL_COPY_EXAMPLES.map((ex) => ({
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
    { name: "framer-motion", command: "npm install framer-motion" },
    { name: "lucide-react", command: "npm install lucide-react" },
    { name: "clsx", command: "npm install clsx" },
    { name: "tailwind-merge", command: "npm install tailwind-merge" },
  ],
  propGroups: [
    {
      title: "Reveal Copy Props",
      props: [
        {
          prop: "value",
          type: "string",
          defaultValue: '"4485 1996 2057 7516"',
          description:
            "Sensitive string displayed masked, revealed temporarily, and copied to the clipboard on click.",
        },
        {
          prop: "visibleStart",
          type: "number",
          defaultValue: "4",
          description: "Number of leading characters kept visible while masked.",
        },
        {
          prop: "visibleEnd",
          type: "number",
          defaultValue: "4",
          description: "Number of trailing characters kept visible while masked.",
        },
        {
          prop: "groupSize",
          type: "number",
          defaultValue: "4",
          description:
            "Characters per visual group. Set to 0 to render as a single continuous string.",
        },
        {
          prop: "maskChar",
          type: "string",
          defaultValue: '"x"',
          description: "Character glyph used to conceal hidden digits.",
        },
        {
          prop: "revealDuration",
          type: "number",
          defaultValue: "5000",
          description:
            "Duration in milliseconds the value stays revealed before the countdown ring completes and re-masks.",
        },
        {
          prop: "copiedDuration",
          type: "number",
          defaultValue: "1600",
          description:
            "Duration in milliseconds the checkmark confirmation state stays visible.",
        },
        {
          prop: "hideAfterCopy",
          type: "boolean",
          defaultValue: "true",
          description:
            "Automatically re-mask the value once the copied checkmark animation finishes.",
        },
        {
          prop: "size",
          type: '"sm" | "md" | "lg"',
          defaultValue: '"md"',
          description: "Visual size preset for the pill and action button.",
        },
        {
          prop: "accent",
          type: '"emerald" | "indigo" | "sky" | "rose" | "amber" | "violet"',
          defaultValue: '"emerald"',
          description:
            "Color accent applied to the revealed copy button, countdown ring, and copied state.",
        },
        {
          prop: "labels",
          type: "RevealCopyLabels",
          defaultValue: "{}",
          description:
            "Custom aria-label and screen reader announcement strings for each state.",
        },
        {
          prop: "disabled",
          type: "boolean",
          defaultValue: "false",
          description: "Disables reveal and copy interactions.",
        },
        {
          prop: "onReveal",
          type: "() => void",
          defaultValue: "-",
          description: "Callback fired when transitioning from masked to revealed.",
        },
        {
          prop: "onHide",
          type: "() => void",
          defaultValue: "-",
          description: "Callback fired when transitioning back to masked.",
        },
        {
          prop: "onCopy",
          type: "(value: string) => void",
          defaultValue: "-",
          description: "Callback fired after copying the unmasked value.",
        },
        {
          prop: "className",
          type: "string",
          defaultValue: "-",
          description: "Additional Tailwind CSS classes applied to the outer container.",
        },
      ],
    },
  ],
};
