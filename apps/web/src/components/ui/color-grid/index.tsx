"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GripVertical, GripHorizontal, Plus, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { Tooltip } from "@/components/ui/tooltip";
import { ColorGridProps } from "./types";
import { SelectedColorChip } from "./selected-color-chip";
import { RadialColorPicker } from "./radial-color-picker";
import {
  DEFAULT_COLORS,
  getDisplayColor,
  resolveToHex,
  COLOR_GRID_SIZE_MAP,
  COLOR_GRID_PADDING_MAP,
  COLOR_GRID_GAP_MAP,
  COLOR_GRID_SPRING,
} from "./constants";

export function ColorGrid({
  colors = DEFAULT_COLORS,
  labels,
  value = "",
  defaultValue,
  onChange,
  onClear,
  draggable = false,
  orientation = "horizontal",
  columns,
  size = "md",
  variant = "default",
  showCustomPicker = true,
  showSelectedColor = false,
  showLightnessSlider = true,
  triggerIcon,
  className,
}: ColorGridProps) {
  if (variant === "radial") {
    return (
      <RadialColorPicker
        colors={colors}
        labels={labels}
        value={value}
        defaultValue={defaultValue}
        onChange={onChange}
        onClear={onClear}
        size={size}
        showCustomPicker={showCustomPicker}
        showSelectedColor={showSelectedColor}
        showLightnessSlider={showLightnessSlider}
        triggerIcon={triggerIcon}
        className={className}
      />
    );
  }

  const isVertical = orientation === "vertical";
  const tooltipPos = isVertical ? "right" : "top";
  const swatchSize = COLOR_GRID_SIZE_MAP[size] || COLOR_GRID_SIZE_MAP.md;
  const isGrid = typeof columns === "number" && columns > 0;
  const isSameAsDefault = (value || "").toLowerCase() === (defaultValue ?? "").toLowerCase();
  const showReset = Boolean(onClear) && Boolean(value) && !isSameAsDefault;
  const isPreset = colors.some((c) => c.toLowerCase() === (value || "").toLowerCase());
  const isCustom = Boolean(value && !isPreset);

  const Content = (
    <motion.div
      layout
      transition={COLOR_GRID_SPRING}
      className={cn(
        "bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-lg",
        COLOR_GRID_PADDING_MAP[size] || COLOR_GRID_PADDING_MAP.md,
        isGrid
          ? cn("grid rounded-2xl", COLOR_GRID_GAP_MAP[size] || COLOR_GRID_GAP_MAP.md)
          : cn("flex items-center rounded-full", COLOR_GRID_GAP_MAP[size] || COLOR_GRID_GAP_MAP.md, isVertical ? "flex-col" : "flex-row"),
        className
      )}
      style={isGrid ? { gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` } : undefined}
    >
      {draggable && !isGrid && (
        <motion.div
          layout
          className={cn(
            "text-zinc-400 dark:text-zinc-600 cursor-grab active:cursor-grabbing flex items-center justify-center shrink-0",
            isVertical ? "pt-1 pb-0.5" : "pl-1 pr-0.5"
          )}
        >
          {isVertical ? <GripHorizontal className="w-4 h-4" /> : <GripVertical className="w-4 h-4" />}
        </motion.div>
      )}

      {colors.map((color, index) => {
        const isSelected = (value || "").toLowerCase() === color.toLowerCase();
        return (
          <Tooltip key={`${color}-${index}`} content={labels?.[color] || getDisplayColor(color)} position={tooltipPos} bgColor={color}>
            <motion.button
              type="button"
              layout
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onChange?.(color)}
              className={cn(
                "rounded-full transition-shadow shrink-0 cursor-pointer",
                swatchSize,
                isSelected ? "ring-2 ring-zinc-950 dark:ring-white ring-offset-1 ring-offset-white dark:ring-offset-zinc-950" : ""
              )}
              style={{ backgroundColor: color }}
              aria-label={`Select color ${getDisplayColor(color)}`}
            />
          </Tooltip>
        );
      })}

      {showCustomPicker && (
        <Tooltip content="Custom" position={tooltipPos} bgColor={isCustom ? value : undefined}>
          <motion.div layout className="relative shrink-0">
            <motion.label
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              className={cn(
                "flex items-center justify-center rounded-full border-2 border-dashed border-zinc-300 dark:border-zinc-700 cursor-pointer overflow-hidden transition-colors hover:border-zinc-400 dark:hover:border-zinc-500",
                swatchSize,
                isCustom ? "ring-2 ring-zinc-950 dark:ring-white ring-offset-1 ring-offset-white dark:ring-offset-zinc-950 border-transparent" : ""
              )}
              style={{ backgroundColor: isCustom ? value : "transparent" }}
            >
              {!isCustom && <Plus className={cn("text-zinc-400 dark:text-zinc-500", size === "sm" ? "w-3 h-3" : "w-3.5 h-3.5")} />}
              <input
                type="color"
                value={resolveToHex(value)}
                onChange={(e) => onChange?.(e.target.value)}
                className="absolute opacity-0 w-full h-full cursor-pointer"
                aria-label="Pick custom color"
              />
            </motion.label>
          </motion.div>
        </Tooltip>
      )}

      <AnimatePresence mode="popLayout">
        {showReset && (
          <motion.div
            key="color-grid-reset"
            layout
            initial={{ opacity: 0, scale: 0.6, filter: "blur(4px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.6, filter: "blur(4px)" }}
            transition={{
              ...COLOR_GRID_SPRING,
              filter: { duration: 0.18, ease: "easeOut" },
            }}
            className={cn("flex items-center shrink-0", COLOR_GRID_GAP_MAP[size] || COLOR_GRID_GAP_MAP.md, isVertical ? "flex-col" : "flex-row")}
          >
            {!isGrid && (
              <motion.div
                layout
                className={cn(
                  "bg-zinc-200 dark:bg-zinc-800 shrink-0",
                  isVertical
                    ? size === "sm" ? "h-px w-4 my-0.5" : "h-px w-6 my-0.5"
                    : size === "sm" ? "w-px h-4 mx-0.5" : "w-px h-6 mx-0.5"
                )}
              />
            )}
            <Tooltip content="Reset to default" position={tooltipPos}>
              <motion.button
                type="button"
                layout
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClear}
                className={cn(
                  "flex items-center justify-center rounded-full text-zinc-400 hover:text-zinc-600 dark:text-zinc-500 dark:hover:text-zinc-300 transition-colors cursor-pointer",
                  swatchSize
                )}
                aria-label="Reset color"
              >
                <RotateCcw className={size === "sm" ? "w-3 h-3" : "w-3.5 h-3.5"} />
              </motion.button>
            </Tooltip>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );

  const wrappedGrid = draggable && !isGrid ? (
    <motion.div drag dragMomentum={false} className="inline-block relative z-40 touch-none">
      {Content}
    </motion.div>
  ) : (
    <div className="inline-block relative">{Content}</div>
  );

  if (showSelectedColor && value) {
    return (
      <div
        className={cn(
          "inline-flex items-center justify-center",
          isVertical ? "flex-row gap-6" : "flex-col gap-4"
        )}
      >
        {wrappedGrid}
        <SelectedColorChip
          color={value}
          label={labels?.[value]}
          layout={isVertical ? "vertical" : "horizontal"}
        />
      </div>
    );
  }

  return wrappedGrid;
}

export const ColorPalette = ColorGrid;
export { RadialColorPicker };

export * from "./types";
export * from "./constants";
