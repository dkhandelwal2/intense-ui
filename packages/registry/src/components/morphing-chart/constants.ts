import type { MorphingChartItem } from "./types";

export const DEFAULT_MORPHING_CHART_ITEMS: readonly MorphingChartItem[] = [
  {
    id: "behance",
    name: "Behance",
    amount: 58120,
    formattedAmount: "$58,120",
    percentage: 11,
    barHeightPercent: 58,
    iconKey: "behance",
  },
  {
    id: "dribbble",
    name: "Dribbble",
    amount: 227459,
    formattedAmount: "$227,459",
    percentage: 43,
    barHeightPercent: 92,
    iconKey: "dribbble",
  },
  {
    id: "google",
    name: "Google",
    amount: 37028,
    formattedAmount: "$37,028",
    percentage: 7,
    barHeightPercent: 46,
    iconKey: "google",
  },
  {
    id: "instagram",
    name: "Instagram",
    amount: 142823,
    formattedAmount: "$142,823",
    percentage: 27,
    barHeightPercent: 32,
    iconKey: "instagram",
  },
  {
    id: "store",
    name: "Direct Store",
    amount: 63400,
    formattedAmount: "$63,400",
    percentage: 12,
    barHeightPercent: 76,
    iconKey: "store",
  },
] as const;

export const MORPH_BEZIER = [0.22, 1, 0.36, 1] as const;

export const BRAND_ACCENT_HEX: Record<
  NonNullable<MorphingChartItem["iconKey"]>,
  string
> = {
  dribbble: "#EA4C89",
  instagram: "#DD2A7B",
  behance: "#1769FF",
  google: "#4285F4",
  store: "#10B981",
};

export const FALLBACK_ACCENT_PALETTE: readonly string[] = [
  "#FF0084",
  "#6366F1",
  "#0EA5E9",
  "#10B981",
  "#F59E0B",
  "#8B5CF6",
] as const;

export function resolveItemAccentColor(
  item: MorphingChartItem,
  index = 0
): string {
  if (item.color) return item.color;
  if (item.iconKey && BRAND_ACCENT_HEX[item.iconKey]) {
    return BRAND_ACCENT_HEX[item.iconKey];
  }
  return FALLBACK_ACCENT_PALETTE[index % FALLBACK_ACCENT_PALETTE.length];
}

export function withColorAlpha(color: string, percent: number): string {
  return `color-mix(in srgb, ${color} ${percent}%, transparent)`;
}
