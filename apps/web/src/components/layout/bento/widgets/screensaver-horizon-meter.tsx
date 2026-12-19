"use client";

import React, { useMemo, useState } from "react";
import { Calendar, Moon, Sparkles, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  ScreensaverThemeConfig,
  getMonthProgress,
  getTimeLeftToday,
  getWeekProgress,
  getYearProgress,
} from "./screensaver-helpers";

type HorizonMode = "day" | "week" | "month" | "year";

const HORIZON_ORDER: readonly HorizonMode[] = ["day", "week", "month", "year"];

const HORIZON_TABS: ReadonlyArray<{ id: HorizonMode; text: string }> = [
  { id: "day", text: "Day" },
  { id: "week", text: "Week" },
  { id: "month", text: "Month" },
  { id: "year", text: "Year" },
];

const DAY_MARKERS = ["00", "06", "12", "18", "24"] as const;
const YEAR_MARKERS = ["Jan", "Apr", "Jul", "Oct", "Dec"] as const;
const WEEK_MARKERS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

const ELAPSED_TICK_CLASS = "bg-rose-500/85 dark:bg-rose-400/90";
const PENDING_TICK_CLASS = "bg-zinc-400/45 dark:bg-white/20";

interface HorizonViewModel {
  percent: number;
  label: string;
  detail: string;
  ticks: number;
  isDiscreteColumns: boolean;
  markers: readonly string[];
  icon: React.ReactNode;
}

interface ScreensaverHorizonMeterProps {
  currentTime: Date;
  monthLabel: string;
  weekNum: number;
  dayProgress: number;
  isDay: boolean;
  theme: ScreensaverThemeConfig;
  shouldAnimate: boolean;
}

/**
 * Interactive Day / Week / Month / Year progress ruler for the screensaver calendar card.
 */
