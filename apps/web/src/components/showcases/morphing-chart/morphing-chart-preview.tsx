"use client";

import React from "react";
import { MorphingChart } from "@/components/ui/morphing-chart";
import type { MorphingChartCustomProps } from "./types";

interface MorphingChartPreviewProps {
  customProps: MorphingChartCustomProps;
  activeTocId?: string;
  isCustomizing?: boolean;
}

export function MorphingChartPreview({
  customProps,
  activeTocId,
  isCustomizing = false,
}: MorphingChartPreviewProps) {
  if (!isCustomizing && activeTocId) {
    if (activeTocId === "list-view") {
      return (
        <div className="flex w-full items-center justify-center p-4">
          <MorphingChart defaultView="list" />
        </div>
      );
    }
  }

  return (
    <div className="flex w-full items-center justify-center p-4">
      <MorphingChart
        key={customProps.defaultView}
        defaultView={customProps.defaultView}
        showFilters={customProps.showFilters}
        showFilterLabel={customProps.showFilterLabel}
        filterLabel={customProps.filterLabel}
      />
    </div>
  );
}
