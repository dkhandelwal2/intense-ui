"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { ShadcnInitInfoTooltip } from "@/components/docs/shadcn-init-info-tooltip";
import { cn } from "@/lib/utils";
import type { HeaderSearchPreviewProps } from "./types";

const PREVIEW_TRANSITION = {
  duration: 0.16,
  ease: [0.16, 1, 0.3, 1] as const,
};

export function HeaderSearchPreview({
  item,
  currentPath,
  copiedId,
  onCopy,
}: HeaderSearchPreviewProps) {
  if (!item) {
    return (
      <div className="hidden md:flex flex-col items-center justify-center p-6 text-center text-xs text-zinc-500 dark:text-zinc-400">
        Select an item to preview
      </div>
    );
  }

  const Icon = item.icon;
  const isCurrent = !item.external && item.category !== "Action" && currentPath === item.href;
  const isCopied = copiedId === item.id;

  return (
    <div className="hidden md:flex flex-col justify-between gap-5 p-5 pb-13 min-w-0">
      <div>
        {/* Centered visual preview card inspired by liquid-glass Spotlight inspector */}
        <div className="relative h-36 rounded-2xl bg-zinc-100/80 dark:bg-white/[0.04] ring-1 ring-black/[0.05] dark:ring-white/[0.06] flex items-center justify-center overflow-hidden mb-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(225,0,117,0.08),transparent_68%)] dark:bg-[radial-gradient(circle_at_50%_45%,rgba(255,31,145,0.12),transparent_68%)]"
          />
          <motion.div
            key={item.id}
            initial={{ scale: 0.92, opacity: 0.7 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={PREVIEW_TRANSITION}
            className={cn(
              "relative h-16 w-16 rounded-[18px] bg-gradient-to-br flex items-center justify-center text-white shadow-[0_14px_30px_-8px_rgba(0,0,0,0.28)] ring-1 ring-white/25",
              item.iconBg
            )}
          >
            <Icon className="w-8 h-8" strokeWidth={1.85} />
          </motion.div>
          {item.slug && (
            <span className="absolute bottom-3 inset-x-3 text-center font-mono text-[10px] text-zinc-500 dark:text-zinc-400 truncate">
              @intense-ui/{item.slug}
            </span>
          )}
        </div>

        {/* Title & summary */}
        <h3 className="text-[15px] font-semibold tracking-tight text-zinc-950 dark:text-white truncate">
          {item.title}
        </h3>
        <p className="text-[12.5px] leading-relaxed text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2">
          {item.description}
        </p>

        {/* Clean key-value metadata table */}
        <div className="mt-4 pt-3 border-t border-black/[0.06] dark:border-white/[0.07] space-y-2.5 text-[12px]">
          <div className="flex items-center justify-between gap-4">
            <span className="text-zinc-500 dark:text-zinc-400">Type</span>
            <span className="font-medium text-zinc-900 dark:text-zinc-100">
              {isCurrent ? "Current" : item.category}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-zinc-500 dark:text-zinc-400">In</span>
            <span className="font-medium text-zinc-900 dark:text-zinc-100">{item.group}</span>
          </div>

          {item.category === "Action" && item.copyText ? (
            <div className="flex items-center justify-between gap-4">
              <span className="text-zinc-500 dark:text-zinc-400">Enter</span>
              <span className="font-medium text-zinc-900 dark:text-zinc-100">
                {isCopied ? "Copied to clipboard" : "Copies command"}
              </span>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-4">
              <span className="text-zinc-500 dark:text-zinc-400">Link</span>
              <span className="font-mono text-[11px] text-zinc-700 dark:text-zinc-300 truncate max-w-[200px]">
                {item.external ? item.href.replace(/^https?:\/\//, "") : item.href}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Inline copyable CLI pill for components / actions */}
      {item.copyText && (
        <div className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-zinc-100/90 dark:bg-white/[0.05] ring-1 ring-black/[0.05] dark:ring-white/[0.06]">
          <code className="font-mono text-[11px] text-zinc-700 dark:text-zinc-300 truncate min-w-0 flex-1">
            {item.copyText}
          </code>
          <div className="flex items-center gap-1 shrink-0">
            {item.copyText.includes("shadcn@latest init") && (
              <ShadcnInitInfoTooltip position="top" />
            )}
            <button
              type="button"
              onClick={() => onCopy(item.copyText ?? "", item.id)}
              aria-label={`Copy ${item.copyText}`}
              className="inline-flex h-6 w-6 items-center justify-center rounded-full text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
            >
              {isCopied ? (
                <Check className="w-3.5 h-3.5 text-emerald-500" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
