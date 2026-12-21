"use client";

import React from "react";
import { MorphGallery } from "@/components/ui/morph-gallery";
import type { MorphGalleryCustomProps } from "./types";

interface MorphGalleryPreviewProps {
  customProps: MorphGalleryCustomProps;
  activeTocId?: string;
  isCustomizing?: boolean;
  compact?: boolean;
}

export function MorphGalleryPreview({
  customProps,
  compact = false,
}: MorphGalleryPreviewProps) {
  if (compact) {
    return (
      <div className="flex h-full w-full items-center justify-center overflow-hidden p-1">
        <div className="flex w-[142%] shrink-0 origin-center scale-[0.66] items-center justify-center">
          <MorphGallery
            key={`compact-${customProps.defaultLayout}`}
            maxItems={customProps.itemCount}
            defaultLayout={customProps.defaultLayout}
            showCaption={false}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex w-full items-center justify-center p-2">
      <MorphGallery
        key={customProps.defaultLayout}
        maxItems={customProps.itemCount}
        defaultLayout={customProps.defaultLayout}
        showCaption={customProps.showCaption}
        title={customProps.showHeader ? "Visual archive" : undefined}
        lede={
          customProps.showHeader
            ? "Switch layouts or drag the carousel and helix."
            : undefined
        }
      />
    </div>
  );
}
