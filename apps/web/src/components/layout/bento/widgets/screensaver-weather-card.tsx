"use client";

import React from "react";
import { Navigation, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { WeatherState } from "@/hooks/use-live-weather";
import { getWeatherCardSurface } from "./screensaver-helpers";
import { ScreensaverWeatherArtwork } from "./screensaver-weather-artwork";

interface ScreensaverWeatherCardProps {
  weather: WeatherState;
  WeatherIcon?: React.ComponentType<{ className?: string }>;
  isDay: boolean;
  onFetchWeather: () => void;
}

function getTempRangePercent(
  temp: number | null,
  low: number | null,
  high: number | null
): number {
  if (temp === null || low === null || high === null || high <= low) {
    return 65;
  }
  return Math.min(100, Math.max(0, Math.round(((temp - low) / (high - low)) * 100)));
}

export function ScreensaverWeatherCard({
  weather,
  isDay,
  onFetchWeather,
}: ScreensaverWeatherCardProps) {
  const weatherSurface = getWeatherCardSurface(weather.code, isDay);
  const rangePercent = getTempRangePercent(weather.temp, weather.low, weather.high);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onFetchWeather();
      }}
      title={
        weather.status !== "success"
          ? "Click to fetch live weather"
          : "Click to refresh live weather"
      }
      className={cn(
        "relative group w-full rounded-[22px] p-[1.5px] text-left transition-all cursor-pointer active:scale-[0.99] overflow-hidden text-white",
        weatherSurface.shell
      )}
    >
      <div
        className={cn(
          "relative h-full w-full rounded-[20.5px] px-4 py-3.5 md:px-5 md:py-4 overflow-hidden flex flex-col justify-between gap-2.5 md:gap-3",
          weatherSurface.inner
        )}
      >
        {/* Top specular highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
        />
        {/* Subtle atmospheric glow behind artwork */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute -top-8 -right-8 size-36 rounded-full blur-2xl opacity-65 transition-opacity group-hover:opacity-90",
            weatherSurface.glow
          )}
        />

        {weather.temp === null ? (
          <div className="relative flex-1 w-full flex flex-col items-center justify-center gap-2 text-center py-2 md:py-4">
            <div className="size-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center">
              {weather.status === "requesting" ? (
                <RefreshCw className="size-4 text-white animate-spin" />
              ) : (
                <Navigation className="size-4 fill-white text-white" />
              )}
            </div>
            <span className="text-sm font-semibold tracking-tight text-white">
              {weather.status === "requesting" ? "Locating..." : "Tap to locate"}
            </span>
          </div>
        ) : (
          <>
            {/* Header Row: City + Condition Pill + Refresh */}
            <div className="relative flex items-center justify-between gap-2 w-full">
              <div className="flex items-center gap-2 min-w-0">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="text-sm sm:text-base font-bold tracking-tight text-white truncate">
                    {weather.city || "Local Weather"}
                  </span>
                  <Navigation className="size-3.5 fill-white text-white shrink-0" />
                </div>
                <span className="md:hidden px-2 py-0.5 rounded-full bg-white/10 border border-white/10 text-[10px] font-semibold text-white/90 shrink-0">
                  {weather.condition || "Mild"}
                </span>
              </div>

              <span className="size-6 rounded-full bg-white/10 border border-white/10 group-hover:bg-white/20 flex items-center justify-center text-white/75 group-hover:text-white transition-colors shrink-0">
                <RefreshCw
                  className={cn(
                    "size-3 transition-transform duration-500 group-hover:rotate-90",
                    weather.status === "requesting" && "animate-spin text-white"
                  )}
                />
              </span>
            </div>

            {/* Hero Row: Temperature + Luminous Weather Artwork */}
            <div className="relative flex items-center justify-between gap-3 w-full">
              <span className="text-[42px] md:text-[44px] font-light text-white tracking-tight tabular-nums leading-none">
                {weather.temp}°
              </span>
              <ScreensaverWeatherArtwork
                code={weather.code}
                isDay={isDay}
                className="size-13 md:size-12 shrink-0 drop-shadow-[0_6px_16px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Footer Row: Condition (desktop) + Apple-style L/H Range Bar */}
            <div className="relative flex flex-col gap-1.5 w-full mt-auto">
              <span className="hidden md:block text-xs font-semibold text-white/90 leading-tight truncate">
                {weather.condition || "Mild"}
              </span>

              {weather.high !== null && weather.low !== null ? (
                <div className="flex items-center gap-2 w-full">
                  <span className="text-[11px] font-medium text-white/65 tabular-nums shrink-0">
                    L:{weather.low}°
                  </span>
                  <div className="relative flex-1 h-1.5 rounded-full bg-white/10 overflow-visible">
                    <div
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-400 via-amber-300 to-orange-500 opacity-85"
                    />
                    <span
                      className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 size-2.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)] ring-1 ring-black/25 transition-all duration-500"
                      style={{ left: `${rangePercent}%` }}
                    />
                  </div>
                  <span className="text-[11px] font-medium text-white/85 tabular-nums shrink-0">
                    H:{weather.high}°
                  </span>
                </div>
              ) : (
                <span className="text-xs font-medium text-white/70">
                  {weather.status === "requesting"
                    ? "Updating..."
                    : isDay
                      ? "Daytime"
                      : "Night"}
                </span>
              )}
            </div>
          </>
        )}
      </div>
    </button>
  );
}
