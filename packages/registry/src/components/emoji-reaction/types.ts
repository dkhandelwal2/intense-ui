import type React from "react";

export type EmojiReactionSize = "sm" | "md" | "lg" | "xl";

export type EmojiReactionVariant = "trigger" | "bar";

export type EmojiCategoryId =
  | "all"
  | "smileys"
  | "gestures"
  | "nature"
  | "food"
  | "party"
  | "travel"
  | "objects"
  | "symbols"
  | "flags";

export interface EmojiItem {
  emoji: string;
  name: string;
  keywords: readonly string[];
  category: Exclude<EmojiCategoryId, "all">;
}

export interface SpreadParticle {
  id: string;
  emoji: string;
  originX: number;
  originY: number;
  targetX: number;
  targetY: number;
  targetZ: number;
  rotateX: number;
  rotateY: number;
  rotateZ: number;
  scalePeak: number;
  duration: number;
  delay: number;
}

export interface EmojiReactionProps {
  /** Quick-access emojis shown in the reaction bar. Defaults to a curated set of 6. */
  emojis?: readonly string[];
  /** Custom full emoji bundle items for the "+" picker. Defaults to the built-in bundle. */
  emojiBundle?: readonly EmojiItem[];
  /** Number of 3D particles spawned per reaction burst. Defaults to 12. */
  spreadCount?: number;
  /** Size of reaction buttons and 3D spreading emojis. Defaults to "md". */
  size?: EmojiReactionSize;
  /** Display mode: compact "trigger" button that opens the bar, or always-visible "bar". Defaults to "trigger". */
  variant?: EmojiReactionVariant;
  /** Whether the reaction bar starts open in "trigger" mode. Defaults to false. */
  defaultOpen?: boolean;
  /** Show the "+" button to open the full searchable emoji bundle picker. Defaults to true. */
  showBundlePicker?: boolean;
  /** Show reaction count pills for reacted emojis. Defaults to true. */
  showCounts?: boolean;
  /** Enable 3D perspective tumble & depth on spreading emojis. Defaults to true. */
  enable3D?: boolean;
  /** Initial reaction counts keyed by emoji character. */
  initialCounts?: Record<string, number>;
  /** Callback fired whenever an emoji reaction is triggered. */
  onReact?: (emoji: string, counts: Record<string, number>) => void;
  /** Additional CSS classes for the root container. */
  className?: string;
}

export interface EmojiBundlePopoverProps {
  bundle: readonly EmojiItem[];
  onSelect: (emoji: string, event: React.MouseEvent<HTMLButtonElement>) => void;
  onClose: () => void;
}

export interface EmojiSpreadLayerProps {
  particles: readonly SpreadParticle[];
  fontSizePx: number;
  enable3D: boolean;
}

export interface UseEmojiParticlesOptions {
  barRef: React.RefObject<HTMLDivElement | null>;
  plusBtnRef: React.RefObject<HTMLButtonElement | null>;
  spreadCount: number;
  spreadDistance: number;
  spreadHeight: number;
  enable3D: boolean;
}
