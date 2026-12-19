"use client";

import React from "react";
import { AnalogClockMini } from "./analog-clock";
import { TimeFormat, formatClockTime } from "./clock-helpers";

interface CapsuleClockProps {
  currentTime: Date;
  dateStr: string;
  timeFormat: TimeFormat;
}

export const CapsuleClock = React.memo(function CapsuleClock({
  currentTime,
  dateStr,
  timeFormat,
}: CapsuleClockProps) {
  const { hoursStr, minutesStr, secondsStr, periodLabel } = formatClockTime(
    currentTime,
    timeFormat
  );

  return (
    <div className="flex items-center gap-2 min-w-0">
      <div title="System Clock">
        <AnalogClockMini date={currentTime} />
      </div>

      <div className="flex flex-col min-w-0 leading-tight">
        <div
          suppressHydrationWarning
          className="flex items-center gap-1 text-xs font-mono font-bold text-foreground tracking-tight"
        >
          <span>
            {hoursStr}:{minutesStr}
          </span>
          <span className="text-[10px] text-muted-foreground font-normal">
            :{secondsStr}
          </span>
          {periodLabel && (
            <span className="text-[10px] font-semibold text-foreground/70 ml-0.5">
              {periodLabel}
            </span>
          )}
        </div>
        <span
          suppressHydrationWarning
          className="text-[10px] font-mono text-muted-foreground truncate"
        >
          {dateStr}
        </span>
      </div>
    </div>
  );
});
