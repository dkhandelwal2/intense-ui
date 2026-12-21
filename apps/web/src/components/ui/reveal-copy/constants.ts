import type { RevealCopyAccent, RevealCopySize } from "./types";

export const DEFAULT_REVEAL_VALUE = "4485 1996 2057 7516";
export const DEFAULT_VISIBLE_START = 4;
export const DEFAULT_VISIBLE_END = 4;
export const DEFAULT_GROUP_SIZE = 4;
export const DEFAULT_MASK_CHAR = "x";
export const DEFAULT_REVEAL_DURATION = 5000;
export const DEFAULT_COPIED_DURATION = 1600;

export const ICON_SPRING = {
  type: "spring",
  stiffness: 480,
  damping: 32,
  mass: 0.7,
} as const;

export const BUTTON_SPRING = {
  type: "spring",
  stiffness: 420,
  damping: 28,
} as const;

export interface SizeToken {
  container: string;
  text: string;
  groupGap: string;
  buttonSize: number;
  buttonRadius: number;
  buttonClass: string;
  iconClass: string;
  strokeWidth: number;
}

export const SIZE_TOKENS: Record<RevealCopySize, SizeToken> = {
  sm: {
    container: "h-10 rounded-xl pl-3.5 pr-1.5 gap-3",
    text: "text-sm tracking-[0.04em]",
    groupGap: "gap-2",
    buttonSize: 28,
    buttonRadius: 8,
    buttonClass: "h-7 w-7 rounded-lg",
    iconClass: "h-3.5 w-3.5",
    strokeWidth: 2,
  },
  md: {
    container: "h-12 rounded-2xl pl-4 pr-1.5 gap-4",
    text: "text-[15px] sm:text-base tracking-[0.05em]",
    groupGap: "gap-2.5",
    buttonSize: 36,
    buttonRadius: 10,
    buttonClass: "h-9 w-9 rounded-[10px]",
    iconClass: "h-4 w-4",
    strokeWidth: 2.25,
  },
  lg: {
    container: "h-14 rounded-2xl pl-5 pr-2 gap-5",
    text: "text-lg tracking-[0.05em]",
    groupGap: "gap-3",
    buttonSize: 40,
    buttonRadius: 11,
    buttonClass: "h-10 w-10 rounded-[11px]",
    iconClass: "h-[18px] w-[18px]",
    strokeWidth: 2.25,
  },
};

export interface AccentToken {
  revealedBg: string;
  revealedText: string;
  revealedHover: string;
  copiedBg: string;
  copiedText: string;
  ringStroke: string;
  ringTrack: string;
  swatch: string;
}

export const ACCENT_TOKENS: Record<RevealCopyAccent, AccentToken> = {
  emerald: {
    revealedBg: "bg-emerald-50 dark:bg-emerald-500/15",
    revealedText: "text-emerald-600 dark:text-emerald-400",
    revealedHover: "hover:bg-emerald-100/90 dark:hover:bg-emerald-500/25",
    copiedBg: "bg-emerald-500 dark:bg-emerald-500",
    copiedText: "text-white",
    ringStroke: "#10b981",
    ringTrack: "rgba(16, 185, 129, 0.2)",
    swatch: "#10b981",
  },
  indigo: {
    revealedBg: "bg-indigo-50 dark:bg-indigo-500/15",
    revealedText: "text-indigo-600 dark:text-indigo-400",
    revealedHover: "hover:bg-indigo-100/90 dark:hover:bg-indigo-500/25",
    copiedBg: "bg-indigo-600 dark:bg-indigo-500",
    copiedText: "text-white",
    ringStroke: "#6366f1",
    ringTrack: "rgba(99, 102, 241, 0.2)",
    swatch: "#6366f1",
  },
  sky: {
    revealedBg: "bg-sky-50 dark:bg-sky-500/15",
    revealedText: "text-sky-600 dark:text-sky-400",
    revealedHover: "hover:bg-sky-100/90 dark:hover:bg-sky-500/25",
    copiedBg: "bg-sky-500 dark:bg-sky-500",
    copiedText: "text-white",
    ringStroke: "#0ea5e9",
    ringTrack: "rgba(14, 165, 233, 0.2)",
    swatch: "#0ea5e9",
  },
  rose: {
    revealedBg: "bg-rose-50 dark:bg-rose-500/15",
    revealedText: "text-rose-600 dark:text-rose-400",
    revealedHover: "hover:bg-rose-100/90 dark:hover:bg-rose-500/25",
    copiedBg: "bg-rose-500 dark:bg-rose-500",
    copiedText: "text-white",
    ringStroke: "#f43f5e",
    ringTrack: "rgba(244, 63, 94, 0.2)",
    swatch: "#f43f5e",
  },
  amber: {
    revealedBg: "bg-amber-50 dark:bg-amber-500/15",
    revealedText: "text-amber-600 dark:text-amber-400",
    revealedHover: "hover:bg-amber-100/90 dark:hover:bg-amber-500/25",
    copiedBg: "bg-amber-500 dark:bg-amber-500",
    copiedText: "text-white",
    ringStroke: "#f59e0b",
    ringTrack: "rgba(245, 158, 11, 0.22)",
    swatch: "#f59e0b",
  },
  violet: {
    revealedBg: "bg-violet-50 dark:bg-violet-500/15",
    revealedText: "text-violet-600 dark:text-violet-400",
    revealedHover: "hover:bg-violet-100/90 dark:hover:bg-violet-500/25",
    copiedBg: "bg-violet-600 dark:bg-violet-500",
    copiedText: "text-white",
    ringStroke: "#8b5cf6",
    ringTrack: "rgba(139, 92, 246, 0.2)",
    swatch: "#8b5cf6",
  },
};

export const MASKED_BUTTON_CLASSES =
  "bg-indigo-50 text-indigo-600 hover:bg-indigo-100/90 dark:bg-indigo-500/15 dark:text-indigo-400 dark:hover:bg-indigo-500/25";
