"use client";

import { useCallback, useRef, useState } from "react";
import { clampIndex } from "./layouts";
import type { MorphLayout } from "./types";

const HELIX_DRAG_PX_PER_STEP = 90;
const HORIZONTAL_DRAG_PX_PER_STEP = 140;
const DRAG_MOVE_THRESHOLD = 0.04;
const DRAG_OVERSCROLL_START = -0.35;
const DRAG_OVERSCROLL_END = 0.65;

interface UseGalleryDragOptions {
  activeLayout: MorphLayout;
  isDragLayout: boolean;
  isBlocked: boolean;
  itemCount: number;
  safeActiveIndex: number;
  onCommitIndex: (index: number) => void;
}

export function useGalleryDrag({
  activeLayout,
  isDragLayout,
  isBlocked,
  itemCount,
  safeActiveIndex,
  onCommitIndex,
}: UseGalleryDragOptions) {
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    startOffset: 0,
    moved: false,
  });
  const dragOffsetRef = useRef(0);

  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const resetDrag = useCallback(() => {
    dragStateRef.current.active = false;
    dragStateRef.current.moved = false;
    dragOffsetRef.current = 0;
    setDragOffset(0);
    setIsDragging(false);
  }, []);

  const consumeMovedFlag = useCallback(() => {
    if (!dragStateRef.current.moved) return false;
    dragStateRef.current.moved = false;
    return true;
  }, []);

  const handlePointerDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!isDragLayout || isBlocked) return;
      dragStateRef.current = {
        active: true,
        startX: event.clientX,
        startY: event.clientY,
        startOffset: safeActiveIndex,
        moved: false,
      };
      dragOffsetRef.current = 0;
      setIsDragging(true);
    },
    [isBlocked, isDragLayout, safeActiveIndex]
  );

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const drag = dragStateRef.current;
      if (!drag.active || !isDragLayout) return;

      const delta =
        activeLayout === "helix"
          ? (drag.startY - event.clientY) / HELIX_DRAG_PX_PER_STEP
          : (drag.startX - event.clientX) / HORIZONTAL_DRAG_PX_PER_STEP;

      if (Math.abs(delta) > DRAG_MOVE_THRESHOLD) drag.moved = true;

      const clamped = Math.max(
        DRAG_OVERSCROLL_START,
        Math.min(itemCount - DRAG_OVERSCROLL_END, drag.startOffset + delta)
      );
      const nextOffset = clamped - safeActiveIndex;
      dragOffsetRef.current = nextOffset;
      setDragOffset(nextOffset);
    },
    [activeLayout, isDragLayout, itemCount, safeActiveIndex]
  );

  const endDrag = useCallback(() => {
    const drag = dragStateRef.current;
    if (!drag.active) return;
    drag.active = false;
    setIsDragging(false);
    const target = clampIndex(
      Math.round(safeActiveIndex + dragOffsetRef.current),
      itemCount
    );
    dragOffsetRef.current = 0;
    setDragOffset(0);
    onCommitIndex(target);
  }, [itemCount, onCommitIndex, safeActiveIndex]);

  return {
    dragOffset,
    isDragging,
    resetDrag,
    consumeMovedFlag,
    handlePointerDown,
    handlePointerMove,
    endDrag,
  };
}
