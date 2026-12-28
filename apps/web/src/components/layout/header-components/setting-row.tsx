"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface SettingRowCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  children: React.ReactNode;
}

/**
 * Shared settings row container with icon badge, title, description, and trailing control.
 */
export const SettingRowCard = React.memo(function SettingRowCard({
  icon,
  title,
  description,
  children,
}: SettingRowCardProps) {
  return (
    <div className="flex items-center justify-between gap-4 p-3.5 rounded-xl bg-zinc-100/80 dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-zinc-800/80">
      <div className="flex items-start gap-3 min-w-0">
        <div className="size-8 rounded-lg bg-[var(--theme-primary)]/12 border border-[var(--theme-primary)]/25 flex items-center justify-center text-[var(--theme-primary)] shrink-0 mt-0.5">
          {icon}
        </div>
        <div className="flex flex-col min-w-0">
          <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            {title}
          </span>
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            {description}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">{children}</div>
    </div>
  );
});

interface SettingToggleRowProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  checked: boolean;
  onToggle: () => void;
  action?: React.ReactNode;
}

/**
 * Settings row with an accessible switch control and optional secondary action.
 */
export const SettingToggleRow = React.memo(function SettingToggleRow({
  icon,
  title,
  description,
  checked,
  onToggle,
  action,
}: SettingToggleRowProps) {
  return (
    <SettingRowCard icon={icon} title={title} description={description}>
      {action}
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={title}
        onClick={onToggle}
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors cursor-pointer touch-manipulation",
          checked
            ? "bg-[var(--theme-primary)] border-[var(--theme-primary)]"
            : "bg-zinc-300 dark:bg-zinc-700 border-zinc-300 dark:border-zinc-600"
        )}
      >
        <span
          className={cn(
            "inline-block size-4.5 rounded-full bg-white shadow-sm transition-transform duration-200",
            checked ? "translate-x-5.5" : "translate-x-0.5"
          )}
        />
      </button>
    </SettingRowCard>
  );
});
