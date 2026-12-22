"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCheck, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import type { TagTrayProps } from "./types";

export function TagTray({
  instanceId,
  availableTags,
  selectedCount,
  flyingTags,
  maxTags,
  isMaxReached,
  shouldReduceMotion,
  springTransition,
  trayClassName,
  trayChipClassName,
  showSelectAllAction,
  canSelectAll,
  showRemoveAll,
  canRemoveAll,
  selectAllLabel,
  removeAllLabel,
  showTrayFooter,
  onSelectTag,
  onSelectAll,
  onRemoveAll,
}: TagTrayProps) {
  return (
    <motion.div
      layout
      transition={{ layout: springTransition }}
      className={cn(
        "mt-2 border",
        "bg-white border-[#E5E7EB] shadow-[0_10px_30px_rgba(0,0,0,0.07)]",
        "dark:bg-zinc-950 dark:border-zinc-800 dark:shadow-[0_12px_32px_rgba(0,0,0,0.45)]",
        trayClassName
      )}
    >
      <div className="flex flex-wrap items-center gap-[inherit]">
        {availableTags.length === 0 ? (
          <span className="text-[12px] text-zinc-400 dark:text-zinc-500 py-1 px-1">
            All tags selected
          </span>
        ) : (
          availableTags.map((tag) => {
            const isFlying = Boolean(flyingTags[tag]);
            return (
              <motion.button
                key={tag}
                type="button"
                layout
                layoutId={`tag-pill-${instanceId}-${tag}`}
                transition={{ layout: springTransition }}
                animate={
                  isFlying && !shouldReduceMotion
                    ? {
                        rotate: [0, -5, 0],
                        scale: [1, 1.04, 1],
                        opacity: isMaxReached ? 0.45 : 1,
                      }
                    : {
                        rotate: 0,
                        scale: 1,
                        opacity: isMaxReached ? 0.45 : 1,
                      }
                }
                whileTap={shouldReduceMotion || isMaxReached ? undefined : { scale: 0.96 }}
                style={{
                  zIndex: isFlying ? 50 : 1,
                  transformOrigin: "center center",
                }}
                disabled={isMaxReached}
                onClick={() => onSelectTag(tag)}
                aria-label={`Add ${tag}`}
                className={cn(
                  "inline-flex items-center font-medium border-[1.5px] transition-colors cursor-pointer",
                  "bg-[#ECEEF3] text-[#2C2E35] border-transparent",
                  "hover:border-[#2C2E35] focus-visible:outline-none focus-visible:border-[#2C2E35]",
                  "dark:bg-zinc-800/90 dark:text-zinc-200 dark:border-transparent",
                  "dark:hover:border-zinc-200 dark:focus-visible:border-zinc-200",
                  isFlying &&
                    "shadow-[0_10px_24px_rgba(0,0,0,0.14)] dark:shadow-[0_10px_24px_rgba(0,0,0,0.55)]",
                  isMaxReached && "cursor-not-allowed hover:border-transparent dark:hover:border-transparent",
                  trayChipClassName
                )}
              >
                {tag}
              </motion.button>
            );
          })
        )}
      </div>

      {showTrayFooter && (
        <div className="mt-3 pt-2.5 border-t border-[#ECEEF3] dark:border-zinc-800/80 flex items-center justify-between gap-2 min-h-[28px]">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400 tabular-nums">
            <span
              aria-hidden="true"
              className={cn(
                "h-1.5 w-1.5 rounded-full transition-colors duration-200",
                selectedCount > 0
                  ? "bg-[var(--theme-primary)]"
                  : "bg-zinc-300 dark:bg-zinc-700"
              )}
            />
            <span>
              {maxTags !== undefined
                ? `${selectedCount} of ${maxTags} selected`
                : `${selectedCount} selected · ${availableTags.length} left`}
            </span>
          </div>

          {(showSelectAllAction || showRemoveAll) && (
            <div className="flex items-center gap-1.5">
              <AnimatePresence mode="popLayout" initial={false}>
                {canSelectAll && (
                  <motion.button
                    key="select-all-btn"
                    type="button"
                    layout
                    initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.9 }}
                    whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    onClick={onSelectAll}
                    className={cn(
                      "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer",
                      "bg-[#F5F6F8] border-[#D8DCE3] text-[#2C2E35] hover:border-[#2C2E35] hover:bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]",
                      "dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-zinc-400 dark:hover:bg-zinc-800"
                    )}
                  >
                    <CheckCheck className="w-3 h-3 opacity-75" strokeWidth={2.2} />
                    <span>{selectAllLabel}</span>
                  </motion.button>
                )}

                {canRemoveAll && (
                  <motion.button
                    key="remove-all-btn"
                    type="button"
                    layout
                    initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.9 }}
                    whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    onClick={onRemoveAll}
                    className={cn(
                      "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer",
                      "bg-white border-[#E2E4E8] text-zinc-600 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200",
                      "dark:bg-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-rose-950/40 dark:hover:text-rose-400 dark:hover:border-rose-900/60"
                    )}
                  >
                    <RotateCcw className="w-3 h-3 opacity-75" strokeWidth={2.2} />
                    <span>{removeAllLabel}</span>
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}
