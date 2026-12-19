"use client";

import React from "react";
import { ScreensaverThemeConfig } from "./screensaver-helpers";
import { ScreensaverHorizonMeter } from "./screensaver-horizon-meter";

const SHORT_MONTH_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "short",
});

interface ScreensaverCalendarCardProps {
  currentTime: Date;
  weekdayStr: string;
  fullDateStr: string;
  dayOfYear: number;
  weekNum: number;
  dayProgress: number;
  isDay: boolean;
  theme: ScreensaverThemeConfig;
  shouldAnimate: boolean;
}

/**
 * Tactile Apple-style Calendar Bento card with binder rings, date display, and horizon meter.
 */
export const ScreensaverCalendarCard = React.memo(
  function ScreensaverCalendarCard({
    currentTime,
    weekdayStr,
    fullDateStr,
    dayOfYear,
    weekNum,
    dayProgress,
    isDay,
    theme,
    shouldAnimate,
  }: ScreensaverCalendarCardProps) {
    const monthLabel = SHORT_MONTH_FORMATTER.format(currentTime).toUpperCase();
    const yearLabel = currentTime.getFullYear();
    const dayNumber = currentTime.getDate();

    return (
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative pt-2 text-left cursor-default select-none"
      >
        {/* Protruding Binder Rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-10 sm:inset-x-12 z-20 flex items-center justify-between"
        >
          <span className="w-2.5 h-5 rounded-full bg-white dark:bg-zinc-200 shadow-[0_2px_6px_rgba(0,0,0,0.35)] ring-1 ring-black/10" />
          <span className="w-2.5 h-5 rounded-full bg-white dark:bg-zinc-200 shadow-[0_2px_6px_rgba(0,0,0,0.35)] ring-1 ring-black/10" />
        </div>

        {/* Calendar Shell */}
        <div className="relative h-full rounded-[22px] bg-gradient-to-br from-orange-500 via-red-500 to-rose-600 p-[1.5px] shadow-[0_18px_40px_-14px_rgba(244,63,94,0.35)] dark:shadow-[0_20px_48px_-14px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden">
          {/* Orange-Red Header Band */}
          <div className="flex items-center justify-between gap-2 px-4 sm:px-5 pt-3 pb-2 text-white">
            <span className="text-[11px] font-extrabold tracking-[0.14em] uppercase drop-shadow-xs">
              {monthLabel} {yearLabel}
            </span>

            <div className="flex items-center gap-1.5 shrink-0">
              <span className="px-2 py-0.5 rounded-md bg-white/20 backdrop-blur-xs text-[10px] font-mono font-semibold text-white">
                D{dayOfYear}
              </span>
              <span className="px-2 py-0.5 rounded-md bg-white/20 backdrop-blur-xs text-[10px] font-mono font-semibold text-white">
                W{weekNum}
              </span>
            </div>
          </div>

          {/* Overlapping Calendar Page */}
          <div className="flex-1 rounded-[20px] bg-gradient-to-b from-rose-50 via-white to-white dark:from-zinc-900 dark:via-zinc-950 dark:to-zinc-950 p-3.5 sm:px-5 sm:py-3.5 shadow-[0_-4px_14px_rgba(0,0,0,0.12)] dark:shadow-[0_-4px_16px_rgba(0,0,0,0.45)] flex flex-col justify-between gap-2.5 sm:gap-3">
            <div className="flex items-center gap-3 sm:gap-3.5">
              <span className="text-3xl sm:text-4xl font-black text-zinc-950 dark:text-white leading-none tracking-tight tabular-nums">
                {dayNumber}
              </span>
              <div className="flex flex-col min-w-0 leading-tight">
                <span className="text-sm sm:text-base font-bold text-rose-600 dark:text-rose-400 tracking-tight truncate">
                  {weekdayStr}
                </span>
                <span className="text-xs text-zinc-500 dark:text-zinc-400 font-medium truncate">
                  {fullDateStr}
                </span>
              </div>
            </div>

            <ScreensaverHorizonMeter
              currentTime={currentTime}
              monthLabel={monthLabel}
              weekNum={weekNum}
              dayProgress={dayProgress}
              isDay={isDay}
              theme={theme}
              shouldAnimate={shouldAnimate}
            />
          </div>
        </div>
      </div>
    );
  }
);
