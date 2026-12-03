"use client";

import React from "react";
import { Recorder, type RecorderVariant } from "@/components/ui/recorder";
import { cn } from "@/lib/utils";
import type { RecorderCustomProps } from "./types";

export interface RecorderPreviewProps {
  customProps: RecorderCustomProps;
  activeTocId?: string;
  isCustomizing?: boolean;
  className?: string;
}

export function RecorderPreview({
  customProps,
  activeTocId = "video",
  isCustomizing = false,
  className,
}: RecorderPreviewProps) {
  const activeVariant: RecorderVariant = isCustomizing
    ? customProps.variant
    : activeTocId === "audio"
      ? "audio"
      : "video";

  return (
    <div className={cn("w-full flex flex-col items-center justify-center p-4", className)}>
      <Recorder
        key={`recorder-${activeTocId}-${activeVariant}-${customProps.size}-${customProps.defaultCameraOn}-${customProps.defaultMuted}`}
        variant={activeVariant}
        defaultStatus={customProps.status}
        title={customProps.title || undefined}
        size={customProps.size}
        defaultCameraOn={customProps.defaultCameraOn}
        defaultMuted={customProps.defaultMuted}
        initialSeconds={customProps.initialSeconds}
      />
    </div>
  );
}
