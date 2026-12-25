"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";
import { DAY_LABELS, formatContributionDate, formatContributionDateShort } from "./constants";
import type { GithubActivity2DMatrixProps, MatrixTooltipState } from "./types";

const TOOLTIP_MARGIN = 12;
const TOOLTIP_HALF_ESTIMATE = 110;
const WAVE_DURATION_MS = 420;
const SPRING_SMOOTH =
  "linear(0, 0.0314, 0.1053, 0.1995, 0.3001, 0.3984, 0.4899, 0.5721, 0.6442, 0.7064, 0.7592, 0.8035, 0.8405, 0.871, 0.8961, 0.9165, 0.9332, 0.9466, 0.9575, 0.9662, 0.9732, 0.9787, 0.9832, 0.9867, 0.9895, 0.9918, 0.9935, 0.9949, 0.996, 0.9969, 0.9975, 0.9981, 1)";
const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";

export function GithubActivity2DMatrix({
  weeks,
  monthMap,
  sizeConfig,
  themeClasses,
  themeStyle,
  isJustifyBetween,
  showMonthLabels,
  showDayLabels,
  isLoading,
  safeWeeksCount,
  matrixContainerRef,
  onDayClick,
}: GithubActivity2DMatrixProps) {
  const [tooltip, setTooltip] = useState<MatrixTooltipState | null>(null);
  const [revealState, setRevealState] = useState<"hidden" | "revealing" | "ready">("hidden");
  const prevFirstDateRef = useRef<string | null>(null);
  const [isBackSweep, setIsBackSweep] = useState(false);

  const firstDate = weeks[0]?.[0]?.date ?? null;
  useEffect(() => {
    if (!firstDate) return;
    if (prevFirstDateRef.current && firstDate !== prevFirstDateRef.current) {
      setIsBackSweep(firstDate < prevFirstDateRef.current);
      setRevealState("hidden");
    }
    prevFirstDateRef.current = firstDate;
  }, [firstDate]);

  useEffect(() => {
    if (isLoading || weeks.length === 0) return;
    if (revealState !== "hidden") return;

    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setRevealState("revealing");
      });
    });
    let raf2 = 0;
    const timerId = window.setTimeout(() => {
      setRevealState("ready");
    }, 850);

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      window.clearTimeout(timerId);
    };
  }, [isLoading, weeks.length, revealState, firstDate]);

  const showTooltip = useCallback(
    (e: React.MouseEvent<HTMLButtonElement> | React.FocusEvent<HTMLButtonElement>, count: number, date: string) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const dateLabel = formatContributionDateShort(date);
      const text = `${count === 0 ? "No" : count} contribution${count === 1 ? "" : "s"} on ${dateLabel}`;
      const rawX = rect.left + rect.width / 2;
      const vw = typeof window !== "undefined" ? window.innerWidth : 1024;
      const clampedX = Math.max(
        TOOLTIP_MARGIN + TOOLTIP_HALF_ESTIMATE,
        Math.min(vw - TOOLTIP_MARGIN - TOOLTIP_HALF_ESTIMATE, rawX)
      );
      const placement: "top" | "bottom" = rect.top < 68 ? "bottom" : "top";
      const y = placement === "top" ? rect.top - 8 : rect.bottom + 8;
      setTooltip({ text, count, dateLabel, x: clampedX, y, placement });
    },
    []
  );

  const hideTooltip = useCallback(() => setTooltip(null), []);

  useEffect(() => {
    if (!tooltip) return;
    window.addEventListener("scroll", hideTooltip, true);
    return () => window.removeEventListener("scroll", hideTooltip, true);
  }, [tooltip, hideTooltip]);

  const maxDiag = Math.max(1, weeks.length - 1 + 6);

  return (
    <div ref={matrixContainerRef} style={themeStyle} className="w-full overflow-x-auto scrollbar-none touch-pan-x py-1 my-auto">
      <div className="flex flex-col w-full min-w-max">
        {showMonthLabels && (
          <div className="flex text-[10px] font-medium text-zinc-600 dark:text-zinc-400 mb-1 select-none w-full min-w-max">
            {showDayLabels && <div className="sticky left-0 z-20 bg-white dark:bg-zinc-900 w-8 shrink-0 pr-2" />}
            <div className={cn("flex pl-2 pr-2 h-4 gap-[2px] sm:gap-[2.5px]", isJustifyBetween ? "flex-1 justify-between" : "")}>
              {isLoading ? (
                <div className="h-2.5 w-32 rounded bg-zinc-200/60 dark:bg-zinc-800/60 animate-pulse" />
              ) : (
                weeks.map((_, wIdx) => {
                  const label = monthMap.get(wIdx);
                  return (
                    <div key={wIdx} className={cn("relative shrink-0", sizeConfig.box)}>
                      {label && <span className="absolute left-0 top-0 whitespace-nowrap leading-none">{label}</span>}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        <div className="flex items-start w-full min-w-max">
          {showDayLabels && (
            <div className="sticky left-0 z-20 bg-white dark:bg-zinc-900 flex flex-col gap-[2px] sm:gap-[2.5px] w-8 text-[9px] font-medium text-zinc-400 dark:text-zinc-500 select-none pr-2 shrink-0 border-r border-zinc-100 dark:border-zinc-800/80 shadow-[1px_0_3px_-1px_rgba(0,0,0,0.05)] dark:shadow-[1px_0_3px_-1px_rgba(0,0,0,0.3)]">
              {DAY_LABELS.map((day, idx) => (
                <span key={idx} className={cn("w-full flex items-center justify-end leading-none", sizeConfig.label)}>
                  {day}
                </span>
              ))}
            </div>
          )}

          <div
            data-state={revealState}
            data-back={isBackSweep ? "true" : undefined}
            className={cn("flex pl-2 pr-2 gap-[2px] sm:gap-[2.5px]", isJustifyBetween ? "flex-1 justify-between" : "")}
          >
            {isLoading
              ? Array.from({ length: safeWeeksCount }).map((_, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-[2px] sm:gap-[2.5px] shrink-0">
                  {Array.from({ length: 7 }).map((_, dIdx) => (
                    <div key={dIdx} className={cn("aspect-square bg-zinc-200/70 dark:bg-zinc-800/70 animate-pulse", sizeConfig.box, sizeConfig.rounded)} style={{ animationDelay: `${(wIdx * 25) % 600}ms` }} />
                  ))}
                </div>
              ))
              : weeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-[1.5px] sm:gap-[2px] shrink-0">
                  {week.map((day, dIdx) => {
                    if (day.isFuture) {
                      return <div key={`${day.date}-${dIdx}`} className={cn("aspect-square opacity-0 pointer-events-none select-none", sizeConfig.box)} aria-hidden="true" />;
                    }
                    const waveMs = Math.round(((wIdx + dIdx) / maxDiag) * WAVE_DURATION_MS);
                    const delayMs = isBackSweep ? WAVE_DURATION_MS - waveMs : waveMs;
                    const label = `${day.count === 0 ? "No" : day.count} contribution${day.count === 1 ? "" : "s"} on ${formatContributionDate(day.date)}`;
                    const transition =
                      revealState === "revealing"
                        ? `opacity 200ms ${EASE_OUT} ${delayMs}ms, transform 380ms ${SPRING_SMOOTH} ${delayMs}ms, background-color 320ms ${EASE_OUT} ${delayMs}ms`
                        : revealState === "ready"
                          ? `background-color 320ms ${EASE_OUT} ${delayMs}ms, transform 380ms ${SPRING_SMOOTH} ${delayMs}ms, opacity 150ms ${EASE_OUT}`
                          : "none";

                    return (
                      <button
                        key={`${day.date}-${dIdx}`}
                        type="button"
                        onClick={() => onDayClick?.(day)}
                        onMouseEnter={(e) => showTooltip(e, day.count, day.date)}
                        onMouseLeave={hideTooltip}
                        onFocus={(e) => showTooltip(e, day.count, day.date)}
                        onBlur={hideTooltip}
                        aria-label={label}
                        style={{
                          opacity: revealState === "hidden" ? 0 : 1,
                          transform: revealState === "hidden" ? "scale(0.5)" : "scale(1)",
                          transition,
                        }}
                        className={cn(
                          "aspect-square border cursor-pointer outline-[1.5px] outline-offset-[1px] outline-transparent hover:outline-[#85858d] dark:hover:outline-[#7a7a7e] focus-visible:relative focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:scale-100",
                          sizeConfig.box,
                          sizeConfig.rounded,
                          themeClasses[day.level]
                        )}
                      />
                    );
                  })}
                </div>
              ))}
          </div>
        </div>
      </div>

      {tooltip && typeof document !== "undefined" &&
        createPortal(
          <div
            role="tooltip"
            style={{
              position: "fixed",
              left: tooltip.x,
              top: tooltip.y,
              transform: tooltip.placement === "top" ? "translate(-50%, -100%)" : "translate(-50%, 0)",
              transition: `left 180ms ${EASE_OUT}, top 180ms ${EASE_OUT}`,
            }}
            className="pointer-events-none z-[100] flex flex-col items-center gap-0.5 whitespace-nowrap rounded-lg border border-zinc-200/80 dark:border-zinc-700/80 bg-zinc-900/95 dark:bg-zinc-950/95 px-2.5 py-1.5 text-[11px] font-medium text-white shadow-xl backdrop-blur-md"
          >
            <span className="font-semibold leading-tight text-white">
              {tooltip.count === 0 ? "No" : tooltip.count} contribution{tooltip.count === 1 ? "" : "s"}
            </span>
            <span className="text-[10px] leading-tight text-zinc-400">
              {tooltip.dateLabel}
            </span>
          </div>,
          document.body
        )}
    </div>
  );
}
