"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { SpreadParticle, UseEmojiParticlesOptions } from "./types";

let particleCounter = 0;

function createStreamParticles(
  emoji: string,
  originX: number,
  originY: number,
  count: number,
  spreadDistance: number,
  spreadHeight: number,
  enable3D: boolean
): SpreadParticle[] {
  const safeCount = Math.max(0, Math.round(count));
  const particles: SpreadParticle[] = [];
  const staggerStep = safeCount > 1 ? Math.min(0.16, 1.0 / safeCount) : 0;

  for (let i = 0; i < safeCount; i += 1) {
    particleCounter += 1;
    const ratio = safeCount > 1 ? i / (safeCount - 1) : 0.5;
    const lane = (ratio - 0.5) * 2 + (Math.random() - 0.5) * 0.35;
    const launchX = Math.max(-1, Math.min(1, lane)) * 6;
    const driftX = lane * spreadDistance;
    const travelY = -spreadHeight * (0.72 + Math.random() * 0.34);

    particles.push({
      id: `ep-${particleCounter}-${Date.now()}`,
      emoji,
      originX: originX + launchX,
      originY,
      targetX: driftX,
      targetY: travelY,
      targetZ: enable3D ? (Math.random() > 0.4 ? 1 : -1) * (35 + Math.random() * 65) : 0,
      rotateX: enable3D ? (Math.random() - 0.5) * 34 : 0,
      rotateY: enable3D ? (Math.random() - 0.5) * 42 : 0,
      rotateZ: (Math.random() - 0.5) * 26,
      scalePeak: 0.85 + Math.random() * 0.28,
      duration: 1.15 + Math.random() * 0.35,
      delay: i * staggerStep,
    });
  }

  return particles;
}

export function useEmojiParticles({
  barRef,
  plusBtnRef,
  spreadCount,
  spreadDistance,
  spreadHeight,
  enable3D,
}: UseEmojiParticlesOptions) {
  const [particles, setParticles] = useState<SpreadParticle[]>([]);
  const holdTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const didHoldStreamRef = useRef(false);
  const cleanupTimersRef = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());

  useEffect(() => {
    const timers = cleanupTimersRef.current;
    return () => {
      if (holdTimerRef.current) clearInterval(holdTimerRef.current);
      timers.forEach((t) => clearTimeout(t));
      timers.clear();
    };
  }, []);

  const getLocalOrigin = useCallback(
    (el: HTMLElement | null) => {
      const bar = barRef.current;
      if (!bar) return { x: 100, y: 24 };
      const target = el && bar.contains(el) ? el : plusBtnRef.current;
      if (!target) {
        return { x: bar.offsetWidth / 2, y: bar.offsetHeight / 2 };
      }
      return {
        x: target.offsetLeft + target.offsetWidth / 2,
        y: target.offsetTop + target.offsetHeight / 2,
      };
    },
    [barRef, plusBtnRef]
  );

  const spawnBurstAtElement = useCallback(
    (emoji: string, el: HTMLElement | null) => {
      const { x, y } = getLocalOrigin(el);
      const batch = createStreamParticles(
        emoji,
        x,
        y,
        spreadCount,
        spreadDistance,
        spreadHeight,
        enable3D
      );
      if (batch.length === 0) return;

      const ids = new Set(batch.map((p) => p.id));
      setParticles((prev) => [...prev.slice(-60), ...batch]);

      const maxLifetimeMs =
        Math.max(...batch.map((p) => p.duration + p.delay)) * 1000 + 250;
      const timer = setTimeout(() => {
        setParticles((prev) => prev.filter((p) => !ids.has(p.id)));
        cleanupTimersRef.current.delete(timer);
      }, maxLifetimeMs);
      cleanupTimersRef.current.add(timer);
    },
    [getLocalOrigin, spreadCount, spreadDistance, spreadHeight, enable3D]
  );

  const stopHoldStream = useCallback(() => {
    if (holdTimerRef.current) {
      clearInterval(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  }, []);

  const startHoldStream = useCallback(
    (emoji: string, el: HTMLElement) => {
      stopHoldStream();
      didHoldStreamRef.current = false;
      holdTimerRef.current = setInterval(() => {
        didHoldStreamRef.current = true;
        spawnBurstAtElement(emoji, el);
      }, 520);
    },
    [spawnBurstAtElement, stopHoldStream]
  );

  return {
    particles,
    didHoldStreamRef,
    spawnBurstAtElement,
    startHoldStream,
    stopHoldStream,
  };
}
