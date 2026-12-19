"use client";

import React, { useCallback, useEffect } from "react";
import {
  AnimatePresence,
  motion,
  useDragControls,
  useReducedMotion,
} from "framer-motion";
import { RotateCcw, SlidersHorizontal, X } from "lucide-react";
import {
  OPEN_SCREENSAVER_EVENT,
  useWidgetSettings,
} from "@/hooks/use-widget-settings";
import { SettingsSheetRows } from "./settings-sheet-rows";

interface HeaderSettingsDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

const SHEET_SPRING = {
  type: "spring" as const,
  damping: 30,
  stiffness: 340,
  mass: 0.85,
};

const DRAG_DISMISS_OFFSET = 90;
const DRAG_DISMISS_VELOCITY = 320;

export function HeaderSettingsDialog({
  isOpen,
  onClose,
}: HeaderSettingsDialogProps) {
  const { settings, updateSettings, resetSettings } = useWidgetSettings();
  const dragControls = useDragControls();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    document.body.classList.add("overflow-hidden");
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.classList.remove("overflow-hidden");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleLaunchScreensaver = useCallback(() => {
    onClose();
    window.dispatchEvent(new CustomEvent(OPEN_SCREENSAVER_EVENT));
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="header-settings-sheet-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, pointerEvents: "none" }}
          transition={{ duration: shouldReduceMotion ? 0.1 : 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[150] bg-black/60 dark:bg-black/80 backdrop-blur-md"
          aria-hidden="true"
        />
      )}

      {isOpen && (
        <motion.div
          key="header-settings-bottom-sheet"
          role="dialog"
          aria-modal="true"
          aria-label="Widget and Display Settings"
          drag="y"
          dragControls={dragControls}
          dragListener={false}
          dragConstraints={{ top: 0 }}
          dragElastic={{ top: 0.06, bottom: 0.65 }}
          onDragEnd={(_e, info) => {
            if (
              info.offset.y > DRAG_DISMISS_OFFSET ||
              info.velocity.y > DRAG_DISMISS_VELOCITY
            ) {
              onClose();
            }
          }}
          initial={shouldReduceMotion ? { opacity: 0 } : { y: "100%" }}
          animate={shouldReduceMotion ? { opacity: 1 } : { y: 0 }}
          exit={
            shouldReduceMotion
              ? { opacity: 0, pointerEvents: "none" }
              : { y: "100%", pointerEvents: "none" }
          }
          transition={shouldReduceMotion ? { duration: 0.12 } : SHEET_SPRING}
          className="fixed bottom-0 left-0 right-0 z-[151] mx-auto w-full max-w-lg max-h-[85dvh] rounded-t-[28px] sm:rounded-t-[32px] bg-white/95 dark:bg-zinc-950/95 backdrop-blur-2xl border-t border-x border-zinc-200/80 dark:border-zinc-800/80 shadow-[0_-20px_60px_rgba(0,0,0,0.35)] dark:shadow-[0_-20px_60px_rgba(0,0,0,0.75)] flex flex-col overflow-hidden will-change-transform"
        >
          {/* Grab handle indicator zone */}
          <div
            onPointerDown={(e) => dragControls.start(e)}
            className="w-full flex flex-col items-center pt-3 pb-1.5 cursor-grab active:cursor-grabbing touch-none select-none shrink-0"
          >
            <div className="w-12 h-1.5 rounded-full bg-zinc-300 dark:bg-zinc-700/80 hover:bg-zinc-400 dark:hover:bg-zinc-600 transition-colors" />
          </div>

          {/* Sheet Header (draggable on non-interactive area) */}
          <div
            onPointerDown={(e) => {
              const target = e.target as HTMLElement;
              if (!target.closest("button, a, input, select, textarea")) {
                dragControls.start(e);
              }
            }}
            className="flex items-center justify-between px-5 pb-3.5 pt-1 border-b border-zinc-200/80 dark:border-zinc-800/80 cursor-grab active:cursor-grabbing touch-none select-none shrink-0"
          >
            <div className="flex items-center gap-2.5">
              <SlidersHorizontal className="size-4 text-[var(--theme-primary)]" />
              <h2 className="text-sm font-bold tracking-tight text-zinc-900 dark:text-white">
                Display &amp; Widget Settings
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close settings"
              className="size-7 rounded-full bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 flex items-center justify-center text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer touch-manipulation"
            >
              <X className="size-3.5" />
            </button>
          </div>

          <SettingsSheetRows
            settings={settings}
            onUpdateSettings={updateSettings}
            onLaunchScreensaver={handleLaunchScreensaver}
          />

          {/* Footer */}
          <div className="flex items-center justify-between px-5 pt-3 pb-[calc(0.875rem+env(safe-area-inset-bottom,0px))] border-t border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/70 dark:bg-zinc-900/40 shrink-0">
            <button
              type="button"
              onClick={resetSettings}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="size-3" />
              <span>Reset defaults</span>
            </button>
            <span className="text-[11px] font-mono text-zinc-400">
              Saved automatically
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
