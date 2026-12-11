import type React from "react";

export type MorphingChartView = "chart" | "list";

export interface MorphingChartItem {
  id: string;
  name: string;
  amount: number;
  formattedAmount: string;
  percentage: number;
  /** Relative bar height (0-100) in chart view */
  barHeightPercent: number;
  /** Optional diagonal-hatched bar style */
  hatched?: boolean;
  /** Optional custom accent color (hex, rgb, hsl, or CSS variable) */
  color?: string;
  /** Optional custom icon node overriding iconKey */
  icon?: React.ReactNode;
  iconKey?: "behance" | "dribbble" | "google" | "instagram" | "store";
}

export interface MorphingChartProps {
  /** Controlled view mode */
  view?: MorphingChartView;
  /** Initial view mode when uncontrolled */
  defaultView?: MorphingChartView;
  /** Callback when view mode toggles */
  onViewChange?: (view: MorphingChartView) => void;
  /** Dataset items */
  items?: readonly MorphingChartItem[];
  /** Show or hide the Filters button */
  showFilters?: boolean;
  /** Show text label inside the Filters pill (icon-only when false) */
  showFilterLabel?: boolean;
  /** Filters button label */
  filterLabel?: string;
  /** Sort descending option label */
  sortDescLabel?: string;
  /** Sort ascending option label */
  sortAscLabel?: string;
  /** Reset filter option label */
  resetFilterLabel?: string;
  /** Accessible label when switching to list view */
  switchToListLabel?: string;
  /** Accessible label when switching to bar chart view */
  switchToChartLabel?: string;
  /** Additional root className */
  className?: string;
}
