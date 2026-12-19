"use client";

import React from "react";
import { Pause, Play, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { SCREENSAVER_THEMES, ScreensaverThemeId } from "./screensaver-helpers";

interface ScreensaverHeaderProps {
  onClose: () => void;
  themeId: ScreensaverThemeId;
  onSelectTheme: (id: ScreensaverThemeId) => void;
  isMotionPaused: boolean;
  onToggleMotion: () => void;
}

const THEME_LIST = Object.values(SCREENSAVER_THEMES);

export function ScreensaverHeader({
  onClose,
  themeId,
  onSelectTheme,
  isMotionPaused,
  onToggleMotion,
}: ScreensaverHeaderProps) {
  const activeTheme = SCREENSAVER_THEMES[themeId];

  return (
    <div className="w-full flex items-center justify-between gap-3 z-10">
      {/* Minimalist Ambient Swatch Dock */}
      <div
        onClick={(e) => e.stopPropagation()}
        role="group"
        aria-label="Screensaver ambient theme"
        className="inline-flex items-center gap-2.5 px-2.5 py-1.5 rounded-full bg-white/70 dark:bg-white/[0.06] border border-zinc-200/80 dark:border-white/10 backdrop-blur-xl shadow-sm"
      >
        <div className="flex items-center gap-2">
          {THEME_LIST.map((item) => {
            const isActive = item.id === themeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectTheme(item.id);
                }}
                aria-label={`${item.label} theme`}
                aria-pressed={isActive}
                title={item.label}
                className={cn(
                  "size-4 rounded-full bg-gradient-to-br transition-all duration-200 cursor-pointer shrink-0",
                  item.swatchGradient,
                  isActive
                    ? "scale-110 ring-2 ring-zinc-900/75 dark:ring-white/90 ring-offset-2 ring-offset-white dark:ring-offset-zinc-950"
                    : "opacity-55 hover:opacity-100 hover:scale-110"
                )}
              />
            );
          })}
        </div>

        <span
          aria-hidden="true"
          className="h-3 w-px bg-zinc-300 dark:bg-white/15 hidden sm:block"
        />

        <span className="text-[11px] font-medium tracking-wide text-zinc-700 dark:text-zinc-200 pr-0.5 hidden sm:inline select-none">
          {activeTheme.label}
        </span>
      </div>

      {/* Motion Pause/Play + Exit */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleMotion();
          }}
          aria-label={isMotionPaused ? "Resume ambient motion" : "Pause ambient motion"}
          title={isMotionPaused ? "Resume ambient motion" : "Pause ambient motion"}
          className="size-9 rounded-full bg-zinc-200/70 hover:bg-zinc-300/80 dark:bg-white/10 dark:hover:bg-white/20 border border-zinc-300/80 dark:border-white/15 flex items-center justify-center text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white transition-all cursor-pointer shadow-md active:scale-95"
        >
          {isMotionPaused ? (
            <Play className="size-3.5 ml-0.5" strokeWidth={2.5} />
          ) : (
            <Pause className="size-3.5" strokeWidth={2.5} />
          )}
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          aria-label="Exit screensaver"
          title="Exit screensaver (Esc)"
          className="size-9 rounded-full bg-zinc-200/70 hover:bg-zinc-300/80 dark:bg-white/10 dark:hover:bg-white/20 border border-zinc-300/80 dark:border-white/15 flex items-center justify-center text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white transition-all cursor-pointer shadow-md active:scale-95"
        >
          <X className="size-4" strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}
