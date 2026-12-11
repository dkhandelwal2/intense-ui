import type { MorphingChartView } from "@/components/ui/morphing-chart";

export interface MorphingChartCustomProps {
  defaultView: MorphingChartView;
  showFilters: boolean;
  showFilterLabel: boolean;
  filterLabel: string;
}

export const DEFAULT_MORPHING_CHART_PROPS: MorphingChartCustomProps = {
  defaultView: "chart",
  showFilters: true,
  showFilterLabel: false,
  filterLabel: "Filters",
};
