import type {
  RevealCopyAccent,
  RevealCopySize,
} from "@/components/ui/reveal-copy";

export interface RevealCopyCustomProps {
  value: string;
  visibleStart: number;
  visibleEnd: number;
  groupSize: number;
  maskChar: string;
  revealDuration: number;
  copiedDuration: number;
  hideAfterCopy: boolean;
  size: RevealCopySize;
  accent: RevealCopyAccent;
  disabled: boolean;
}

export const DEFAULT_REVEAL_COPY_PROPS: RevealCopyCustomProps = {
  value: "4485 1996 2057 7516",
  visibleStart: 4,
  visibleEnd: 4,
  groupSize: 4,
  maskChar: "x",
  revealDuration: 5000,
  copiedDuration: 1600,
  hideAfterCopy: true,
  size: "md",
  accent: "emerald",
  disabled: false,
};
