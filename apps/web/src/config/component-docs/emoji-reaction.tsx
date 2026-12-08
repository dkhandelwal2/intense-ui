import React from "react";
import type { ComponentDocData } from "./types";
import { EMOJI_REACTION_EXAMPLES } from "@/components/showcases/emoji-reaction/constants";

export { EMOJI_REACTION_EXAMPLES };

export const EMOJI_REACTION_USAGE = `"use client";

import { EmojiReaction } from "@/components/ui/emoji-reaction";

export default function EmojiReactionDemo() {
  return (
    <div className="flex items-center justify-center p-8">
      <EmojiReaction
        variant="bar"
        size="md"
        spreadCount={12}
        enable3D
        showBundlePicker
      />
    </div>
  );
}`;

export const emojiReactionDoc: ComponentDocData = {
  usageCode: EMOJI_REACTION_USAGE,
  codeContent: EMOJI_REACTION_USAGE,
  codes: EMOJI_REACTION_EXAMPLES.reduce((acc, ex) => {
    acc[ex.id] = ex.code;
    return acc;
  }, {} as Record<string, string>),
  tocItems: EMOJI_REACTION_EXAMPLES.map((ex) => ({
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
      title: "Emoji Reaction Props",
      props: [
        { prop: "emojis", type: "readonly string[]", defaultValue: '["❤️","🔥","🎉","😂","😮","🚀"]', description: "Quick-access emojis displayed in the reaction bar." },
        { prop: "emojiBundle", type: "readonly EmojiItem[]", defaultValue: "EMOJI_BUNDLE", description: "Full searchable & categorized emoji bundle for the '+' picker." },
        { prop: "spreadCount", type: "number", defaultValue: "12", description: "Number of 3D emoji particles spawned per reaction burst." },
        { prop: "size", type: '"sm" | "md" | "lg" | "xl"', defaultValue: '"md"', description: "Controls both reaction button dimensions and spreading emoji particle size." },
        { prop: "variant", type: '"trigger" | "bar"', defaultValue: '"trigger"', description: "Compact trigger button that opens the bar, or an always-visible toolbar." },
        { prop: "defaultOpen", type: "boolean", defaultValue: "false", description: "Opens the reaction bar initially when variant is 'trigger'." },
        { prop: "enable3D", type: "boolean", defaultValue: "true", description: "Enables 3D perspective tumble (rotateX, rotateY, translateZ) on spreading emojis." },
        { prop: "showBundlePicker", type: "boolean", defaultValue: "true", description: "Shows the '+' button to open the searchable emoji bundle." },
        { prop: "showCounts", type: "boolean", defaultValue: "true", description: "Displays interactive reaction count pills." },
        { prop: "initialCounts", type: "Record<string, number>", defaultValue: "{}", description: "Initial reaction counts keyed by emoji character." },
        { prop: "onReact", type: "(emoji: string, counts: Record<string, number>) => void", defaultValue: "-", description: "Callback fired whenever a reaction is triggered." },
      ],
    },
  ],
};
