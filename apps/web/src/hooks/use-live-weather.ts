"use client";

import { useState, useEffect, useCallback } from "react";
import { EXTERNAL_LINKS } from "@/config/links";

export type WeatherStatus = "idle" | "requesting" | "success" | "denied" | "error";

export interface WeatherState {
  temp: number | null;
  high: number | null;
  low: number | null;
  condition: string | null;
  city: string | null;
  code: number | null;
  status: WeatherStatus;
}

const DEFAULT_WEATHER_STATE: WeatherState = {
  temp: null,
  high: null,
  low: null,
  condition: null,
  city: null,
  code: null,
  status: "idle",
};

const cityLookupCache = new Map<string, Promise<string>>();

async function resolveCityName(latitude: number, longitude: number): Promise<string> {
  const key = `${latitude.toFixed(2)},${longitude.toFixed(2)}`;
  const cached = cityLookupCache.get(key);
  if (cached) return cached;

  const lookup = fetch(
    `/api/reverse-geocode?latitude=${encodeURIComponent(String(latitude))}&longitude=${encodeURIComponent(String(longitude))}`
  )
    .then(async (res) => {
      if (!res.ok) return "";
      const data = (await res.json()) as { city?: string | null };
      return data.city || "";
    })
    .catch(() => "");

  cityLookupCache.set(key, lookup);
  return lookup;
}

export function getWeatherDescription(code: number | null): string {
  if (code === null) return "Mild";
  if (code === 0) return "Clear";
  if (code >= 1 && code <= 3) return "Partly Cloudy";
  if (code === 45 || code === 48) return "Foggy";
  if (code >= 51 && code <= 65) return "Rain";
  if (code >= 71 && code <= 77) return "Snow";
  if (code >= 95) return "Thunderstorm";
  return "Cloudy";
}

export function useLiveWeather() {
  const [weather, setWeather] = useState<WeatherState>(DEFAULT_WEATHER_STATE);

  const fetchLiveWeather = useCallback(() => {
    if (typeof window === "undefined" || !navigator.geolocation) return;

    setWeather((prev: WeatherState) => ({ ...prev, status: "requesting" }));

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        try {
          const forecastUrl = `${EXTERNAL_LINKS.WEATHER.FORECAST_API}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,is_day,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=1`;
          const res = await fetch(forecastUrl);
          const data = await res.json();

          let resolvedCity = await resolveCityName(latitude, longitude);

          if (!resolvedCity) {
            const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
            resolvedCity = tz.split("/")[1]?.replace(/_/g, " ") || "Local";
          }

          const current = data.current;
          const temp = Math.round(current.temperature_2m);
          const code = current.weather_code;
          const rawHigh = data.daily?.temperature_2m_max?.[0];
          const rawLow = data.daily?.temperature_2m_min?.[0];

          setWeather({
            temp,
            high: typeof rawHigh === "number" ? Math.round(rawHigh) : null,
            low: typeof rawLow === "number" ? Math.round(rawLow) : null,
            code,
            condition: getWeatherDescription(code),
            city: resolvedCity,
            status: "success",
          });
        } catch {
          setWeather((prev: WeatherState) => ({ ...prev, status: "error" }));
        }
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          setWeather((prev: WeatherState) => ({ ...prev, status: "denied" }));
        } else {
          setWeather((prev: WeatherState) => ({ ...prev, status: "error" }));
        }
      },
      { timeout: 8000, maximumAge: 600000 }
    );
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !navigator.geolocation) return;

    if (navigator.permissions && navigator.permissions.query) {
      navigator.permissions
        .query({ name: "geolocation" })
        .then((permissionStatus) => {
          if (permissionStatus.state === "granted") {
            fetchLiveWeather();
          }
          permissionStatus.onchange = () => {
            if (permissionStatus.state === "granted") {
              fetchLiveWeather();
            } else if (permissionStatus.state === "denied") {
              setWeather((prev: WeatherState) => ({ ...prev, status: "denied" }));
            }
          };
        })
        .catch(() => {});
    }
  }, [fetchLiveWeather]);

  return { weather, fetchLiveWeather };
}
