"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { RecorderStatus } from "./types";

interface RecorderWaveformProps {
  stream?: MediaStream | null;
  status: RecorderStatus;
  isMuted: boolean;
  barCount?: number;
  className?: string;
}

const IDLE_BARS = [
  0.18, 0.28, 0.42, 0.3, 0.56, 0.38, 0.72, 0.52, 0.88, 0.64, 0.96, 0.7, 0.82, 0.58,
  0.74, 0.46, 0.62, 0.36, 0.48, 0.3, 0.38, 0.24, 0.28, 0.18,
];

/**
 * Symmetric dual-mirror voice modulation visualizer driven by Web Audio AnalyserNode.
 */
export function RecorderWaveform({
  stream,
  status,
  isMuted,
  barCount = 24,
  className,
}: RecorderWaveformProps) {
  const shouldReduceMotion = useReducedMotion();
  const [levels, setLevels] = useState<number[]>(() =>
    Array.from({ length: barCount }, (_, i) => IDLE_BARS[i % IDLE_BARS.length] * 0.36)
  );
  const rafRef = useRef<number | null>(null);

  const isActive = status === "recording" && !isMuted && Boolean(stream);

  useEffect(() => {
    if (!isActive || !stream) {
      setLevels(
        Array.from({ length: barCount }, (_, i) =>
          status === "paused"
            ? IDLE_BARS[i % IDLE_BARS.length] * 0.52
            : IDLE_BARS[i % IDLE_BARS.length] * 0.36
        )
      );
      return;
    }

    const AudioCtx =
      typeof window !== "undefined"
        ? window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext
        : undefined;

    if (!AudioCtx || stream.getAudioTracks().length === 0) {
      return;
    }

    let audioCtx: AudioContext | null = null;
    try {
      audioCtx = new AudioCtx();
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.72;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);

      const update = () => {
        analyser.getByteFrequencyData(dataArray);
        const next: number[] = [];
        for (let i = 0; i < barCount; i++) {
          const distFromCenter = Math.abs(i - (barCount - 1) / 2) / ((barCount - 1) / 2);
          const binIndex = Math.min(
            dataArray.length - 1,
            Math.floor(distFromCenter * (dataArray.length * 0.65))
          );
          const normalized = dataArray[binIndex] / 255;
          next.push(Math.max(0.16, Math.min(1, normalized * 1.2)));
        }
        setLevels(next);
        rafRef.current = window.requestAnimationFrame(update);
      };

      if (!shouldReduceMotion) {
        rafRef.current = window.requestAnimationFrame(update);
      }

      return () => {
        if (rafRef.current !== null) {
          window.cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }
        source.disconnect();
        void audioCtx?.close().catch(() => {});
      };
    } catch {
      void audioCtx?.close().catch(() => {});
      return;
    }
  }, [isActive, stream, barCount, status, shouldReduceMotion]);

  return (
    <div
      aria-label="Live voice modulation"
      className={cn(
        "relative flex h-12 w-full items-center justify-between gap-[3px] overflow-hidden rounded-2xl bg-white/[0.04] px-3.5 ring-1 ring-white/[0.08]",
        className
      )}
    >
      {levels.map((level, idx) => (
        <span
          key={idx}
          style={{ height: `${Math.max(4, Math.round(level * 36))}px` }}
          className={cn(
            "relative z-10 w-[3px] rounded-full transition-[height,background-color,box-shadow] duration-75",
            isActive
              ? "bg-gradient-to-t from-[var(--theme-primary,#ff2d20)] via-rose-500 to-amber-300 shadow-[0_0_10px_rgba(255,45,32,0.45)]"
              : status === "paused"
                ? "bg-amber-400/80"
                : "bg-zinc-500/60"
          )}
        />
      ))}
    </div>
  );
}
