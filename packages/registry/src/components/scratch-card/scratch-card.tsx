"use client";

import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { RotateCcw, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  DEFAULT_BRUSH_SIZE,
  DEFAULT_FINISH_PERCENT,
  DEFAULT_SCRATCH_HEIGHT,
  DEFAULT_SCRATCH_WIDTH,
} from "./constants";
import { paintScratchSurface } from "./paint-foil";
import type { ScratchCardProps, ScratchCardRef } from "./types";

export const ScratchCard = forwardRef<ScratchCardRef, ScratchCardProps>(
  function ScratchCard(
    {
      children,
      width = DEFAULT_SCRATCH_WIDTH,
      height = DEFAULT_SCRATCH_HEIGHT,
      brushSize = DEFAULT_BRUSH_SIZE,
      finishPercent = DEFAULT_FINISH_PERCENT,
      variant = "classic",
      foilPreset = "silver",
      coverColor,
      coverText = "Scratch to reveal",
      coverImage,
      disabled = false,
      showReset = true,
      showProgress = false,
      onScratchStart,
      onScratchProgress,
      onComplete,
      onReset,
      className,
    },
    ref
  ) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const isDrawingRef = useRef(false);
    const hasStartedRef = useRef(false);
    const isCompletedRef = useRef(false);
    const lastPointRef = useRef<{ x: number; y: number } | null>(null);
    const moveCountRef = useRef(0);
    const progressRef = useRef(0);

    const [progress, setProgress] = useState(0);
    const [isCompleted, setIsCompleted] = useState(false);
    const [hasScratched, setHasScratched] = useState(false);

    const drawFoil = useCallback(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;

      const dpr = Math.min(
        typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1,
        2
      );
      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, width, height);

      const paintOverlay = () => {
        paintScratchSurface({
          ctx,
          width,
          height,
          variant,
          foilPreset,
          coverColor,
          coverText,
        });
        ctx.restore();
      };

      if (coverImage && typeof Image !== "undefined") {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          ctx.drawImage(img, 0, 0, width, height);
          ctx.restore();
        };
        img.onerror = paintOverlay;
        img.src = coverImage;
      } else {
        paintOverlay();
      }
    }, [width, height, variant, foilPreset, coverColor, coverText, coverImage]);

    useEffect(() => {
      drawFoil();
    }, [drawFoil]);

    const calculateScratchedPercent = useCallback((): number => {
      const canvas = canvasRef.current;
      if (!canvas) return 0;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return 0;

      const { width: cw, height: ch } = canvas;
      if (cw === 0 || ch === 0) return 0;

      const data = ctx.getImageData(0, 0, cw, ch).data;
      let transparent = 0;
      let sampled = 0;
      // Stride by 8 pixels for fast, smooth 60fps sampling
      const step = 4 * 8;
      for (let i = 3; i < data.length; i += step) {
        sampled += 1;
        if (data[i] < 128) transparent += 1;
      }
      if (sampled === 0) return 0;
      return Math.round((transparent / sampled) * 100);
    }, []);

    const completeReveal = useCallback(() => {
      if (isCompletedRef.current) return;
      isCompletedRef.current = true;
      progressRef.current = 100;
      setProgress(100);
      setIsCompleted(true);
      onScratchProgress?.(100);
      onComplete?.();
    }, [onScratchProgress, onComplete]);

    const reset = useCallback(() => {
      isDrawingRef.current = false;
      hasStartedRef.current = false;
      isCompletedRef.current = false;
      lastPointRef.current = null;
      moveCountRef.current = 0;
      progressRef.current = 0;
      setProgress(0);
      setIsCompleted(false);
      setHasScratched(false);
      drawFoil();
      onReset?.();
    }, [drawFoil, onReset]);

    useImperativeHandle(
      ref,
      () => ({
        reset,
        reveal: completeReveal,
        getProgress: () => progressRef.current,
      }),
      [reset, completeReveal]
    );

    const getLocalPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
      const canvas = canvasRef.current;
      if (!canvas) return { x: 0, y: 0 };
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / Math.max(1, rect.width)) * width,
        y: ((e.clientY - rect.top) / Math.max(1, rect.height)) * height,
      };
    };

    const eraseBetween = (
      from: { x: number; y: number },
      to: { x: number; y: number }
    ) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;

      const dpr = canvas.width / Math.max(1, width);
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = brushSize;
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
      ctx.restore();
    };

    const updateProgress = () => {
      const pct = calculateScratchedPercent();
      progressRef.current = pct;
      setProgress(pct);
      onScratchProgress?.(pct);
      if (pct >= finishPercent) {
        completeReveal();
      }
    };

    const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (disabled || isCompletedRef.current) return;
      e.currentTarget.setPointerCapture?.(e.pointerId);
      isDrawingRef.current = true;
      const pt = getLocalPoint(e);
      lastPointRef.current = pt;

      if (!hasStartedRef.current) {
        hasStartedRef.current = true;
        setHasScratched(true);
        onScratchStart?.();
      }

      eraseBetween(pt, { x: pt.x + 0.01, y: pt.y + 0.01 });
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (!isDrawingRef.current || disabled || isCompletedRef.current) return;
      const pt = getLocalPoint(e);
      const prev = lastPointRef.current ?? pt;
      eraseBetween(prev, pt);
      lastPointRef.current = pt;

      moveCountRef.current += 1;
      if (moveCountRef.current % 6 === 0) {
        updateProgress();
      }
    };

    const handlePointerEnd = () => {
      if (!isDrawingRef.current) return;
      isDrawingRef.current = false;
      lastPointRef.current = null;
      updateProgress();
    };

    return (
      <div
        className={cn(
          "relative inline-flex flex-col items-center gap-3 select-none",
          disabled && "opacity-60",
          className
        )}
      >
        <div
          style={{
            width,
            height,
            ...(variant === "lottery-ticket"
              ? {
                  WebkitMaskImage:
                    "radial-gradient(circle at 0 50%, transparent 11px, black 11.5px), radial-gradient(circle at 100% 50%, transparent 11px, black 11.5px)",
                  WebkitMaskComposite: "source-in",
                  maskImage:
                    "radial-gradient(circle at 0 50%, transparent 11px, black 11.5px), radial-gradient(circle at 100% 50%, transparent 11px, black 11.5px)",
                  maskComposite: "intersect",
                }
              : undefined),
          }}
          className="relative max-w-full overflow-hidden rounded-[24px] border border-black/10 dark:border-white/15 bg-white dark:bg-zinc-950 shadow-xl"
        >
          {/* Revealed content underneath */}
          <div className="flex h-full w-full items-center justify-center p-4">
            {children}
          </div>

          {/* Scratchable Foil Canvas */}
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            aria-label={coverText || "Scratch card surface"}
            role="img"
            style={{ touchAction: "none" }}
            className={cn(
              "absolute inset-0 h-full w-full transition-opacity duration-500",
              disabled ? "cursor-not-allowed" : "cursor-crosshair",
              isCompleted ? "pointer-events-none opacity-0" : "opacity-100"
            )}
          />

          {/* Optional live progress badge */}
          {showProgress && hasScratched && !isCompleted && (
            <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-black/65 px-2.5 py-0.5 text-[11px] font-mono font-semibold text-white backdrop-blur-md">
              {progress}%
            </span>
          )}

          {/* Keyboard-accessible reveal button when not yet completed */}
          {!isCompleted && !disabled && (
            <button
              type="button"
              onClick={completeReveal}
              className="sr-only focus:not-sr-only focus:absolute focus:bottom-3 focus:left-1/2 focus:-translate-x-1/2 focus:z-20 focus:rounded-full focus:bg-zinc-900 focus:px-3 focus:py-1.5 focus:text-xs focus:font-medium focus:text-white"
            >
              Reveal reward
            </button>
          )}
        </div>

        {/* Reset / Status Bar */}
        {showReset && (hasScratched || isCompleted) && (
          <div className="flex items-center gap-2">
            {isCompleted && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                <Sparkles className="h-3 w-3" />
                Revealed
              </span>
            )}
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-zinc-900/80 px-3 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          </div>
        )}
      </div>
    );
  }
);