export const ScreensaverHorizonMeter = React.memo(
  function ScreensaverHorizonMeter({
    currentTime,
    monthLabel,
    weekNum,
    dayProgress,
    isDay,
    theme,
    shouldAnimate,
  }: ScreensaverHorizonMeterProps) {
    const [horizonMode, setHorizonMode] = useState<HorizonMode>("day");

    const year = currentTime.getFullYear();
    const month = currentTime.getMonth();
    const dayOfMonth = currentTime.getDate();
    const minuteOfDay = currentTime.getHours() * 60 + currentTime.getMinutes();
    const currentWeekDayIndex = (currentTime.getDay() || 7) - 1;

    const horizon: HorizonViewModel = useMemo(() => {
      switch (horizonMode) {
        case "day":
          return {
            percent: dayProgress,
            label: "Today",
            detail: getTimeLeftToday(currentTime),
            ticks: 24,
            isDiscreteColumns: false,
            markers: DAY_MARKERS,
            icon: isDay ? (
              <Sun className="size-3 text-amber-400" />
            ) : (
              <Moon className="size-3 text-sky-400" />
            ),
          };
        case "week":
          return {
            percent: getWeekProgress(currentTime),
            label: `Wk ${weekNum}`,
            detail: `${currentWeekDayIndex + 1}/7 days`,
            ticks: 7,
            isDiscreteColumns: true,
            markers: WEEK_MARKERS,
            icon: <Calendar className="size-3 text-emerald-400" />,
          };
        case "month": {
          const monthInfo = getMonthProgress(currentTime);
          return {
            percent: monthInfo.percent,
            label: monthLabel,
            detail: `${monthInfo.daysLeft}d left`,
            ticks: 28,
            isDiscreteColumns: false,
            markers: [
              "01",
              "08",
              "15",
              "22",
              String(monthInfo.daysInMonth).padStart(2, "0"),
            ],
            icon: <Calendar className="size-3 text-sky-400" />,
          };
        }
        case "year": {
          const yearInfo = getYearProgress(currentTime);
          return {
            percent: yearInfo.percent,
            label: `${year}`,
            detail: `${yearInfo.daysLeft}d left`,
            ticks: 12,
            isDiscreteColumns: false,
            markers: YEAR_MARKERS,
            icon: <Sparkles className="size-3 text-[var(--theme-primary)]" />,
          };
        }
      }
      // Recompute only on minute/day/mode changes rather than every second tick
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [horizonMode, dayProgress, isDay, weekNum, year, month, dayOfMonth, minuteOfDay, monthLabel]);

    const cycleHorizonMode = (e: React.MouseEvent) => {
      e.stopPropagation();
      setHorizonMode((prev) => {
        const nextIdx = (HORIZON_ORDER.indexOf(prev) + 1) % HORIZON_ORDER.length;
        return HORIZON_ORDER[nextIdx];
      });
    };

    return (
      <div className="flex flex-col gap-1.5 w-full">
        <div className="flex items-center justify-between gap-1.5 w-full min-h-6">
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <span className="inline-flex items-center justify-center size-4 shrink-0">
              {horizon.icon}
            </span>

            <div
              role="tablist"
              aria-label="Time horizon view"
              className="inline-flex items-center p-0.5 rounded-md bg-zinc-200/80 dark:bg-white/[0.08] border border-zinc-300/60 dark:border-white/10 shrink-0"
            >
              {HORIZON_TABS.map((tab) => {
                const active = horizonMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={(e) => {
                      e.stopPropagation();
                      setHorizonMode(tab.id);
                    }}
                    className={cn(
                      "px-1.5 py-0.5 rounded-[4px] text-[10px] font-mono font-semibold leading-none transition-colors cursor-pointer",
                      active
                        ? "bg-white dark:bg-zinc-800 text-rose-600 dark:text-rose-400 shadow-xs"
                        : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                    )}
                  >
                    {tab.text}
                  </button>
                );
              })}
            </div>
          </div>

          <span className="text-[10px] sm:text-[11px] font-mono font-semibold text-zinc-600 dark:text-zinc-300 tabular-nums shrink-0 truncate">
            <span className="text-zinc-400 dark:text-zinc-500 font-normal">
              {horizon.percent}% ·{" "}
            </span>
            {horizon.detail}
          </span>
        </div>

        <button
          type="button"
          onClick={cycleHorizonMode}
          aria-label={`${horizon.label} progress: ${horizon.percent}%. Click to cycle view.`}
          title="Click to cycle Day / Week / Month / Year"
          className="group/meter relative h-5 w-full rounded-md bg-zinc-100 dark:bg-black/45 border border-zinc-200/90 dark:border-white/10 overflow-hidden flex items-center cursor-pointer"
        >
          <div
            className={cn(
              "absolute inset-y-0 left-0 bg-gradient-to-r opacity-25 dark:opacity-30 transition-all duration-500",
              theme.accentGradient
            )}
            style={{ width: `${horizon.percent}%` }}
          />

          {horizon.isDiscreteColumns ? (
            <div className="relative z-10 w-full h-full px-1.5 grid grid-cols-7 items-center">
              {WEEK_MARKERS.map((marker, idx) => (
                <span key={marker} className="flex items-center justify-center">
                  <span
                    className={cn(
                      "w-px h-2.5 rounded-full transition-colors duration-300",
                      idx <= currentWeekDayIndex
                        ? ELAPSED_TICK_CLASS
                        : PENDING_TICK_CLASS
                    )}
                  />
                </span>
              ))}
            </div>
          ) : (
            <div className="relative z-10 w-full h-full px-2 flex items-center justify-between">
              {Array.from({ length: horizon.ticks + 1 }, (_, idx) => {
                const isElapsed = (idx / horizon.ticks) * 100 <= horizon.percent;
                const isMajor =
                  idx === 0 || idx === horizon.ticks || idx % 2 === 0;
                return (
                  <span
                    key={idx}
                    className={cn(
                      "w-px rounded-full transition-colors duration-300",
                      isMajor ? "h-2.5" : "h-1.5",
                      isElapsed ? ELAPSED_TICK_CLASS : PENDING_TICK_CLASS
                    )}
                  />
                );
              })}
            </div>
          )}

          <span
            className={cn(
              "absolute top-0.5 bottom-0.5 w-0.5 -translate-x-1/2 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.8)] z-20 transition-all duration-500",
              shouldAnimate && "animate-pulse"
            )}
            style={{ left: `${horizon.percent}%` }}
          />
        </button>

        {horizon.isDiscreteColumns ? (
          <div
            className="grid grid-cols-7 w-full h-3 px-1.5 text-[9px] font-mono text-zinc-400 dark:text-zinc-500 tabular-nums select-none"
            aria-hidden="true"
          >
            {horizon.markers.map((marker, idx) => (
              <span
                key={marker}
                className={cn(
                  "text-center",
                  idx === currentWeekDayIndex &&
                    "text-rose-600 dark:text-rose-400 font-semibold"
                )}
              >
                {marker}
              </span>
            ))}
          </div>
        ) : (
          <div
            className="flex items-center justify-between w-full h-3 px-1.5 text-[9px] font-mono text-zinc-400 dark:text-zinc-500 tabular-nums select-none"
            aria-hidden="true"
          >
            {horizon.markers.map((marker) => (
              <span key={marker}>{marker}</span>
            ))}
          </div>
        )}
      </div>
    );
  }
);
