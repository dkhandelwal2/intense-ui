"use client";

import React, { memo, useCallback, useId } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { LAYOUT_OPTIONS, SWITCH_PILL_SPRING } from "./constants";
import { LayoutModeIcon } from "@/assets/svg";
import type { LayoutSwitchProps } from "./types";

const MOBILE_GRID_COLS: Record<number, string> = {
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
  5: "grid-cols-5",
  6: "grid-cols-6",
  7: "grid-cols-7",
  8: "grid-cols-8",
  9: "grid-cols-9",
};

export const LayoutSwitch = memo(function LayoutSwitch({
  value,
  options = LAYOUT_OPTIONS,
  onChange,
  orientation = "vertical",
  reducedMotion = false,
}: LayoutSwitchProps) {
  const isHorizontal = orientation === "horizontal";
  const pillLayoutId = useId();
  const barLayoutId = useId();
  const activeIndex = Math.max(
    0,
    options.findIndex((option) => option.id === value)
  );

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
      let nextIndex = index;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        nextIndex = (index + 1) % options.length;
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        nextIndex = (index - 1 + options.length) % options.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = options.length - 1;
      } else {
        return;
      }

      event.preventDefault();
      const next = options[nextIndex];
      onChange(next.id);
      const group = event.currentTarget.closest('[role="radiogroup"]');
      const target = group?.querySelectorAll<HTMLButtonElement>('[role="radio"]')[
        nextIndex
      ];
      target?.focus();
    },
    [onChange, options]
  );

  return (
    <div
      role="radiogroup"
      aria-label="Layout"
      className={cn(
        "relative flex w-full flex-col gap-1 overflow-hidden rounded-2xl border p-1.5 backdrop-blur-md",
        "border-zinc-200/90 bg-gradient-to-b from-zinc-50/95 via-white/90 to-zinc-100/90 shadow-sm",
        "dark:border-white/10 dark:bg-gradient-to-b dark:from-zinc-900/95 dark:via-zinc-950/95 dark:to-zinc-900/80 dark:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.75)]",
        !isHorizontal && "md:w-[156px] md:shrink-0 md:self-stretch md:p-2"
      )}
    >
      {/* Subtle top-edge specular sheen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent dark:via-white/20"
      />

      {/* Desktop micro header */}
      {!isHorizontal && (
        <div className="hidden items-center justify-between px-2 pb-1 pt-0.5 md:flex">
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-400 dark:text-zinc-500">
            Layout
          </span>
          <span className="font-mono text-[10px] font-medium text-zinc-400 tabular-nums dark:text-zinc-500">
            {String(activeIndex + 1).padStart(2, "0")}/
            {String(options.length).padStart(2, "0")}
          </span>
        </div>
      )}

      {/* Options */}
      <div
        className={cn(
          "grid w-full gap-0.5",
          !isHorizontal &&
            "md:flex md:flex-1 md:flex-col md:justify-between md:gap-0.5",
          MOBILE_GRID_COLS[options.length] ?? "grid-cols-9"
        )}
      >
        {options.map((option, index) => {
          const isActive = option.id === value;
          return (
            <motion.button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isActive}
              aria-label={option.label}
              tabIndex={isActive ? 0 : -1}
              onClick={() => onChange(option.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              whileHover={
                reducedMotion || isHorizontal
                  ? undefined
                  : { x: isActive ? 0 : 2 }
              }
              whileTap={reducedMotion ? undefined : { scale: 0.96 }}
              transition={{ type: "spring", stiffness: 500, damping: 32 }}
              className={cn(
                "group relative flex items-center justify-center rounded-xl px-1 py-1.5 text-xs font-medium outline-none transition-colors",
                !isHorizontal && "md:w-full md:justify-between md:px-2 md:py-1",
                "focus-visible:ring-2 focus-visible:ring-zinc-900/30 dark:focus-visible:ring-white/30",
                isActive
                  ? "text-zinc-950 dark:text-white"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              )}
            >
              {/* Sliding glass active pill */}
              {isActive && (
                <motion.span
                  layoutId={pillLayoutId}
                  transition={
                    reducedMotion ? { duration: 0 } : SWITCH_PILL_SPRING
                  }
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-0 rounded-xl",
                    "bg-white shadow-[0_2px_10px_-2px_rgba(0,0,0,0.12)] ring-1 ring-black/5",
                    "dark:bg-zinc-800/95 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_6px_16px_-6px_rgba(0,0,0,0.75)] dark:ring-white/15"
                  )}
                />
              )}

              {/* Sliding vertical accent bar (desktop vertical mode) */}
              {isActive && !isHorizontal && (
                <motion.span
                  layoutId={barLayoutId}
                  transition={
                    reducedMotion ? { duration: 0 } : SWITCH_PILL_SPRING
                  }
                  aria-hidden="true"
                  className="absolute left-0 top-1/2 hidden h-5 w-[3px] -translate-y-1/2 rounded-full bg-zinc-900 shadow-[0_0_10px_rgba(24,24,27,0.35)] md:block dark:bg-white dark:shadow-[0_0_12px_rgba(255,255,255,0.65)]"
                />
              )}

              <span className="relative z-10 flex items-center gap-2.5 min-w-0">
                <span
                  className={cn(
                    "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg transition-all duration-200",
                    isActive
                      ? "bg-zinc-950 text-white shadow-sm dark:bg-white dark:text-zinc-950"
                      : "bg-zinc-200/60 text-zinc-500 group-hover:scale-105 group-hover:bg-zinc-200 group-hover:text-zinc-900 dark:bg-white/[0.05] dark:text-zinc-400 dark:group-hover:bg-white/[0.12] dark:group-hover:text-white"
                  )}
                >
                  <LayoutModeIcon layout={option.id} className="h-3.5 w-3.5" />
                </span>
                {!isHorizontal && (
                  <span className="hidden truncate text-[12px] font-medium tracking-tight md:inline">
                    {option.label}
                  </span>
                )}
              </span>

              {/* Right micro indicator dot / index (desktop vertical mode) */}
              {!isHorizontal && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "relative z-10 hidden items-center md:flex",
                    isActive
                      ? "text-zinc-900 dark:text-white"
                      : "text-zinc-400/0 transition-all duration-200 group-hover:text-zinc-400 dark:group-hover:text-zinc-500"
                  )}
                >
                  {isActive ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-current shadow-[0_0_6px_currentColor]" />
                  ) : (
                    <span className="font-mono text-[9px] tabular-nums">
                      {index + 1}
                    </span>
                  )}
                </span>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
});
