"use client";

import React from "react";
import { TagPicker } from "@/components/ui/tag-picker";
import type { TagPickerCustomProps } from "./types";

interface TagPickerPreviewProps {
  customProps: TagPickerCustomProps;
  activeTocId?: string;
  isCustomizing?: boolean;
}

export function TagPickerPreview({
  customProps,
  activeTocId,
  isCustomizing = false,
}: TagPickerPreviewProps) {
  if (!isCustomizing && activeTocId) {
    if (activeTocId === "max-tags") {
      return (
        <div className="flex w-full items-center justify-center p-4">
          <TagPicker maxTags={4} label="STACK (MAX 4)" />
        </div>
      );
    }
    if (activeTocId === "compact-size") {
      return (
        <div className="flex w-full items-center justify-center p-4">
          <TagPicker size="sm" label="TOPICS" />
        </div>
      );
    }
  }

  return (
    <div className="flex w-full items-center justify-center p-4">
      <TagPicker
        size={customProps.size}
        label={customProps.label}
        allowCreate={customProps.allowCreate}
        showSelectAll={customProps.showSelectAll}
        showRemoveAll={customProps.showRemoveAll}
        maxTags={customProps.maxTags}
      />
    </div>
  );
}
