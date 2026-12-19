"use client";

import React from "react";
import { WeatherState } from "@/hooks/use-live-weather";
import { ScreensaverThemeConfig } from "./screensaver-helpers";
import { ScreensaverCalendarCard } from "./screensaver-calendar-card";
import { ScreensaverWeatherCard } from "./screensaver-weather-card";

interface ScreensaverInfoHudProps {
  currentTime: Date;
  weekdayStr: string;
  fullDateStr: string;
  dayOfYear: number;
  weekNum: number;
  dayProgress: number;
  weather: WeatherState;
  WeatherIcon?: React.ComponentType<{ className?: string }>;
  isDay: boolean;
  onFetchWeather: () => void;
  theme: ScreensaverThemeConfig;
  shouldAnimate: boolean;
}

export const ScreensaverInfoHud = React.memo(function ScreensaverInfoHud({
  currentTime,
  weekdayStr,
  fullDateStr,
  dayOfYear,
  weekNum,
  dayProgress,
  weather,
  isDay,
  onFetchWeather,
  theme,
  shouldAnimate,
}: ScreensaverInfoHudProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[1.75fr_0.95fr] gap-3 sm:gap-4 w-full max-w-xl mx-auto items-stretch">
      <ScreensaverCalendarCard
        currentTime={currentTime}
        weekdayStr={weekdayStr}
        fullDateStr={fullDateStr}
        dayOfYear={dayOfYear}
        weekNum={weekNum}
        dayProgress={dayProgress}
        isDay={isDay}
        theme={theme}
        shouldAnimate={shouldAnimate}
      />

      <ScreensaverWeatherCard
        weather={weather}
        isDay={isDay}
        onFetchWeather={onFetchWeather}
      />
    </div>
  );
});
