import type React from "react";

export type ScratchCardFoilPreset = "theme" | "silver" | "gold" | "obsidian";

export type ScratchCardVariant =
  | "classic"
  | "gift-ribbon"
  | "lottery-ticket"
  | "holographic";

export interface ScratchCardProps {
  /** Hidden content revealed as the user scratches away the foil layer. */
  children: React.ReactNode;
  /** Width of the scratch card in pixels. Defaults to 320. */
  width?: number;
  /** Height of the scratch card in pixels. Defaults to 200. */
  height?: number;
  /** Diameter of the scratch brush in pixels. Defaults to 28. */
  brushSize?: number;
  /** Percentage (0-100) of the card that must be scratched to auto-reveal the rest. Defaults to 55. */
  finishPercent?: number;
  /** Visual card style variant. Defaults to "classic". */
  variant?: ScratchCardVariant;
  /** Foil preset style. Defaults to "silver". */
  foilPreset?: ScratchCardFoilPreset;
  /** Custom CSS color or gradient stop override for the foil layer. */
  coverColor?: string;
  /** Optional prompt text rendered on top of the foil layer. Defaults to "Scratch to reveal". */
  coverText?: string;
  /** Optional image URL drawn onto the scratchable foil canvas. */
  coverImage?: string;
  /** Disables scratching interaction. Defaults to false. */
  disabled?: boolean;
  /** Shows a reset button once scratching begins or completes. Defaults to true. */
  showReset?: boolean;
  /** Shows a live percentage badge while scratching. Defaults to false. */
  showProgress?: boolean;
  /** Callback fired when the user starts scratching. */
  onScratchStart?: () => void;
  /** Callback fired with the current scratched percentage (0-100). */
  onScratchProgress?: (percent: number) => void;
  /** Callback fired once the scratched area reaches `finishPercent` or `reveal()` is called. */
  onComplete?: () => void;
  /** Callback fired when the card is reset. */
  onReset?: () => void;
  /** Additional CSS classes for the outer wrapper. */
  className?: string;
}

export interface ScratchCardRef {
  /** Restores the unscratched foil layer. */
  reset: () => void;
  /** Immediately reveals the hidden content and fires `onComplete`. */
  reveal: () => void;
  /** Returns the current scratched percentage (0-100). */
  getProgress: () => number;
}

export interface PaintSurfaceOptions {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  variant: ScratchCardVariant;
  foilPreset: ScratchCardFoilPreset;
  coverColor?: string;
  coverText?: string;
}
