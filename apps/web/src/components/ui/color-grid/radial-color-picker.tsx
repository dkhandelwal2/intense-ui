"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Palette, Pencil, RotateCcw, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { RadialColorPickerProps } from "./types";
import { RadialArcSlider } from "./radial-arc-slider";
import { adjustHexLightness, buildRadialRings, isLightColor, normalizeHex, sanitizeHexDraft } from "./color-utils";
import { DEFAULT_COLORS, getDisplayColor, resolveToHex } from "./constants";

const RADIAL_METRICS = {
  sm: { trigger: 38, center: 38, outerDiameter: 168, bezel: 10, outerR: 49, innerR: 29, outerDot: 32, innerDot: 30, pillText: "text-xs" },
  md: { trigger: 44, center: 46, outerDiameter: 204, bezel: 12, outerR: 60, innerR: 35, outerDot: 38, innerDot: 36, pillText: "text-sm" },
  lg: { trigger: 52, center: 54, outerDiameter: 240, bezel: 14, outerR: 72, innerR: 42, outerDot: 44, innerDot: 42, pillText: "text-base" },
} as const;

const BLOOM_SPRING = { type: "spring", stiffness: 320, damping: 24, mass: 0.75 } as const;
const PILL_SPRING = { type: "spring", stiffness: 380, damping: 30 } as const;

