"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { DRAG_LAYOUTS, LAYOUT_OPTIONS, STAGE_COMPACT_BREAKPOINT } from "./constants";
import { clampIndex, computeCardGeometries, getListContentHeight } from "./layouts";
import { useCardNavigation } from "./use-card-navigation";
import { useFanPeek } from "./use-fan-peek";
import { useGalleryDrag } from "./use-gallery-drag";
import { useStageMetrics } from "./use-stage-metrics";
import type { LayoutOption, MorphItem, MorphLayout } from "./types";

const LAYOUT_OPTION_MAP: ReadonlyMap<MorphLayout, LayoutOption> = new Map(
  LAYOUT_OPTIONS.map((opt) => [opt.id, opt])
);

function resolveAvailableOptions(layouts?: readonly MorphLayout[]) {
  if (!layouts || layouts.length === 0) return LAYOUT_OPTIONS;
  const seen = new Set<MorphLayout>();
  const filtered: LayoutOption[] = [];
  for (const id of layouts) {
    if (seen.has(id)) continue;
    seen.add(id);
    const match = LAYOUT_OPTION_MAP.get(id);
    if (match) filtered.push(match);
  }
  return filtered.length > 0 ? filtered : LAYOUT_OPTIONS;
}

interface UseMorphGalleryOptions {
  items: MorphItem[];
  maxItems?: number;
  layouts?: readonly MorphLayout[];
  defaultLayout: MorphLayout;
  controlledLayout?: MorphLayout;
  onLayoutChange?: (layout: MorphLayout) => void;
  onOpen?: (item: MorphItem | null) => void;
}

