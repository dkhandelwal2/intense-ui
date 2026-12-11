"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { DEFAULT_MORPHING_CHART_ITEMS } from "./constants";
import {
  STAGE_VIEWPORT_HEIGHT,
  computeItemMorphFrame,
  computeStageMetrics,
  normalizeMorphingChartItems,
  type MorphPhase,
  type SortOrder,
} from "./morph-geometry";
import { MorphingChartHeader } from "./morphing-chart-header";
import { MorphingChartItemNode } from "./morphing-chart-item";
import type { MorphingChartProps, MorphingChartView } from "./types";

export function MorphingChart({
  view: controlledView,
  defaultView = "chart",
  onViewChange,
  items: rawItems = DEFAULT_MORPHING_CHART_ITEMS,
  showFilters = true,
  showFilterLabel = false,
  filterLabel = "Filters",
  sortDescLabel = "Highest amount",
  sortAscLabel = "Lowest amount",
  resetFilterLabel = "Reset",
  switchToListLabel = "Switch to list view",
  switchToChartLabel = "Switch to bar chart view",
  className,
}: MorphingChartProps) {
  const shouldReduceMotion = useReducedMotion();
  const isControlled = controlledView !== undefined;
  const items = useMemo(() => normalizeMorphingChartItems(rawItems), [rawItems]);

  const [internalView, setInternalView] = useState<MorphingChartView>(defaultView);
  const activeView = isControlled ? controlledView : internalView;

  const [phase, setPhase] = useState<MorphPhase>(
    defaultView === "list" ? "list" : "chart"
  );
  const [sortOrder, setSortOrder] = useState<SortOrder>("default");
  const [filterOpen, setFilterOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [iconPlayTrigger, setIconPlayTrigger] = useState(0);
  const [stageWidth, setStageWidth] = useState(290);
  const stageRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => {
      if (el.clientWidth > 0) setStageWidth(el.clientWidth);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const runTransition = useCallback(
    (target: MorphingChartView) => {
      clearTimers();
      setHoveredId(null);
      if (shouldReduceMotion) {
        setPhase(target);
        return;
      }

      if (target === "list") {
        setPhase("to-list-collapse");
        timersRef.current.push(
          setTimeout(() => setPhase("to-list-move"), 200),
          setTimeout(() => setPhase("list"), 440)
        );
      } else {
        setPhase("to-chart-collapse");
        timersRef.current.push(
          setTimeout(() => setPhase("to-chart-move"), 200),
          setTimeout(() => setPhase("chart"), 440)
        );
      }
    },
    [clearTimers, shouldReduceMotion]
  );

  const prevControlledRef = useRef<MorphingChartView | undefined>(controlledView);
  useEffect(() => {
    if (controlledView !== undefined && controlledView !== prevControlledRef.current) {
      prevControlledRef.current = controlledView;
      runTransition(controlledView);
    }
  }, [controlledView, runTransition]);

  const handleToggleView = useCallback(() => {
    const next: MorphingChartView = activeView === "chart" ? "list" : "chart";
    if (!isControlled) setInternalView(next);
    setIconPlayTrigger((n) => n + 1);
    onViewChange?.(next);
    runTransition(next);
  }, [activeView, isControlled, onViewChange, runTransition]);

  const handleSelectItem = useCallback((id: string) => {
    setSelectedId((prev) => (prev === id ? null : id));
  }, []);

  const chartOrderedIds = useMemo(() => {
    if (sortOrder === "default") return items.map((item) => item.id);
    return items
      .slice()
      .sort((a, b) => (sortOrder === "desc" ? b.amount - a.amount : a.amount - b.amount))
      .map((item) => item.id);
  }, [items, sortOrder]);

  const listOrderedIds = useMemo(() => {
    const order = sortOrder === "asc" ? "asc" : "desc";
    return items
      .slice()
      .sort((a, b) => (order === "desc" ? b.amount - a.amount : a.amount - b.amount))
      .map((item) => item.id);
  }, [items, sortOrder]);

  const maxPercentage = useMemo(
    () => Math.max(...items.map((item) => item.percentage), 1),
    [items]
  );

  const metrics = useMemo(
    () => computeStageMetrics(items.length, stageWidth, phase),
    [items.length, stageWidth, phase]
  );

  const highlightedId = hoveredId ?? selectedId;
  const activeItemIndex = useMemo(
    () => items.findIndex((item) => item.id === highlightedId),
    [items, highlightedId]
  );
  const activeItem = activeItemIndex >= 0 ? items[activeItemIndex] : null;

  return (
    <div
      className={cn(
        "relative w-full max-w-[332px] rounded-[26px] p-5 select-none",
        "bg-[#F2F2F3] border border-black/[0.06] shadow-[0_20px_50px_rgba(0,0,0,0.09)]",
        "dark:bg-zinc-900 dark:border-zinc-800 dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]",
        className
      )}
    >
      <MorphingChartHeader
        activeView={activeView}
        iconPlayTrigger={iconPlayTrigger}
        onReplayIcon={() => setIconPlayTrigger((n) => n + 1)}
        onToggleView={handleToggleView}
        switchToListLabel={switchToListLabel}
        switchToChartLabel={switchToChartLabel}
        activeItem={activeItem}
        activeItemIndex={activeItemIndex >= 0 ? activeItemIndex : 0}
        showFilters={showFilters}
        showFilterLabel={showFilterLabel}
        filterLabel={filterLabel}
        sortOrder={sortOrder}
        onSortChange={setSortOrder}
        filterOpen={filterOpen}
        onFilterOpenChange={setFilterOpen}
        sortDescLabel={sortDescLabel}
        sortAscLabel={sortAscLabel}
        resetFilterLabel={resetFilterLabel}
        shouldReduceMotion={shouldReduceMotion}
      />

      <div
        ref={stageRef}
        className={cn(
          "relative w-full",
          items.length > 5
            ? "overflow-y-auto overflow-x-auto subtle-scrollbar"
            : "overflow-visible"
        )}
        style={{ height: STAGE_VIEWPORT_HEIGHT }}
      >
        <div
          className="relative"
          style={{
            width: metrics.activeCanvasWidth,
            height: metrics.activeCanvasHeight,
          }}
        >
          {/* Subtle analytical guide lines in chart view */}
          {phase === "chart" && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-3 bottom-2 flex flex-col justify-between"
            >
              {[0, 1, 2, 3].map((line) => (
                <div
                  key={line}
                  className="w-full border-t border-dashed border-black/[0.05] dark:border-white/[0.05]"
                />
              ))}
            </div>
          )}

          {items.map((item, itemIndex) => {
            const listIndex = listOrderedIds.indexOf(item.id);
            const frame = computeItemMorphFrame({
              phase,
              chartIdx: chartOrderedIds.indexOf(item.id),
              listIndex,
              itemCount: items.length,
              percentage: item.percentage,
              maxPercentage,
              stageWidth,
              metrics,
            });
            const isHighlighted = highlightedId === item.id;
            const isDimmed = highlightedId !== null && !isHighlighted;

            return (
              <MorphingChartItemNode
                key={item.id}
                item={item}
                itemIndex={itemIndex}
                frame={frame}
                phase={phase}
                listIndex={listIndex}
                maxPercentage={maxPercentage}
                isHighlighted={isHighlighted}
                isDimmed={isDimmed}
                onHover={setHoveredId}
                onSelect={handleSelectItem}
                shouldReduceMotion={shouldReduceMotion}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