export function RadialColorPicker({
  colors = DEFAULT_COLORS,
  value = "",
  defaultValue,
  onChange,
  onClear,
  size = "md",
  showCustomPicker = true,
  showLightnessSlider = true,
  triggerIcon,
  className,
}: RadialColorPickerProps) {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draftHex, setDraftHex] = useState("");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [toneOffset, setToneOffset] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const m = RADIAL_METRICS[size] || RADIAL_METRICS.md;
  const effectiveValue = value || defaultValue || "var(--theme-primary)";
  const activeHex = resolveToHex(effectiveValue).toUpperCase();
  const displayColor = value || defaultValue || activeHex;
  const swatches = useMemo(() => buildRadialRings(colors), [colors]);
  const isSameAsDefault = (value || "").toLowerCase() === (defaultValue ?? "").toLowerCase();
  const showReset = Boolean(onClear) && Boolean(value) && !isSameAsDefault;

  useEffect(() => {
    if (!open && !editing) return;
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
        setEditing(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setEditing(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, editing]);

  useEffect(() => {
    if (editing) inputRef.current?.focus();
  }, [editing]);

  const startEdit = () => {
    setDraftHex(activeHex);
    setEditing(true);
  };

  const validDraftHex = editing ? normalizeHex(draftHex) : null;
  const isDraftValid = Boolean(validDraftHex);

  const commitHex = () => {
    if (!validDraftHex) return;
    onChange?.(validDraftHex);
    setEditing(false);
  };

  const stageSize = open ? m.outerDiameter + (showLightnessSlider ? 96 : 64) : m.outerDiameter;

  return (
    <div
      ref={rootRef}
      className={cn("relative inline-flex items-center justify-center shrink-0 select-none", className)}
      style={{ width: stageSize, height: m.outerDiameter }}
    >
      {/* Closed state: Left color trigger + Right inline-editable hex pill */}
      <AnimatePresence initial={false}>
        {!open && (
          <motion.div
            key="closed-bar"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.88 }}
            transition={PILL_SPRING}
            className="flex items-center gap-3 z-20"
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.09 }}
              whileTap={{ scale: 0.93 }}
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-label="Open radial color picker"
              title="Click to pick a color"
              className="group relative flex items-center justify-center rounded-full cursor-pointer border-2 border-white dark:border-white/25 ring-2 ring-black/5 dark:ring-white/10 hover:ring-4 hover:ring-black/10 dark:hover:ring-white/25 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40 shrink-0 transition-[box-shadow,background-color,ring-color] duration-300"
              style={{
                width: m.trigger,
                height: m.trigger,
                backgroundColor: displayColor,
                boxShadow: `0 0 0 0 transparent, 0 8px 24px -4px color-mix(in srgb, ${activeHex} 55%, rgba(0,0,0,0.45))`,
              }}
            >
              {triggerIcon !== undefined ? (
                triggerIcon
              ) : (
                <Palette
                  className={cn(
                    "h-4 w-4 opacity-75 transition-all duration-200 group-hover:opacity-100 group-hover:scale-110",
                    isLightColor(activeHex)
                      ? "text-zinc-900"
                      : "text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]"
                  )}
                  strokeWidth={2.2}
                />
              )}
            </motion.button>

            <div
              className={cn(
                "flex items-center gap-2 rounded-full bg-white dark:bg-zinc-900 border px-4 py-2 shadow-[0_10px_28px_-8px_rgba(0,0,0,0.14)] dark:shadow-[0_10px_28px_-8px_rgba(0,0,0,0.55)] transition-colors",
                editing && !isDraftValid
                  ? "border-red-500/80 dark:border-red-500/70"
                  : "border-zinc-200/80 dark:border-zinc-800"
              )}
            >
              {editing ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    commitHex();
                  }}
                  className="flex items-center gap-2"
                >
                  <input
                    ref={inputRef}
                    type="text"
                    value={draftHex}
                    onChange={(e) => {
                      const next = sanitizeHexDraft(e.target.value);
                      setDraftHex(next);
                      if (next.length === 7) {
                        const valid = normalizeHex(next);
                        if (valid) onChange?.(valid);
                      }
                    }}
                    maxLength={7}
                    aria-label="Enter hex color"
                    aria-invalid={!isDraftValid}
                    className={cn(
                      "w-[7.5ch] bg-transparent font-mono font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 outline-none uppercase",
                      m.pillText
                    )}
                  />
                  <button
                    type="submit"
                    disabled={!isDraftValid}
                    aria-label="Apply hex color"
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 cursor-pointer transition-transform hover:scale-105 active:scale-95 disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </button>
                </form>
              ) : (
                <>
                  <span className={cn("font-mono font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 uppercase", m.pillText)}>
                    {activeHex}
                  </span>
                  {showCustomPicker && (
                    <button
                      type="button"
                      onClick={startEdit}
                      aria-label="Edit hex color"
                      className="text-zinc-400 hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-200 cursor-pointer transition-colors"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                  )}
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Open / Bloomed state */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="bloomed-stage"
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.4 }}
            transition={BLOOM_SPRING}
            className="absolute flex items-center justify-center z-20"
            style={{ width: m.outerDiameter, height: m.outerDiameter }}
          >
            {/* Detached curved arc luminance slider */}
            {showLightnessSlider && (
              <RadialArcSlider
                activeHex={activeHex}
                outerRadius={m.outerDiameter / 2}
                onLightnessChange={(nextL) => setToneOffset(Math.round((nextL - 52) * 0.8))}
                onChange={(hex) => onChange?.(hex)}
              />
            )}

            {/* Reset / Unselect button (opposite the arc slider) */}
            <AnimatePresence>
              {showReset && (
                <motion.button
                  key="radial-reset"
                  type="button"
                  initial={{ opacity: 0, x: 20, scale: 0.7 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 20, scale: 0.7 }}
                  transition={{ type: "spring", stiffness: 360, damping: 26 }}
                  whileHover={{ scale: 1.12 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => {
                    setToneOffset(0);
                    onClear?.();
                  }}
                  aria-label="Reset color"
                  title="Reset to default"
                  className="absolute -left-11 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 shadow-[0_8px_22px_-6px_rgba(0,0,0,0.2)] cursor-pointer transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </motion.button>
              )}
            </AnimatePresence>

            {/* Outer colored bezel ring + subtly tinted inner plate */}
            <div
              className="relative rounded-full flex items-center justify-center shadow-[0_18px_48px_-12px_rgba(0,0,0,0.28)] transition-colors duration-300 z-20"
              style={{
                width: m.outerDiameter,
                height: m.outerDiameter,
                backgroundColor: displayColor,
                padding: m.bezel,
              }}
            >
              <div
                className="relative w-full h-full rounded-full flex items-center justify-center overflow-visible"
                style={{
                  backgroundColor: `color-mix(in srgb, ${activeHex} 9%, #ffffff)`,
                }}
              >
                {/* Concentric floral rings: outer 12 tuck behind inner 6 */}
                {swatches.map((swatch, idx) => {
                  const isInner = swatch.ring === "inner";
                  const radius = isInner ? m.innerR : m.outerR;
                  const dotSize = isInner ? m.innerDot : m.outerDot;
                  const rad = (swatch.angleDeg * Math.PI) / 180;
                  const x = Math.cos(rad) * radius;
                  const y = Math.sin(rad) * radius;
                  const isHovered = hoveredIdx === idx;
                  const swatchHex = resolveToHex(swatch.color);
                  const adjustedColor = toneOffset === 0 ? swatch.color : adjustHexLightness(swatchHex, toneOffset);
                  const isSelected =
                    activeHex === resolveToHex(adjustedColor).toUpperCase() ||
                    activeHex === swatchHex.toUpperCase();

                  return (
                    <motion.button
                      key={`${swatch.ring}-${swatch.color}-${idx}`}
                      type="button"
                      initial={{ opacity: 0, x: 0, y: 0, scale: 0.2, rotate: -45 }}
                      animate={{ opacity: 1, x, y, scale: isHovered ? 1.22 : 1, rotate: 0 }}
                      exit={{ opacity: 0, x: 0, y: 0, scale: 0.2, rotate: 30 }}
                      transition={{ ...BLOOM_SPRING, delay: (isInner ? 0.04 : 0) + idx * 0.014 }}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      onClick={() => {
                        if (isSelected && onClear) {
                          setToneOffset(0);
                          onClear();
                        } else {
                          onChange?.(adjustedColor);
                        }
                      }}
                      aria-label={`Select color ${getDisplayColor(swatch.color)}`}
                      className={cn(
                        "absolute flex items-center justify-center rounded-full cursor-pointer shadow-[0_2px_8px_rgba(0,0,0,0.16)] transition-[box-shadow,background-color] duration-100",
                        isSelected && "ring-2 ring-white shadow-[0_4px_14px_rgba(0,0,0,0.28)]"
                      )}
                      style={{
                        width: dotSize,
                        height: dotSize,
                        backgroundColor: adjustedColor,
                        zIndex: isHovered ? 40 : isInner ? 20 : 10,
                      }}
                    >
                      {isSelected && (
                        <Check
                          className={cn(
                            "h-3.5 w-3.5",
                            isLightColor(resolveToHex(adjustedColor)) ? "text-zinc-900" : "text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.35)]"
                          )}
                          strokeWidth={3}
                        />
                      )}
                    </motion.button>
                  );
                })}

                {/* Pure white center trigger to close */}
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setOpen(false)}
                  aria-expanded={open}
                  aria-label="Close radial color picker"
                  title="Close picker"
                  className="relative z-30 flex items-center justify-center rounded-full bg-white cursor-pointer shadow-[0_6px_20px_-4px_rgba(0,0,0,0.22)] group"
                  style={{ width: m.center, height: m.center }}
                >
                  <X
                    className="h-4 w-4 text-zinc-600 transition-transform duration-200 group-hover:rotate-90 group-hover:text-zinc-900"
                    strokeWidth={2.5}
                  />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
