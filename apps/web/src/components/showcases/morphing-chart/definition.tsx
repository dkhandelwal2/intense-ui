import React from "react";
import type { ShowcaseDefinition } from "../registry-types";
import { DEFAULT_MORPHING_CHART_PROPS, MorphingChartCustomProps } from "./types";
import { MorphingChartPreview } from "./morphing-chart-preview";
import { generateMorphingChartCode } from "./code-generator";
import { MorphingChartPlaygroundStudio } from "../playground-studio";

export const morphingChartShowcaseDefinition: ShowcaseDefinition<MorphingChartCustomProps> = {
  slug: "morphing-chart",
  defaultProps: DEFAULT_MORPHING_CHART_PROPS,
  renderPreview: ({ customProps, activeTocId, isCustomizing }) => (
    <MorphingChartPreview
      customProps={customProps}
      activeTocId={activeTocId}
      isCustomizing={isCustomizing}
    />
  ),
  renderPlayground: ({ customProps, onChange, onViewCode, hidePreview = true }) => (
    <MorphingChartPlaygroundStudio
      customProps={customProps}
      onChange={onChange}
      onViewCode={onViewCode}
      hidePreview={hidePreview}
      className="w-full h-full flex-1 min-h-0 flex flex-col"
    />
  ),
  generateCode: ({ customProps }) => generateMorphingChartCode(customProps),
  getMeta: (props) => ({
    activeScale: props.defaultView === "chart" ? "Bar Chart" : "List View",
    activeColor: props.showFilters ? props.filterLabel : "No Filters",
  }),
};
