"use client";

import React, { useCallback } from "react";
import { RotateCcw, SlidersHorizontal, X } from "lucide-react";
import {
  OPEN_SCREENSAVER_EVENT,
  useWidgetSettings,
} from "@/hooks/use-widget-settings";
import { BottomSheet } from "../layout-components/bottom-sheet";
import { SettingsSheetRows } from "./settings-sheet-rows";
import type { HeaderSettingsDialogProps } from "./types";

export function HeaderSettingsDialog({
  isOpen,
  onClose,
}: HeaderSettingsDialogProps) {
  const { settings, updateSettings, resetSettings } = useWidgetSettings();

  const handleLaunchScreensaver = useCallback(() => {
    onClose();
    window.dispatchEvent(new CustomEvent(OPEN_SCREENSAVER_EVENT));
  }, [onClose]);

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      ariaLabel="Widget and Display Settings"
      header={
        <>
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
        </>
      }
      footer={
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
      }
    >
      <SettingsSheetRows
        settings={settings}
        onUpdateSettings={updateSettings}
        onLaunchScreensaver={handleLaunchScreensaver}
      />
    </BottomSheet>
  );
}
