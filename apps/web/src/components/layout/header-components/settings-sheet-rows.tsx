"use client";

import React from "react";
import { Clock, Monitor, Smartphone, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { WidgetSettings } from "@/hooks/use-widget-settings";
import { SettingRowCard, SettingToggleRow } from "./setting-row";

const TIME_FORMAT_OPTIONS: ReadonlyArray<{
  id: WidgetSettings["timeFormat"];
  label: string;
}> = [
  { id: "12h", label: "AM/PM" },
  { id: "24h", label: "24H" },
];

interface SettingsSheetRowsProps {
  settings: WidgetSettings;
  onUpdateSettings: (patch: Partial<WidgetSettings>) => void;
  onLaunchScreensaver: () => void;
}

/**
 * Scrollable body rows for the display & widget settings bottom sheet.
 */
export const SettingsSheetRows = React.memo(function SettingsSheetRows({
  settings,
  onUpdateSettings,
  onLaunchScreensaver,
}: SettingsSheetRowsProps) {
  return (
    <div className="p-4 sm:p-5 flex flex-col gap-3 overflow-y-auto overscroll-contain flex-1 min-h-0">
      <SettingRowCard
        icon={<Clock className="size-4" />}
        title="Clock Format"
        description="Switch between 12-hour AM/PM and 24-hour time"
      >
        <div
          role="group"
          aria-label="Clock format"
          className="flex items-center p-0.5 rounded-lg bg-zinc-200/80 dark:bg-zinc-800 border border-zinc-300/60 dark:border-zinc-700"
        >
          {TIME_FORMAT_OPTIONS.map((opt) => {
            const active = settings.timeFormat === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => onUpdateSettings({ timeFormat: opt.id })}
                className={cn(
                  "px-2.5 py-1 rounded-md text-xs font-mono font-semibold transition-all cursor-pointer",
                  active
                    ? "bg-white dark:bg-zinc-950 text-zinc-950 dark:text-white shadow-xs"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                )}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </SettingRowCard>

      <SettingToggleRow
        icon={<Monitor className="size-4" />}
        title="Screensaver"
        description="Show fullscreen clock screensaver on click or idle"
        checked={settings.showScreensaver}
        onToggle={() =>
          onUpdateSettings({ showScreensaver: !settings.showScreensaver })
        }
        action={
          settings.showScreensaver ? (
            <button
              type="button"
              onClick={onLaunchScreensaver}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-mono font-medium bg-[var(--theme-primary)]/12 hover:bg-[var(--theme-primary)]/20 text-[var(--theme-primary)] border border-[var(--theme-primary)]/25 transition-colors cursor-pointer"
              title="Open screensaver now"
            >
              <Sparkles className="size-3" />
              <span>Preview</span>
            </button>
          ) : null
        }
      />

      <SettingToggleRow
        icon={<Smartphone className="size-4" />}
        title="Dynamic Island"
        description="Show floating notch capsule in responsive view"
        checked={settings.showDynamicIsland}
        onToggle={() =>
          onUpdateSettings({ showDynamicIsland: !settings.showDynamicIsland })
        }
      />
    </div>
  );
});
