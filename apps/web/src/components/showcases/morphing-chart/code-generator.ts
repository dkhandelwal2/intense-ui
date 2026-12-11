import type { MorphingChartCustomProps } from "./types";

export function generateMorphingChartCode(props: MorphingChartCustomProps): string {
  const propLines: string[] = [];

  if (props.defaultView !== "chart") {
    propLines.push(`  defaultView="${props.defaultView}"`);
  }
  if (!props.showFilters) {
    propLines.push(`  showFilters={false}`);
  }
  if (props.showFilterLabel) {
    propLines.push(`  showFilterLabel`);
  }
  if (props.filterLabel !== "Filters") {
    propLines.push(`  filterLabel="${props.filterLabel}"`);
  }

  const jsx =
    propLines.length === 0
      ? `      <MorphingChart />`
      : `      <MorphingChart\n${propLines.map((l) => `      ${l}`).join("\n")}\n      />`;

  return `"use client";

import { MorphingChart } from "@/components/ui/morphing-chart";

export default function MorphingChartDemo() {
  return (
    <div className="flex items-center justify-center p-6">
${jsx}
    </div>
  );
}`;
}
