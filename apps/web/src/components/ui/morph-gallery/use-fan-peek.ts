"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FAN_RETURN_DELAY_MS } from "./constants";
import type { MorphLayout } from "./types";

interface UseFanPeekOptions {
  activeLayout: MorphLayout;
  openId: string | null;
  useFanClickPeek: boolean;
}

export function useFanPeek({
  activeLayout,
  openId,
  useFanClickPeek,
}: UseFanPeekOptions) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [fanPeekId, setFanPeekId] = useState<string | null>(null);
  const [fanReturningId, setFanReturningId] = useState<string | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => clearTimer, [clearTimer]);

  const markReturning = useCallback(
    (id: string) => {
      clearTimer();
      setFanReturningId(id);
      timerRef.current = setTimeout(() => {
        setFanReturningId((curr) => (curr === id ? null : curr));
      }, FAN_RETURN_DELAY_MS);
    },
    [clearTimer]
  );

  const resetFanState = useCallback(() => {
    clearTimer();
    setHoveredId(null);
    setFanPeekId(null);
    setFanReturningId(null);
  }, [clearTimer]);

  const toggleClickPeek = useCallback(
    (id: string) => {
      if (fanPeekId && fanPeekId !== id) markReturning(fanPeekId);
      setFanPeekId(id);
    },
    [fanPeekId, markReturning]
  );

  const handleCardHoverStart = useCallback(
    (id: string) => {
      if (useFanClickPeek) return;
      if (activeLayout === "fan") {
        setFanReturningId((prev) => (prev === id ? null : prev));
      }
      setHoveredId(id);
    },
    [activeLayout, useFanClickPeek]
  );

  const handleCardHoverEnd = useCallback(
    (id: string) => {
      if (useFanClickPeek) return;
      if (activeLayout === "fan") markReturning(id);
      setHoveredId((prev) => (prev === id ? null : prev));
    },
    [activeLayout, markReturning, useFanClickPeek]
  );

  const activeFanPeekId =
    activeLayout === "fan" && !openId
      ? useFanClickPeek
        ? fanPeekId
        : hoveredId
      : null;

  return {
    hoveredId,
    fanPeekId,
    fanReturningId,
    activeFanPeekId,
    setHoveredId,
    setFanPeekId,
    resetFanState,
    toggleClickPeek,
    handleCardHoverStart,
    handleCardHoverEnd,
  };
}
