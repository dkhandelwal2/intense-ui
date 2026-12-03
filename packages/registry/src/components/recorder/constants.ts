import type { Transition } from "framer-motion";
import type { RecorderSize } from "./types";

export const RECORDER_MORPH_SPRING: Transition = {
  type: "spring",
  stiffness: 420,
  damping: 32,
  mass: 0.85,
};

export const RECORDER_SIZE_CLASSES: Record<
  RecorderSize,
  {
    button: string;
  }
> = {
  sm: {
    button: "h-9 w-9",
  },
  md: {
    button: "h-11 w-11",
  },
  lg: {
    button: "h-12 w-12",
  },
};

export function formatRecorderDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
