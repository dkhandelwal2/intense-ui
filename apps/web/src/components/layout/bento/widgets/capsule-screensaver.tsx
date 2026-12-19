"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { WeatherState } from "@/hooks/use-live-weather";
import { getWeatherIcon } from "./weather-helpers";
import { ScreensaverOrbs } from "./screensaver-orbs";
import { ScreensaverHeader } from "./screensaver-header";
import { ScreensaverClock } from "./screensaver-clock";
import { ScreensaverInfoHud } from "./screensaver-info-hud";
import { TimeFormat, formatClockTime } from "./clock-helpers";
import {
  WEEKDAY_FORMATTER,
  FULL_DATE_FORMATTER,
  SCREENSAVER_THEMES,
  ScreensaverThemeId,
  getDayOfYear,
  getDayProgressPercent,
  getWeekNumber,
} from "./screensaver-helpers";

const SCREENSAVER_THEME_STORAGE_KEY = "intense-ui:screensaver-theme";

export interface CapsuleScreensaverProps {
  isOpen: boolean;
  onClose: () => void;
  currentTime: Date;
  timeFormat: TimeFormat;
  weather: WeatherState;
  onFetchWeather: () => void;
}

export function CapsuleScreensaver({
  isOpen,
  onClose,
  currentTime,
  timeFormat,
  weather,
  onFetchWeather,
}: CapsuleScreensaverProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [themeId, setThemeId] = useState<ScreensaverThemeId>("aurora");
  const [isMotionPaused, setIsMotionPaused] = useState(false);

  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const tiltX = useSpring(rawTiltX, { stiffness: 160, damping: 24 });
  const tiltY = useSpring(rawTiltY, { stiffness: 160, damping: 24 });

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(SCREENSAVER_THEME_STORAGE_KEY);
      if (saved && saved in SCREENSAVER_THEMES) {
        setThemeId(saved as ScreensaverThemeId);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleSelectTheme = useCallback((id: ScreensaverThemeId) => {
    setThemeId(id);
    try {
      window.localStorage.setItem(SCREENSAVER_THEME_STORAGE_KEY, id);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const normX = (e.clientX - rect.left) / rect.width;
      const normY = (e.clientY - rect.top) / rect.height;

      el.style.setProperty("--mouse-x", `${(normX * 100).toFixed(2)}%`);
      el.style.setProperty("--mouse-y", `${(normY * 100).toFixed(2)}%`);

      rawTiltX.set((0.5 - normY) * 8);
      rawTiltY.set((normX - 0.5) * 10);
    },
    [rawTiltX, rawTiltY]
  );

  const handlePointerLeave = useCallback(() => {
    rawTiltX.set(0);
    rawTiltY.set(0);
  }, [rawTiltX, rawTiltY]);

  useEffect(() => {
    if (!isOpen) return;

    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    window.dispatchEvent(new CustomEvent("intense-ui:screensaver-open"));

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (typeof document === "undefined") return null;

  const hours = currentTime.getHours();
  const { hoursStr, minutesStr, secondsStr, periodLabel } = formatClockTime(
    currentTime,
    timeFormat
  );

  const weekdayStr = WEEKDAY_FORMATTER.format(currentTime);
  const fullDateStr = FULL_DATE_FORMATTER.format(currentTime);
  const dayOfYear = getDayOfYear(currentTime);
  const weekNum = getWeekNumber(currentTime);
  const dayProgress = getDayProgressPercent(currentTime);
  const activeTheme = SCREENSAVER_THEMES[themeId];

  const isDay = hours >= 6 && hours < 19;
  const WeatherIcon = getWeatherIcon(weather.code, isDay);

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onClick={onClose}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          role="dialog"
          aria-modal="true"
          aria-label="Screensaver clock and weather"
          className="fixed inset-0 z-[9999] flex flex-col justify-between p-4 sm:p-10 md:p-12 bg-white/95 dark:bg-black/95 text-zinc-900 dark:text-white backdrop-blur-3xl select-none cursor-pointer overflow-y-auto overflow-x-hidden"
        >
          <ScreensaverOrbs theme={activeTheme} isMotionPaused={isMotionPaused} />
          <ScreensaverHeader
            onClose={onClose}
            themeId={themeId}
            onSelectTheme={handleSelectTheme}
            isMotionPaused={isMotionPaused}
            onToggleMotion={() => setIsMotionPaused((prev) => !prev)}
          />

          {/* Center Main Stage */}
          <div className="flex flex-col items-center justify-center gap-5 sm:gap-9 py-4 sm:py-0 my-auto text-center z-10 max-w-4xl mx-auto w-full">
            {/* Massive Digital Timer Clock */}
            <ScreensaverClock
              hoursStr={hoursStr}
              minutesStr={minutesStr}
              secondsStr={secondsStr}
              seconds={currentTime.getSeconds()}
              periodLabel={periodLabel}
              theme={activeTheme}
              isMotionPaused={isMotionPaused}
              tiltX={tiltX}
              tiltY={tiltY}
            />

            {/* Day Details + Weather Bento HUD */}
            <ScreensaverInfoHud
              currentTime={currentTime}
              weekdayStr={weekdayStr}
              fullDateStr={fullDateStr}
              dayOfYear={dayOfYear}
              weekNum={weekNum}
              dayProgress={dayProgress}
              weather={weather}
              WeatherIcon={WeatherIcon}
              isDay={isDay}
              onFetchWeather={onFetchWeather}
              theme={activeTheme}
              shouldAnimate={!isMotionPaused && !prefersReducedMotion}
            />
          </div>

          {/* Bottom Footer Row */}
          <div className="w-full flex flex-col items-center gap-3 pt-2 sm:pt-0 z-10">
            <span className="sm:hidden text-xs font-mono text-zinc-500 dark:text-zinc-400 tracking-wider">
              Tap anywhere to exit
            </span>
            <span className="hidden sm:inline text-xs font-mono text-zinc-500 dark:text-zinc-400 tracking-wider">
              Click backdrop or press{" "}
              <kbd className="px-1.5 py-0.5 rounded bg-zinc-200/80 dark:bg-white/10 border border-zinc-300/80 dark:border-white/15 text-[10px] text-zinc-800 dark:text-zinc-200">
                ESC
              </kbd>{" "}
              to exit
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
