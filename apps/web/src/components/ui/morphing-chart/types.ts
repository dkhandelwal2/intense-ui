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

export type MorphPhase =
  | "chart"
  | "to-list-collapse"
  | "to-list-move"
  | "list"
  | "to-chart-collapse"
  | "to-chart-move";

export type SortOrder = "default" | "desc" | "asc";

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

export interface MorphingChartHeaderProps {
  activeView: MorphingChartView;
  iconPlayTrigger: number;
  onReplayIcon: () => void;
  onToggleView: () => void;
  switchToListLabel: string;
  switchToChartLabel: string;
  activeItem: MorphingChartItem | null;
  activeItemIndex: number;
  showFilters: boolean;
  showFilterLabel: boolean;
  filterLabel: string;
  sortOrder: SortOrder;
  onSortChange: (order: SortOrder) => void;
  filterOpen: boolean;
  onFilterOpenChange: React.Dispatch<React.SetStateAction<boolean>>;
  sortDescLabel: string;
  sortAscLabel: string;
  resetFilterLabel: string;
  shouldReduceMotion: boolean | null;
}

export interface MorphingChartItemNodeProps {
  item: MorphingChartItem;
  itemIndex: number;
  frame: ItemMorphFrame;
  phase: MorphPhase;
  listIndex: number;
  maxPercentage: number;
  isHighlighted: boolean;
  isDimmed: boolean;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
  shouldReduceMotion: boolean | null;
}