export function useMorphGallery({
  items,
  maxItems,
  layouts,
  defaultLayout,
  controlledLayout,
  onLayoutChange,
  onOpen,
}: UseMorphGalleryOptions) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [internalLayout, setInternalLayout] = useState<MorphLayout>(defaultLayout);
  const [activeIndex, setActiveIndex] = useState(0);
  const [openId, setOpenId] = useState<string | null>(null);

  const visibleItems = useMemo(
    () => (maxItems !== undefined && maxItems > 0 ? items.slice(0, maxItems) : items),
    [items, maxItems]
  );
  const itemById = useMemo(
    () => new Map(visibleItems.map((item) => [item.id, item])),
    [visibleItems]
  );
  const availableOptions = useMemo(() => resolveAvailableOptions(layouts), [layouts]);

  const candidateLayout = controlledLayout ?? internalLayout;
  const activeLayout = availableOptions.some((opt) => opt.id === candidateLayout)
    ? candidateLayout
    : availableOptions[0].id;

  const { stageSize, canHover } = useStageMetrics(stageRef);
  const isDragLayout = DRAG_LAYOUTS.has(activeLayout);
  const useFanClickPeek =
    activeLayout === "fan" && (stageSize.width < STAGE_COMPACT_BREAKPOINT || !canHover);
  const safeActiveIndex = clampIndex(activeIndex, visibleItems.length);

  const fan = useFanPeek({ activeLayout, openId, useFanClickPeek });
  const drag = useGalleryDrag({
    activeLayout,
    isDragLayout,
    isBlocked: Boolean(openId),
    itemCount: visibleItems.length,
    safeActiveIndex,
    onCommitIndex: setActiveIndex,
  });

  const closeOpenCard = useCallback(() => {
    if (!openId) return;
    setOpenId(null);
    onOpen?.(null);
  }, [onOpen, openId]);

  const nav = useCardNavigation({
    itemCount: visibleItems.length,
    isOpen: Boolean(openId),
    onSelectIndex: setActiveIndex,
    onCloseOpen: closeOpenCard,
  });

  const setLayout = useCallback(
    (next: MorphLayout) => {
      if (controlledLayout === undefined) setInternalLayout(next);
      fan.resetFanState();
      drag.resetDrag();
      setOpenId(null);
      if (stageRef.current) stageRef.current.scrollTop = 0;
      onLayoutChange?.(next);
    },
    [controlledLayout, drag.resetDrag, fan.resetFanState, onLayoutChange]
  );

  const handleOpenToggle = useCallback(
    (id: string) => {
      if (drag.consumeMovedFlag()) return;
      const nextOpenId = openId === id ? null : id;
      if (nextOpenId && activeLayout === "list" && stageRef.current) {
        stageRef.current.scrollTop = 0;
      }
      setOpenId(nextOpenId);
      onOpen?.(nextOpenId ? (itemById.get(nextOpenId) ?? null) : null);
    },
    [activeLayout, drag.consumeMovedFlag, itemById, onOpen, openId]
  );

  const handleCardActivate = useCallback(
    (id: string, index: number) => {
      if (useFanClickPeek && !openId && fan.fanPeekId !== id) {
        fan.toggleClickPeek(id);
        return;
      }
      if (isDragLayout && !openId && index !== safeActiveIndex) {
        setActiveIndex(index);
        return;
      }
      fan.setFanPeekId(null);
      handleOpenToggle(id);
    },
    [fan.fanPeekId, fan.setFanPeekId, fan.toggleClickPeek, handleOpenToggle, isDragLayout, openId, safeActiveIndex, useFanClickPeek]
  );

  const handlePointerLeave = useCallback(() => {
    drag.endDrag();
    if (!useFanClickPeek) fan.setHoveredId(null);
  }, [drag.endDrag, fan.setHoveredId, useFanClickPeek]);

  const handleStageClick = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      if (event.target !== event.currentTarget) return;
      if (openId) closeOpenCard();
      else if (fan.fanPeekId) fan.setFanPeekId(null);
    },
    [closeOpenCard, fan.fanPeekId, fan.setFanPeekId, openId]
  );

  const effectiveOffset = drag.isDragging ? safeActiveIndex + drag.dragOffset : safeActiveIndex;
  const geometries = useMemo(
    () =>
      computeCardGeometries(
        visibleItems,
        activeLayout,
        stageSize,
        effectiveOffset,
        openId,
        fan.activeFanPeekId
      ),
    [activeLayout, effectiveOffset, fan.activeFanPeekId, openId, stageSize, visibleItems]
  );

  const isScrollableList = activeLayout === "list" && !openId;
  const listContentHeight = useMemo(
    () => (isScrollableList ? getListContentHeight(visibleItems.length, stageSize.width) : 0),
    [isScrollableList, stageSize.width, visibleItems.length]
  );

  const captionItem = useMemo(() => {
    const activeId = openId ?? fan.activeFanPeekId ?? fan.hoveredId;
    if (activeId) return itemById.get(activeId) ?? null;
    return isDragLayout ? (visibleItems[safeActiveIndex] ?? null) : null;
  }, [fan.activeFanPeekId, fan.hoveredId, isDragLayout, itemById, openId, safeActiveIndex, visibleItems]);

  return {
    stageRef,
    visibleItems,
    availableOptions,
    activeLayout,
    activeLayoutMeta: LAYOUT_OPTION_MAP.get(activeLayout),
    safeActiveIndex,
    isDragLayout,
    isDragging: drag.isDragging,
    isScrollableList,
    listContentHeight,
    useFanClickPeek,
    openId,
    activeFanPeekId: fan.activeFanPeekId,
    fanReturningId: fan.fanReturningId,
    geometries,
    captionItem,
    setLayout,
    handleCardActivate,
    handleCardHoverStart: fan.handleCardHoverStart,
    handleCardHoverEnd: fan.handleCardHoverEnd,
    handleCardKeyDown: nav.handleCardKeyDown,
    registerCardRef: nav.registerCardRef,
    handlePointerDown: drag.handlePointerDown,
    handlePointerMove: drag.handlePointerMove,
    endDrag: drag.endDrag,
    handlePointerLeave,
    handleStageClick,
  };
}
