import type { EmojiReactionCustomProps } from "./types";

export function generateEmojiReactionCode(
  props: EmojiReactionCustomProps
): string {
  const lines = [
    `"use client";`,
    ``,
    `import { EmojiReaction } from "@/components/ui/emoji-reaction";`,
    ``,
    `export default function EmojiReactionExample() {`,
    `  return (`,
    `    <EmojiReaction`,
    `      variant="${props.variant}"`,
    `      size="${props.emojiSize}"`,
    `      spreadCount={${props.spreadCount}}`,
    `      enable3D={${props.enable3D}}`,
    `      showBundlePicker={${props.showBundlePicker}}`,
    `      showCounts={${props.showCounts}}`,
    `    />`,
    `  );`,
    `}`,
  ];
  return lines.join("\n");
}
