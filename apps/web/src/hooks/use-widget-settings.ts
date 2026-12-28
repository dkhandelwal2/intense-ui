"use client";

import { useCallback, useEffect, useState } from "react";
import {
  TimeFormat,
  TIME_FORMAT_CHANGE_EVENT,
  getStoredTimeFormat,
  saveTimeFormat,
} from "@/components/layout/bento/widgets/clock-helpers";

export interface WidgetSettings {
  timeFormat: TimeFormat;
  showScreensaver: boolean;
  showDynamicIsland: boolean;
}

const WIDGET_SETTINGS_STORAGE_KEY = "intense-ui:widget-settings";
const WIDGET_SETTINGS_CHANGE_EVENT = "intense-ui:widget-settings-change";
export const OPEN_SCREENSAVER_EVENT = "intense-ui:open-screensaver";

export const DEFAULT_WIDGET_SETTINGS: WidgetSettings = {
  timeFormat: "12h",
  showScreensaver: true,
  showDynamicIsland: true,
};

let cachedSettings: WidgetSettings | null = null;

function readStoredSettings(): WidgetSettings {
  if (typeof window === "undefined") return DEFAULT_WIDGET_SETTINGS;
  const timeFormat = getStoredTimeFormat();
  try {
    const raw = window.localStorage.getItem(WIDGET_SETTINGS_STORAGE_KEY);
    if (!raw) {
      return cachedSettings ?? { ...DEFAULT_WIDGET_SETTINGS, timeFormat };
    }
    const parsed = JSON.parse(raw) as Partial<WidgetSettings>;
    return {
      timeFormat,
      showScreensaver:
        typeof parsed.showScreensaver === "boolean"
          ? parsed.showScreensaver
          : DEFAULT_WIDGET_SETTINGS.showScreensaver,
      showDynamicIsland:
        typeof parsed.showDynamicIsland === "boolean"
          ? parsed.showDynamicIsland
          : DEFAULT_WIDGET_SETTINGS.showDynamicIsland,
    };
  } catch {
    return cachedSettings ?? { ...DEFAULT_WIDGET_SETTINGS, timeFormat };
  }
}

function persistSettings(next: WidgetSettings, persistTimeFormat: boolean): void {
  cachedSettings = next;
  if (typeof window === "undefined") return;
  if (persistTimeFormat) {
    saveTimeFormat(next.timeFormat);
  }
  try {
    window.localStorage.setItem(
      WIDGET_SETTINGS_STORAGE_KEY,
      JSON.stringify({
        showScreensaver: next.showScreensaver,
        showDynamicIsland: next.showDynamicIsland,
      })
    );
  } catch {
    // Ignore storage errors in restricted environments
  }
  window.dispatchEvent(
    new CustomEvent<WidgetSettings>(WIDGET_SETTINGS_CHANGE_EVENT, {
      detail: next,
    })
  );
}

export function useWidgetSettings() {
  const [settings, setSettings] = useState<WidgetSettings>(
    DEFAULT_WIDGET_SETTINGS
  );

  useEffect(() => {
    const initial = readStoredSettings();
    cachedSettings = initial;
    setSettings(initial);

    const handleSettingsSync = (e: Event) => {
      const detail = (e as CustomEvent<WidgetSettings>).detail;
      if (detail) {
        cachedSettings = detail;
        setSettings(detail);
      }
    };

    const handleTimeFormatSync = (e: Event) => {
      const nextFormat = (e as CustomEvent<TimeFormat>).detail;
      if (nextFormat === "12h" || nextFormat === "24h") {
        setSettings((prev) => {
          if (prev.timeFormat === nextFormat) return prev;
          const next = { ...prev, timeFormat: nextFormat };
          cachedSettings = next;
          return next;
        });
      }
    };

    window.addEventListener(WIDGET_SETTINGS_CHANGE_EVENT, handleSettingsSync);
    window.addEventListener(TIME_FORMAT_CHANGE_EVENT, handleTimeFormatSync);

    return () => {
      window.removeEventListener(
        WIDGET_SETTINGS_CHANGE_EVENT,
        handleSettingsSync
      );
      window.removeEventListener(TIME_FORMAT_CHANGE_EVENT, handleTimeFormatSync);
    };
  }, []);

  const updateSettings = useCallback((patch: Partial<WidgetSettings>) => {
    const prev = cachedSettings ?? readStoredSettings();
    const next: WidgetSettings = { ...prev, ...patch };
    const shouldSaveTimeFormat =
      patch.timeFormat !== undefined && patch.timeFormat !== prev.timeFormat;
    persistSettings(next, shouldSaveTimeFormat);
  }, []);

  const resetSettings = useCallback(() => {
    persistSettings(DEFAULT_WIDGET_SETTINGS, true);
  }, []);

  return {
    settings,
    updateSettings,
    resetSettings,
  };
}
