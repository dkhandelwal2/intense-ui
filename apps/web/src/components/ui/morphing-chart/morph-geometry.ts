import type { MorphingChartItem } from "./types";

export type MorphPhase =
  | "chart"
  | "to-list-collapse"
  | "to-list-move"
  | "list"
  | "to-chart-collapse"
  | "to-chart-move";

export type SortOrder = "default" | "desc" | "asc";

export const TOKEN_SIZE = 38;
export const BAR_WIDTH = 46;
export const MIN_BAR_GAP = 10;
export const ROW_HEIGHT = 40;
export const ROW_GAP = 8;
export const MIN_BAR_HEIGHT = 68;
export const MAX_BAR_HEIGHT = 212;
export const STAGE_VIEWPORT_HEIGHT = 232;

export interface ItemMorphFrame {
  x: number;
  y: number;
  width: number;
  height: number;
  borderRadius: number;
  delay: number;
}

export interface StageMetrics {
  chartCanvasWidth: number;
  activeCanvasWidth: number;
  activeCanvasHeight: number;
  chartBaselineY: number;
}

export function computeStageMetrics(
  itemCount: number,
  stageWidth: number,
  phase: MorphPhase
): StageMetrics {
  const listTotalHeight =
    itemCount * ROW_HEIGHT + Math.max(0, itemCount - 1) * ROW_GAP;
  const isListMode =
    phase === "list" || phase === "to-list-move" || phase === "to-chart-collapse";

  const minChartCanvasWidth =
    itemCount > 1
      ? itemCount * BAR_WIDTH + (itemCount - 1) * MIN_BAR_GAP
      : BAR_WIDTH;
  const chartCanvasWidth = Math.max(stageWidth, minChartCanvasWidth);

  return {
    chartCanvasWidth,
    activeCanvasWidth: isListMode ? stageWidth : chartCanvasWidth,
    activeCanvasHeight: isListMode
      ? Math.max(STAGE_VIEWPORT_HEIGHT, listTotalHeight)
      : STAGE_VIEWPORT_HEIGHT,
    chartBaselineY: STAGE_VIEWPORT_HEIGHT - 12,
  };
}

export function computeItemMorphFrame(params: {
  phase: MorphPhase;
  chartIdx: number;
  listIndex: number;
  itemCount: number;
  percentage: number;
  maxPercentage: number;
  stageWidth: number;
  metrics: StageMetrics;
}): ItemMorphFrame {
  const {
    phase,
    chartIdx,
    listIndex,
    itemCount,
    percentage,
    maxPercentage,
    stageWidth,
    metrics,
  } = params;

  const ratio = Math.max(0, Math.min(1, percentage / maxPercentage));
  const barHeight = Math.round(
    MIN_BAR_HEIGHT + ratio * (MAX_BAR_HEIGHT - MIN_BAR_HEIGHT)
  );
  const barTop = metrics.chartBaselineY - barHeight;

  const colGap =
    itemCount > 1
      ? (metrics.chartCanvasWidth - BAR_WIDTH * itemCount) / (itemCount - 1)
      : 0;
  const chartX = Math.round(chartIdx * (BAR_WIDTH + colGap));
  const tokenChartX = Math.round(chartX + (BAR_WIDTH - TOKEN_SIZE) / 2);
  const listY = listIndex * (ROW_HEIGHT + ROW_GAP);

  switch (phase) {
    case "chart":
      return { x: chartX, y: barTop, width: BAR_WIDTH, height: barHeight, borderRadius: 15, delay: 0 };
    case "to-list-collapse":
      return { x: tokenChartX, y: barTop + 4, width: TOKEN_SIZE, height: TOKEN_SIZE, borderRadius: TOKEN_SIZE / 2, delay: 0 };
    case "to-list-move":
      return { x: 0, y: listY + 1, width: TOKEN_SIZE, height: TOKEN_SIZE, borderRadius: TOKEN_SIZE / 2, delay: listIndex * 0.032 };
    case "list":
      return { x: 0, y: listY, width: stageWidth, height: ROW_HEIGHT, borderRadius: 16, delay: listIndex * 0.05 };
    case "to-chart-collapse":
      return { x: 0, y: listY + 1, width: TOKEN_SIZE, height: TOKEN_SIZE, borderRadius: TOKEN_SIZE / 2, delay: (itemCount - 1 - listIndex) * 0.03 };
    case "to-chart-move":
      return { x: tokenChartX, y: barTop + 4, width: TOKEN_SIZE, height: TOKEN_SIZE, borderRadius: TOKEN_SIZE / 2, delay: chartIdx * 0.032 };
  }
}

/**
 * Ensures item percentages are non-negative and their total never exceeds 100%.
 * When total > 100, scales items proportionally to sum to 100 using largest-remainder rounding.
 */
export function normalizeMorphingChartItems(
  items: readonly MorphingChartItem[]
): MorphingChartItem[] {
  const sanitized = items.map((item) => ({
    ...item,
    percentage: Number.isFinite(item.percentage) ? Math.max(0, item.percentage) : 0,
  }));

  const total = sanitized.reduce((sum, item) => sum + item.percentage, 0);
  if (total <= 100 || total === 0) {
    return sanitized;
  }

  if (process.env.NODE_ENV !== "production") {
    console.warn(
      `[MorphingChart] Total item percentage (${total}%) exceeds 100%. Scaling values proportionally to 100%.`
    );
  }

  const exact = sanitized.map((item) => (item.percentage / total) * 100);
  const floored = exact.map((val) => Math.floor(val));
  let remainder = 100 - floored.reduce((sum, val) => sum + val, 0);

  const rankedByFraction = exact
    .map((val, idx) => ({ idx, frac: val - floored[idx] }))
    .sort((a, b) => b.frac - a.frac);

  for (let i = 0; i < rankedByFraction.length && remainder > 0; i++) {
    floored[rankedByFraction[i].idx] += 1;
    remainder -= 1;
  }

  return sanitized.map((item, idx) => ({
    ...item,
    percentage: floored[idx],
  }));
}
