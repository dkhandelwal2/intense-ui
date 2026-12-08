"use client";

import React from "react";
import {
  EmojiReaction,
  type EmojiReactionSize,
  type EmojiReactionVariant,
} from "@/components/ui/emoji-reaction";
import { cn } from "@/lib/utils";
import type { EmojiReactionCustomProps } from "./types";

export interface EmojiReactionPreviewProps {
  customProps: EmojiReactionCustomProps;
  activeTocId?: string;
  isCustomizing?: boolean;
  className?: string;
}

export function EmojiReactionPreview({
  customProps,
  activeTocId = "default",
  isCustomizing = false,
  className,
}: EmojiReactionPreviewProps) {
  const activeVariant: EmojiReactionVariant = isCustomizing
    ? customProps.variant
    : activeTocId === "trigger"
      ? "trigger"
      : "bar";

  const activeSize: EmojiReactionSize = isCustomizing
    ? customProps.emojiSize
    : "md";

  const activeSpreadCount = isCustomizing
    ? customProps.spreadCount
    : activeTocId === "trigger"
      ? 16
      : 12;

  return (
    <div
      className={cn(
        "w-full flex flex-col items-center justify-center gap-3 p-6 min-h-[220px]",
        className
      )}
    >
      <EmojiReaction
        key={`emoji-${activeTocId}-${activeVariant}-${activeSize}-${activeSpreadCount}`}
        variant={activeVariant}
        size={activeSize}
        spreadCount={activeSpreadCount}
        enable3D={customProps.enable3D}
        showBundlePicker={customProps.showBundlePicker}
        showCounts={customProps.showCounts}
        initialCounts={{ "🔥": 14, "🚀": 8 }}
      />
      <p className="text-[11px] font-mono text-muted-foreground text-center">
        Click or hold any emoji for a {activeSpreadCount}× 3D burst, or tap + for the full bundle
      </p>
    </div>
  );
}
