"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ColorGrid } from "@/components/ui/color-grid";
import { DEFAULT_COLORS, resolveToHex } from "@/components/ui/color-grid/constants";

export const DEFAULT_QR_COLOR_PALETTE: ReadonlyArray<string> = DEFAULT_COLORS;

export function resolveQrColor(val: string): string {
  return resolveToHex(val);
}

interface QrColorPickerProps {
  value: string;
  palette?: ReadonlyArray<string>;
  onChange: (color: string) => void;
  onClear?: () => void;
  className?: string;
}

/**
 * Compact circular color trigger opening the project's shared ColorGrid
 * palette popover for animated QR radial-wave tinting.
 */
export function QrColorPicker({
  value,
  palette = DEFAULT_QR_COLOR_PALETTE,
  onChange,
  onClear,
  className,
}: QrColorPickerProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [open]);

  const resolvedSwatch = value ? resolveToHex(value) : undefined;

  return (
    <div ref={wrapRef} className={cn("relative inline-flex", className)}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((prev) => !prev);
        }}
        aria-label="Pick QR code color"
        aria-expanded={open}
        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-zinc-200/90 bg-white/95 shadow-xs transition-transform hover:scale-105 active:scale-95 dark:border-white/15 dark:bg-zinc-900/95"
      >
        <span
          className={cn(
            "h-4 w-4 rounded-full transition-colors",
            !resolvedSwatch && "bg-zinc-900 dark:bg-zinc-100"
          )}
          style={resolvedSwatch ? { backgroundColor: resolvedSwatch } : undefined}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 4 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-full left-1/2 z-30 mb-2.5 w-max -translate-x-1/2"
          >
            <ColorGrid
              colors={[...palette]}
              value={value}
              columns={4}
              size="sm"
              showCustomPicker
              onChange={(selected) => {
                onChange(selected);
                const isPreset = palette.some(
                  (c) => c.toLowerCase() === selected.toLowerCase()
                );
                if (isPreset) setOpen(false);
              }}
              onClear={
                onClear
                  ? () => {
                      onClear();
                      setOpen(false);
                    }
                  : undefined
              }
              className="border-zinc-200/90 bg-white/95 shadow-xl backdrop-blur-xl dark:border-white/12 dark:bg-zinc-900/95"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
