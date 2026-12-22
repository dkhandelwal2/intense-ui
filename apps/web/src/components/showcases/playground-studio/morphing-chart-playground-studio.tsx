"use client";

import React from "react";
import { BarChart3, ListFilter } from "lucide-react";
import { PlaygroundStudio, PlaygroundStudioStepData } from "./core";
import {
  DEFAULT_MORPHING_CHART_PROPS,
  MorphingChartCustomProps,
} from "@/components/showcases/morphing-chart/types";
import { MorphingChartPreview } from "@/components/showcases/morphing-chart/morphing-chart-preview";

export interface MorphingChartPlaygroundStudioProps {
  customProps: MorphingChartCustomProps;
  onChange: React.Dispatch<React.SetStateAction<MorphingChartCustomProps>>;
  className?: string;
  hidePreview?: boolean;
  onViewCode?: () => void;
}

function BadgeThumb({ text }: { text: string }) {
  return (
    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-[10px] font-bold tracking-tight text-white dark:bg-zinc-800">
      {text}
    </span>
  );
}

const VIEW_OPTIONS = [
  { id: "chart" as const, label: "Bar Chart View", badge: "BAR", spec: "5 vertical referrer bars" },
  { id: "list" as const, label: "Ranked List View", badge: "LST", spec: "5 ranked amount rows" },
];

const FILTER_LABEL_OPTIONS = [
  { value: "Filters", label: "Filters (Default)", badge: "FLT", spec: "Standard filter pill label" },
  { value: "Sort", label: "Sort", badge: "SRT", spec: "Compact sort pill label" },
];

export function MorphingChartPlaygroundStudio({
  customProps,
  onChange,
  className,
  hidePreview = false,
  onViewCode,
}: MorphingChartPlaygroundStudioProps) {
  const steps: PlaygroundStudioStepData[] = [
    {
      id: "view",
      titleLine1: "Initial",
      titleLine2: "layout",
      categoryTag: "01 / 02",
      colorGradient: "bg-gradient-to-br from-[#6366F1] via-[#4F46E5] to-[#4338CA]",
      icon: <BarChart3 className="w-3.5 h-3.5" />,
      headerTitle: "Default View Mode",
      headerSubtitle: "bar chart columns or ranked list rows",
      headerEmoji: "📊",
      rows: VIEW_OPTIONS.map((opt) => ({
        id: `view-${opt.id}`,
        label: opt.label,
        spec: opt.spec,
        thumbnail: <BadgeThumb text={opt.badge} />,
        isSelected: customProps.defaultView === opt.id,
        onSelect: () => onChange((prev) => ({ ...prev, defaultView: opt.id })),
      })),
    },
    {
      id: "filters",
      titleLine1: "Filter",
      titleLine2: "controls",
      categoryTag: "02 / 02",
      colorGradient: "bg-gradient-to-br from-[#EC4899] via-[#DB2777] to-[#BE185D]",
      icon: <ListFilter className="w-3.5 h-3.5" />,
      headerTitle: "Filter Pill Controls",
      headerSubtitle: "toggle visibility & button label",
      headerEmoji: "🎛️",
      rows: [
        {
          id: "toggle-filters",
          label: "Show Filters Pill",
          spec: "Display top-right sort/filter menu",
          thumbnail: <BadgeThumb text="ON" />,
          actionType: "toggle",
          toggleChecked: customProps.showFilters,
          onSelect: () =>
            onChange((prev) => ({ ...prev, showFilters: !prev.showFilters })),
          onToggleChange: (checked) =>
            onChange((prev) => ({ ...prev, showFilters: checked })),
        },
        {
          id: "toggle-filter-label",
          label: "Show Filter Text",
          spec: "Show text next to filter icon",
          thumbnail: <BadgeThumb text="TXT" />,
          actionType: "toggle",
          toggleChecked: customProps.showFilterLabel,
          onSelect: () =>
            onChange((prev) => ({ ...prev, showFilterLabel: !prev.showFilterLabel })),
          onToggleChange: (checked) =>
            onChange((prev) => ({ ...prev, showFilterLabel: checked })),
        },
        ...FILTER_LABEL_OPTIONS.map((opt) => ({
          id: `filter-label-${opt.value}`,
          label: opt.label,
          spec: opt.spec,
          thumbnail: <BadgeThumb text={opt.badge} />,
          isSelected: customProps.filterLabel === opt.value,
          onSelect: () => onChange((prev) => ({ ...prev, filterLabel: opt.value })),
        })),
      ],
    },
  ];

  return (
    <PlaygroundStudio
      steps={steps}
      onReset={() => onChange(DEFAULT_MORPHING_CHART_PROPS)}
      onViewCode={onViewCode}
      hidePreview={hidePreview}
      className={className}
      preview={
        <div className="relative w-full h-full overflow-hidden">
          <div className="absolute left-1/2 top-1/2 w-[360px] -translate-x-1/2 -translate-y-1/2 origin-center scale-[0.72] xs:scale-[0.78] sm:scale-90 md:scale-100">
            <MorphingChartPreview customProps={customProps} isCustomizing={true} />
          </div>
        </div>
      }
    />
  );
}
