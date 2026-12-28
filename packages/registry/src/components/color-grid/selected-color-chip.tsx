"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import { getDisplayColor, resolveToHex } from "./constants";

export interface SelectedColorChipProps {
  color: string;
  label?: string;
  layout?: "horizontal" | "vertical";
  className?: string;
}

export function SelectedColorChip({
  color,
  label: labelOverride,
  layout = "horizontal",
  className,
}: SelectedColorChipProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const hex = resolveToHex(color).toUpperCase();
  const displayName = labelOverride || getDisplayColor(color);
  const label = displayName.startsWith("#") ? "Custom" : displayName;

  const handleCopy = () => {
    if (typeof navigator === "undefined" || !navigator.clipboard) return;
    navigator.clipboard.writeText(hex);
    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setCopied(false);
      timerRef.current = null;
    }, 1600);
  };

  if (layout === "vertical") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        className={cn(
          "group flex w-36 cursor-pointer flex-col overflow-hidden rounded-2xl border border-zinc-200/90 bg-white/90 text-left shadow-sm backdrop-blur-md transition-all hover:border-zinc-300 hover:shadow-md dark:border-white/10 dark:bg-zinc-900/80 dark:hover:border-white/20",
          className
        )}
        aria-label={`Copy color ${hex}`}
      >
        <div
          className="h-20 w-full transition-colors duration-300"
          style={{
            backgroundColor: color,
            boxShadow: "inset 0 -16px 24px -16px rgba(0,0,0,0.28)",
          }}
        />
        <div className="flex items-center justify-between gap-2 px-3 py-2.5">
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">
              {label}
            </p>
            <p className="font-mono text-[10px] tracking-wide text-zinc-500 dark:text-zinc-400">
              {hex}
            </p>
          </div>
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-zinc-400 transition-colors group-hover:bg-zinc-100 group-hover:text-zinc-700 dark:group-hover:bg-white/10 dark:group-hover:text-zinc-200">
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-500" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
          </span>
        </div>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        "group inline-flex cursor-pointer items-center gap-3 rounded-2xl border border-zinc-200/90 bg-white/90 py-2 pl-2 pr-3 shadow-sm backdrop-blur-md transition-all hover:border-zinc-300 hover:shadow-md dark:border-white/10 dark:bg-zinc-900/80 dark:hover:border-white/20",
        className
      )}
      aria-label={`Copy color ${hex}`}
    >
      <span
        className="h-8 w-8 shrink-0 rounded-xl border border-black/10 transition-all duration-300 dark:border-white/15"
        style={{
          backgroundColor: color,
          boxShadow: `0 0 18px -4px color-mix(in srgb, ${hex} 65%, transparent)`,
        }}
      />
      <div className="flex flex-col text-left leading-tight">
        <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
          {label}
        </span>
        <span className="font-mono text-[10px] tracking-wider text-zinc-500 dark:text-zinc-400">
          {hex}
        </span>
      </div>
      <span className="ml-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-zinc-200/70 bg-zinc-50 text-zinc-500 transition-colors group-hover:text-zinc-900 dark:border-white/10 dark:bg-white/5 dark:text-zinc-400 dark:group-hover:text-white">
        {copied ? (
          <Check className="h-3 w-3 text-emerald-500" />
        ) : (
          <Copy className="h-3 w-3" />
        )}
      </span>
    </button>
  );
}
