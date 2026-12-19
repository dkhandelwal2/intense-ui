"use client";

import React, { useState, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";
import { CapsuleScreensaver } from "./capsule-screensaver";
import { CapsuleDefaultView } from "./capsule-default-view";
import { CapsuleIslandView } from "./capsule-island-view";
import { DynamicIslandNotch } from "./dynamic-island-notch";
import { useIdleScreensaver } from "./use-idle-screensaver";
import { TimeFormat } from "./clock-helpers";
import { DEFAULT_IDLE_TIMEOUT_MS } from "@/config/screensaver";
import { useLiveWeather } from "@/hooks/use-live-weather";
import {
  OPEN_SCREENSAVER_EVENT,
  useWidgetSettings,
} from "@/hooks/use-widget-settings";
import { Skeleton } from "@/components/ui/skeleton";

const DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric",
});

export interface WidgetCapsuleProps {
  className?: string;
  variant?: "default" | "island";
  idleTimeoutMs?: number | null;
  enableIdleScreensaver?: boolean;
  defaultTimeFormat?: TimeFormat;
}

export const WidgetCapsule = React.memo(function WidgetCapsule({
  className,
  variant = "default",
  idleTimeoutMs = DEFAULT_IDLE_TIMEOUT_MS,
  enableIdleScreensaver = true,
  defaultTimeFormat = "12h",
}: WidgetCapsuleProps) {
  const [mounted, setMounted] = useState(false);
  const [currentTime, setCurrentTime] = useState<Date>(() => new Date(0));
  const [showGreeting, setShowGreeting] = useState(true);
  const [isScreensaverOpen, setIsScreensaverOpen] = useState(false);
  const { settings, updateSettings } = useWidgetSettings();
  const timeFormat = settings.timeFormat;
  const canOpenScreensaver = settings.showScreensaver;

  const { weather, fetchLiveWeather } = useLiveWeather();

  const openScreensaver = useCallback(() => {
    setIsScreensaverOpen(true);
  }, []);

  const closeScreensaver = useCallback(() => {
    setIsScreensaverOpen(false);
  }, []);

  useIdleScreensaver({
    enabled: enableIdleScreensaver && canOpenScreensaver,
    timeoutMs: idleTimeoutMs,
    onIdle: openScreensaver,
    isScreensaverOpen,
  });

  useEffect(() => {
    if (!canOpenScreensaver && isScreensaverOpen) {
      setIsScreensaverOpen(false);
    }
  }, [canOpenScreensaver, isScreensaverOpen]);

  useEffect(() => {
    setMounted(true);
    setCurrentTime(new Date());
    if (defaultTimeFormat !== "12h" && settings.timeFormat === "12h") {
      updateSettings({ timeFormat: defaultTimeFormat });
    }

    const handleOpenScreensaver = () => {
      if (!canOpenScreensaver) return;
      if (
        variant === "default" ||
        !document.querySelector('[data-widget-capsule="default"]')
      ) {
        setIsScreensaverOpen(true);
      }
    };
    window.addEventListener(OPEN_SCREENSAVER_EVENT, handleOpenScreensaver);

    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    const greetingTimer = setTimeout(() => {
      setShowGreeting(false);
    }, 4000);

    return () => {
      window.removeEventListener(OPEN_SCREENSAVER_EVENT, handleOpenScreensaver);
      clearInterval(timer);
      clearTimeout(greetingTimer);
    };
  }, [canOpenScreensaver, defaultTimeFormat, variant, settings.timeFormat, updateSettings]);

  if (!mounted) {
    if (variant === "island") {
      return (
        <div
          className={cn(
            "w-[130px] h-[32px] rounded-full bg-black/90 dark:bg-zinc-950/90 animate-pulse",
            className
          )}
        />
      );
    }
    return (
      <div
        className={cn(
          "h-[54px] shrink-0 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 pl-3.5 pr-4 shadow-sm flex items-center justify-between overflow-hidden relative select-none",
          className
        )}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <Skeleton className="w-8 h-8 rounded-full" />
          <div className="flex flex-col gap-1.5 min-w-0">
            <Skeleton className="h-3 w-20 rounded-full" />
            <Skeleton className="h-2 w-14 rounded-full" />
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Skeleton className="h-2.5 w-8 rounded-full hidden sm:block" />
          <Skeleton className="w-7 h-7 rounded-full" />
        </div>
      </div>
    );
  }

  const fullDateStr = DATE_FORMATTER.format(currentTime);

  return (
    <>
      {variant === "island" ? (
        <DynamicIslandNotch
          onClick={canOpenScreensaver ? openScreensaver : undefined}
          className={className}
        >
          <CapsuleIslandView
            currentTime={currentTime}
            timeFormat={timeFormat}
            weather={weather}
            onFetchWeather={fetchLiveWeather}
          />
        </DynamicIslandNotch>
      ) : (
        <div
          data-widget-capsule="default"
          role={canOpenScreensaver ? "button" : undefined}
          tabIndex={canOpenScreensaver ? 0 : undefined}
          onClick={canOpenScreensaver ? openScreensaver : undefined}
          onKeyDown={
            canOpenScreensaver
              ? (e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openScreensaver();
                  }
                }
              : undefined
          }
          aria-label={
            canOpenScreensaver ? "Click to open fullscreen screensaver" : undefined
          }
          title={
            canOpenScreensaver ? "Click to open fullscreen screensaver" : undefined
          }
          className={cn(
            "h-[54px] shrink-0 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 pl-3.5 shadow-sm flex items-center justify-between overflow-hidden relative select-none transition-all duration-200",
            canOpenScreensaver &&
              "cursor-pointer hover:border-[var(--theme-primary)]/40 hover:shadow-md active:scale-[0.99]",
            className
          )}
        >
          <CapsuleDefaultView
            showGreeting={showGreeting}
            currentTime={currentTime}
            fullDateStr={fullDateStr}
            timeFormat={timeFormat}
            weather={weather}
            onFetchWeather={fetchLiveWeather}
          />
        </div>
      )}

      {canOpenScreensaver && (
        <CapsuleScreensaver
          isOpen={isScreensaverOpen}
          onClose={closeScreensaver}
          currentTime={currentTime}
          timeFormat={timeFormat}
          weather={weather}
          onFetchWeather={fetchLiveWeather}
        />
      )}
    </>
  );
});
