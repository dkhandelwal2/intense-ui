import type { EmojiReactionSize } from "./types";

export const DEFAULT_SPREAD_COUNT = 8;

export const DEFAULT_QUICK_EMOJIS: readonly string[] = [
  "😍",
  "🤩",
  "😂",
  "🥺",
  "🔥",
  "🚀",
];

export const EMOJI_SIZE_CONFIG: Record<
  EmojiReactionSize,
  {
    buttonClass: string;
    emojiClass: string;
    particleFontPx: number;
    triggerClass: string;
    spreadDistance: number;
    spreadHeight: number;
  }
> = {
  sm: {
    buttonClass: "h-8 w-8 text-lg",
    emojiClass: "text-lg",
    particleFontPx: 20,
    triggerClass: "h-8 w-8 text-base",
    spreadDistance: 56,
    spreadHeight: 120,
  },
  md: {
    buttonClass: "h-10 w-10 text-2xl",
    emojiClass: "text-2xl",
    particleFontPx: 28,
    triggerClass: "h-10 w-10 text-xl",
    spreadDistance: 78,
    spreadHeight: 155,
  },
  lg: {
    buttonClass: "h-9 w-9 sm:h-12 sm:w-12 text-xl sm:text-3xl",
    emojiClass: "text-xl sm:text-3xl",
    particleFontPx: 36,
    triggerClass: "h-10 w-10 sm:h-12 sm:w-12 text-xl sm:text-2xl",
    spreadDistance: 98,
    spreadHeight: 185,
  },
  xl: {
    buttonClass: "h-10 w-10 sm:h-14 sm:w-14 text-2xl sm:text-4xl",
    emojiClass: "text-2xl sm:text-4xl",
    particleFontPx: 44,
    triggerClass: "h-11 w-11 sm:h-14 sm:w-14 text-2xl sm:text-3xl",
    spreadDistance: 118,
    spreadHeight: 215,
  },
};
