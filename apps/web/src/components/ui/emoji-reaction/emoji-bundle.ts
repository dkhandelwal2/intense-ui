import { RAW_EMOJI_BUNDLE } from "./emoji-bundle-data";
import type { EmojiCategoryId, EmojiItem } from "./types";

export const EMOJI_CATEGORIES: ReadonlyArray<{
  id: EmojiCategoryId;
  label: string;
  icon: string;
}> = [
  { id: "all", label: "All", icon: "✨" },
  { id: "smileys", label: "Smileys", icon: "😀" },
  { id: "gestures", label: "People", icon: "👋" },
  { id: "nature", label: "Nature", icon: "🐶" },
  { id: "food", label: "Food", icon: "🍕" },
  { id: "party", label: "Activities", icon: "🎉" },
  { id: "travel", label: "Travel", icon: "🚀" },
  { id: "objects", label: "Objects", icon: "💡" },
  { id: "symbols", label: "Symbols", icon: "⚡" },
  { id: "flags", label: "Flags", icon: "🏁" },
];

export const EMOJI_BUNDLE: readonly EmojiItem[] = RAW_EMOJI_BUNDLE.map(
  ([emoji, name, category]) => ({
    emoji,
    name,
    keywords: name.toLowerCase().split(/\s+/),
    category,
  })
);
