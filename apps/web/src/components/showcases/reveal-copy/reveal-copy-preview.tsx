"use client";

import React from "react";
import { RevealCopy } from "@/components/ui/reveal-copy";
import type { RevealCopyCustomProps } from "./types";

interface RevealCopyPreviewProps {
  customProps: RevealCopyCustomProps;
  activeTocId?: string;
  isCustomizing?: boolean;
}

export function RevealCopyPreview({
  customProps,
  activeTocId,
  isCustomizing,
}: RevealCopyPreviewProps) {
  if (!isCustomizing && activeTocId === "api-key") {
    return (
      <div className="flex w-full items-center justify-center p-4">
        <RevealCopy
          value="sklive9f4a2c8e1b7d30a5"
          visibleStart={6}
          visibleEnd={4}
          groupSize={0}
          maskChar="•"
          accent="indigo"
        />
      </div>
    );
  }

  if (!isCustomizing && activeTocId === "recovery-code") {
    return (
      <div className="flex w-full items-center justify-center p-4">
        <RevealCopy
          value="9482 7103 5529"
          visibleStart={0}
          visibleEnd={4}
          groupSize={4}
          maskChar="*"
          accent="sky"
          size="lg"
          revealDuration={8000}
        />
      </div>
    );
  }

  return (
    <div className="flex w-full items-center justify-center p-4">
      <RevealCopy
        value={customProps.value}
        visibleStart={customProps.visibleStart}
        visibleEnd={customProps.visibleEnd}
        groupSize={customProps.groupSize}
        maskChar={customProps.maskChar}
        revealDuration={customProps.revealDuration}
        copiedDuration={customProps.copiedDuration}
        hideAfterCopy={customProps.hideAfterCopy}
        size={customProps.size}
        accent={customProps.accent}
        disabled={customProps.disabled}
      />
    </div>
  );
}
