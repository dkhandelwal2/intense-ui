import type { ScratchCardFoilPreset } from "./types";

export const DEFAULT_SCRATCH_WIDTH = 320;
export const DEFAULT_SCRATCH_HEIGHT = 200;
export const DEFAULT_BRUSH_SIZE = 28;
export const DEFAULT_FINISH_PERCENT = 55;

export const SCRATCH_FOIL_GRADIENTS: Record<
  ScratchCardFoilPreset,
  readonly [string, string, string]
> = {
  silver: ["#e4e4e7", "#a1a1aa", "#d4d4d8"],
  gold: ["#fde68a", "#d97706", "#f59e0b"],
  obsidian: ["#27272a", "#09090b", "#18181b"],
  theme: ["var(--theme-primary)", "#ec4899", "#8b5cf6"],
};

export function resolveCssColor(color: string, fallback = "#a1a1aa"): string {
  if (!color.startsWith("var(")) return color;
  if (typeof window === "undefined") return fallback;
  const varName = color.slice(4, -1).trim().split(",")[0].trim();
  const resolved = getComputedStyle(document.documentElement)
    .getPropertyValue(varName)
    .trim();
  return resolved || fallback;
}
