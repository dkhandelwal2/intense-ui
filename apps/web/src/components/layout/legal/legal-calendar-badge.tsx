"use client";

import React from "react";
import { parseCalendarDate } from "./rich-legal-text";

export interface LegalCalendarBadgeProps {
  lastUpdated: string;
}

export const LegalCalendarBadge = React.memo(function LegalCalendarBadge({
  lastUpdated,
}: LegalCalendarBadgeProps) {
  const { day, monthYear } = parseCalendarDate(lastUpdated);

  return (
    <div
      aria-label={`Last updated ${lastUpdated}`}
      title={`Last updated ${lastUpdated}`}
      className="shrink-0 flex flex-col items-center gap-1.5 select-none pt-2"
    >
      {/* 3D Layered Calendar Icon */}
      <div className="relative w-[84px] h-[86px]">
        {/* Left & Right Binder Rings */}
        <span
          aria-hidden="true"
          className="absolute -top-2.5 left-[18px] z-20 w-[9px] h-[20px] rounded-full bg-white border border-zinc-200/80 shadow-[0_2px_5px_rgba(0,0,0,0.18)]"
        />
        <span
          aria-hidden="true"
          className="absolute -top-2.5 right-[18px] z-20 w-[9px] h-[20px] rounded-full bg-white border border-zinc-200/80 shadow-[0_2px_5px_rgba(0,0,0,0.18)]"
        />

        {/* Vibrant Orange-to-Red/Pink Top Backing */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[56px] rounded-[18px] bg-gradient-to-br from-[#FF7A00] via-[#FF3B30] to-[#FF1752] shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_8px_20px_-6px_rgba(255,45,85,0.45)]"
        />

        {/* Front Frosted-Top White Sheet */}
        <div className="absolute inset-x-0 bottom-0 h-[66px] z-10 rounded-[18px] bg-white border border-zinc-200/70 shadow-[0_10px_24px_-6px_rgba(0,0,0,0.18),0_2px_6px_rgba(0,0,0,0.06)] overflow-hidden flex flex-col items-center justify-center pt-1">
          {/* Soft Warm Color Bleed at Top Edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-9 bg-gradient-to-b from-[#FF5E3A]/28 via-[#FF2A5F]/15 to-transparent"
          />

          <span className="relative text-[11px] font-bold uppercase tracking-wide text-[#FF2D37] leading-none">
            {monthYear}
          </span>
          <span className="relative mt-0.5 text-[30px] font-black leading-none tracking-tight tabular-nums text-zinc-950">
            {day}
          </span>
        </div>
      </div>

      <span className="text-[9.5px] font-mono font-semibold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
        Last Updated
      </span>
    </div>
  );
});
