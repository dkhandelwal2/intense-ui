export interface MorphingChartExample {
  id: string;
  label: string;
  emoji: string;
  description: string;
  code: string;
}

export const MORPHING_CHART_EXAMPLES: readonly MorphingChartExample[] = [
  {
    id: "chart-view",
    label: "Bar Chart View",
    emoji: "📊",
    description: "5-bar referrer breakdown with diagonal-hatched category and click-to-morph switcher.",
    code: `"use client";

import { MorphingChart } from "@/components/ui/morphing-chart";

export default function MorphingChartDemo() {
  return <MorphingChart />;
}`,
  },
  {
    id: "list-view",
    label: "Ranked List View",
    emoji: "📋",
    description: "Starts in the ranked 5-row list view with dollar totals and share pills.",
    code: `"use client";

import { MorphingChart } from "@/components/ui/morphing-chart";

export default function MorphingChartListDemo() {
  return <MorphingChart defaultView="list" />;
}`,
  },
] as const;
