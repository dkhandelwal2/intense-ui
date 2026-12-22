export type RevealCopyState = "masked" | "revealed" | "copied";

export type RevealCopySize = "sm" | "md" | "lg";

export type RevealCopyAccent =
  | "emerald"
  | "indigo"
  | "sky"
  | "rose"
  | "amber"
  | "violet";

export interface RevealCopyLabels {
  /** Aria label / title when the value is masked. */
  reveal?: string;
  /** Aria label / title when the value is revealed and ready to copy. */
  copy?: string;
  /** Aria label / title right after copying. */
  copied?: string;
  /** Screen reader announcement when revealed. */
  announcedReveal?: string;
  /** Screen reader announcement when re-masked. */
  announcedHide?: string;
  /** Screen reader announcement when copied. */
  announcedCopy?: string;
}

export interface RevealCopyGroup {
  /** Actual characters in this group (with separator already omitted). */
  chars: string;
  /** Display characters when masked. */
  maskedChars: string;
  /** True when at least one character in this group is masked. */
  hasMasked: boolean;
  /** Character-level mask flags for precise staggered animation. */
  isMaskedFlags: boolean[];
}

export interface RevealCopyProps {
  /** Sensitive string to display masked, reveal temporarily, and copy on click. */
  value: string;
  /** Number of leading characters kept visible while masked. */
  visibleStart?: number;
  /** Number of trailing characters kept visible while masked. */
  visibleEnd?: number;
  /** Characters per visual group. Set to `0` to disable grouping. */
  groupSize?: number;
  /** Mask character used to hide secret characters. */
  maskChar?: string;
  /** How long (in ms) the value stays revealed before auto-masking. */
  revealDuration?: number;
  /** How long (in ms) the copied checkmark state remains visible. */
  copiedDuration?: number;
  /** Automatically re-mask the value after the copied confirmation finishes. */
  hideAfterCopy?: boolean;
  /** Visual size preset. */
  size?: RevealCopySize;
  /** Accent color for the copy & countdown ring states. */
  accent?: RevealCopyAccent;
  /** Optional localized / custom accessibility labels. */
  labels?: RevealCopyLabels;
  /** Disable all interactions. */
  disabled?: boolean;
  /** Additional classes for the outer container. */
  className?: string;
  /** Fired when the value transitions from masked to revealed. */
  onReveal?: () => void;
  /** Fired when the value transitions back to masked. */
  onHide?: () => void;
  /** Fired after the value is successfully copied to the clipboard. */
  onCopy?: (value: string) => void;
}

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

export interface RevealGroupItem {
  group: RevealCopyGroup;
  staggerDelay: number;
}

export interface RevealValueProps {
  items: RevealGroupItem[];
  isMasked: boolean;
  reducedMotion: boolean;
  textClassName: string;
  groupGapClassName: string;
}

export interface UseRevealCopyOptions {
  value: string;
  revealDuration: number;
  copiedDuration: number;
  hideAfterCopy: boolean;
  disabled: boolean;
  labels: RevealCopyLabels;
  onReveal?: () => void;
  onHide?: () => void;
  onCopy?: (value: string) => void;
}

export interface BuildRevealGroupsOptions {
  visibleStart: number;
  visibleEnd: number;
  groupSize: number;
  maskChar: string;
}
