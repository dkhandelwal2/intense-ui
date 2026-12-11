import React from "react";
import type { ComponentDocData } from "./types";
import { MORPHING_CHART_EXAMPLES } from "@/components/showcases/morphing-chart/constants";

export { MORPHING_CHART_EXAMPLES };

export const MORPHING_CHART_USAGE = `"use client";

import { MorphingChart } from "@/components/ui/morphing-chart";

export default function MorphingChartDemo() {
  return (
    <div className="flex items-center justify-center p-8">
      <MorphingChart />
    </div>
  );
}`;

export const morphingChartDoc: ComponentDocData = {
  usageCode: MORPHING_CHART_USAGE,
  codeContent: MORPHING_CHART_USAGE,
  codes: MORPHING_CHART_EXAMPLES.reduce((acc, ex) => {
    acc[ex.id] = ex.code;
    return acc;
  }, {} as Record<string, string>),
  tocItems: MORPHING_CHART_EXAMPLES.map((ex) => ({
    id: ex.id,
    label: ex.label,
    icon: (
      <span
        role="img"
        aria-label={ex.label}
        className="inline-flex items-center justify-center select-none leading-none"
      >
        {ex.emoji}
      </span>
    ),
  })),
  dependencies: [
    { name: "framer-motion", command: "npm install framer-motion" },
    { name: "lucide-react", command: "npm install lucide-react" },
    { name: "clsx", command: "npm install clsx" },
    { name: "tailwind-merge", command: "npm install tailwind-merge" },
  ],
  propGroups: [
    {
      title: "Morphing Chart Props",
      props: [
        { prop: "view", type: '"chart" | "list"', defaultValue: "-", description: "Controlled active view mode." },
        { prop: "defaultView", type: '"chart" | "list"', defaultValue: '"chart"', description: "Initial view mode when uncontrolled." },
        { prop: "onViewChange", type: '(view: "chart" | "list") => void', defaultValue: "-", description: "Callback fired when toggling between bar chart and ranked list views." },
        { prop: "items", type: "readonly MorphingChartItem[]", defaultValue: "5 referrer items", description: "Dataset rendered across both views; each item supports custom `color` and `icon` props." },
        { prop: "showFilters", type: "boolean", defaultValue: "true", description: "Shows or hides the top-right Filters button." },
        { prop: "showFilterLabel", type: "boolean", defaultValue: "false", description: "Shows text next to the filter icon when true; icon-only when false." },
        { prop: "filterLabel", type: "string", defaultValue: '"Filters"', description: "Configurable label and aria-label for the filter button." },
        { prop: "sortDescLabel", type: "string", defaultValue: '"Highest amount"', description: "Label for descending sort option." },
        { prop: "sortAscLabel", type: "string", defaultValue: '"Lowest amount"', description: "Label for ascending sort option." },
        { prop: "switchToListLabel", type: "string", defaultValue: '"Switch to list view"', description: "Accessible aria-label when switching to list view." },
        { prop: "switchToChartLabel", type: "string", defaultValue: '"Switch to bar chart view"', description: "Accessible aria-label when switching to bar chart view." },
      ],
    },
    {
      title: "MorphingChartItem Fields",
      description: "Each object in the `items` array supports custom colors, icons, and metrics.",
      props: [
        { prop: "id", type: "string", defaultValue: "-", description: "Unique identifier for the item." },
        { prop: "name", type: "string", defaultValue: "-", description: "Display label shown in list rows and the hover readout pill." },
        { prop: "amount", type: "number", defaultValue: "-", description: "Numeric value used for sorting when filters are applied." },
        { prop: "formattedAmount", type: "string", defaultValue: "-", description: "Formatted currency/metric string displayed in list rows and bar hover pill." },
        { prop: "percentage", type: "number", defaultValue: "-", description: "Share percentage (0–100) driving proportional bar heights, liquid wave fills, and list hover pill." },
        { prop: "color", type: "string", defaultValue: "Brand / palette", description: "Custom CSS accent color (hex, rgb, hsl, or CSS variable) for hover borders, water-flow fill, and readout text." },
        { prop: "icon", type: "React.ReactNode", defaultValue: "-", description: "Custom React icon node overriding `iconKey`." },
        { prop: "iconKey", type: '"behance" | "dribbble" | "google" | "instagram" | "store"', defaultValue: "-", description: "Built-in brand icon preset." },
        { prop: "hatched", type: "boolean", defaultValue: "false", description: "Optional diagonal-hatched bar background pattern." },
      ],
    },
  ],
};
