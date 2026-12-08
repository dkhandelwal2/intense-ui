export interface EmojiReactionExample {
  readonly id: string;
  readonly label: string;
  readonly emoji: string;
  readonly code: string;
}

export const EMOJI_REACTION_EXAMPLES: readonly EmojiReactionExample[] = [
  {
    id: "default",
    label: "Reaction Bar",
    emoji: "🔥",
    code: `"use client";

import { EmojiReaction } from "@/components/ui/emoji-reaction";

export default function EmojiReactionDemo() {
  return (
    <EmojiReaction
      variant="bar"
      size="md"
      spreadCount={12}
      enable3D
      showBundlePicker
      initialCounts={{ "🔥": 14, "🚀": 8 }}
    />
  );
}`,
  },
  {
    id: "trigger",
    label: "Trigger Popover",
    emoji: "😊",
    code: `"use client";

import { EmojiReaction } from "@/components/ui/emoji-reaction";

export default function TriggerEmojiReactionDemo() {
  return (
    <EmojiReaction
      variant="trigger"
      size="lg"
      spreadCount={16}
      enable3D
      showBundlePicker
    />
  );
}`,
  },
];
