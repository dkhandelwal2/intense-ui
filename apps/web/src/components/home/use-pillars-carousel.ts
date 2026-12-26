"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PanInfo } from "framer-motion";

const AUTOPLAY_MS = 7000;
const SWIPE_THRESHOLD_PX = 40;
const SWIPE_VELOCITY_THRESHOLD = 280;

export function usePillarsCarousel(totalSlides: number) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const tabsContainerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const remainingMsRef = useRef(AUTOPLAY_MS);
  const startedAtRef = useRef<number | null>(null);
  const lastIndexRef = useRef(0);

  const goTo = useCallback(
    (nextIndex: number) => {
      setActiveIndex((nextIndex + totalSlides) % totalSlides);
    },
    [totalSlides]
  );

  const step = useCallback(
    (delta: number) => {
      setActiveIndex((prev) => (prev + delta + totalSlides) % totalSlides);
    },
    [totalSlides]
  );

  const handleDragEnd = useCallback(
    (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      if (
        info.offset.x < -SWIPE_THRESHOLD_PX ||
        info.velocity.x < -SWIPE_VELOCITY_THRESHOLD
      ) {
        step(1);
      } else if (
        info.offset.x > SWIPE_THRESHOLD_PX ||
        info.velocity.x > SWIPE_VELOCITY_THRESHOLD
      ) {
        step(-1);
      }
    },
    [step]
  );

  const setTabRef = useCallback(
    (index: number) => (el: HTMLButtonElement | null) => {
      tabRefs.current[index] = el;
    },
    []
  );

  // Auto-advance carousel; preserves remaining time across hover pause/resume
  useEffect(() => {
    if (lastIndexRef.current !== activeIndex) {
      remainingMsRef.current = AUTOPLAY_MS;
      lastIndexRef.current = activeIndex;
    }

    if (paused) {
      startedAtRef.current = null;
      return;
    }

    startedAtRef.current = Date.now();
    const timer = window.setTimeout(() => {
      remainingMsRef.current = AUTOPLAY_MS;
      step(1);
    }, Math.max(50, remainingMsRef.current));

    return () => {
      window.clearTimeout(timer);
      if (startedAtRef.current !== null) {
        const elapsed = Date.now() - startedAtRef.current;
        remainingMsRef.current = Math.max(0, remainingMsRef.current - elapsed);
        startedAtRef.current = null;
      }
    };
  }, [activeIndex, paused, step]);

  // Keep active tab centered horizontally on mobile/tablet without vertical page scroll
  useEffect(() => {
    const container = tabsContainerRef.current;
    const tab = tabRefs.current[activeIndex];
    if (!container || !tab) return;
    if (container.scrollWidth <= container.clientWidth + 1) return;

    const targetLeft =
      tab.offsetLeft - (container.clientWidth - tab.clientWidth) / 2;
    container.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }, [activeIndex]);

  return {
    activeIndex,
    paused,
    setPaused,
    tabsContainerRef,
    setTabRef,
    goTo,
    step,
    handleDragEnd,
    autoplaySeconds: AUTOPLAY_MS / 1000,
  };
}
