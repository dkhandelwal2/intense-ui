"use client";

import React, { useCallback, useId, useRef } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { RadialArcSliderProps } from "./types";
import { hexToHsl, hslToHex } from "./color-utils";

const ARC_START_DEG = -40;
const ARC_END_DEG = 40;
const TRACK_WIDTH = 12;

function degToPoint(cx: number, cy: number, r: number, deg: number) {
  const rad = (deg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

export function RadialArcSlider({
  activeHex,
  outerRadius,
  onChange,
  onLightnessChange,
  className,
}: RadialArcSliderProps) {
  const gradientId = useId();
  const svgRef = useRef<SVGSVGElement>(null);
  const draggingRef = useRef(false);

  const arcRadius = outerRadius + 22;
  const viewSize = (arcRadius + 26) * 2;
  const center = viewSize / 2;

  const { h, s, l } = hexToHsl(activeHex);
  const pureHueHex = hslToHex(h, Math.max(s, 75), 52);

  // Top of arc = white (l=96), bottom of arc = black (l=4)
  const ratio = Math.max(0, Math.min(1, (96 - l) / 92));
  const thumbDeg = ARC_START_DEG + ratio * (ARC_END_DEG - ARC_START_DEG);

  const startPt = degToPoint(center, center, arcRadius, ARC_START_DEG);
  const endPt = degToPoint(center, center, arcRadius, ARC_END_DEG);
  const thumbPt = degToPoint(center, center, arcRadius, thumbDeg);

  const arcPath = `M ${startPt.x} ${startPt.y} A ${arcRadius} ${arcRadius} 0 0 1 ${endPt.x} ${endPt.y}`;

  const updateFromPointer = useCallback(
    (clientX: number, clientY: number) => {
      const svg = svgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      const scaleX = viewSize / rect.width;
      const scaleY = viewSize / rect.height;
      const px = (clientX - rect.left) * scaleX - center;
      const py = (clientY - rect.top) * scaleY - center;
      const deg = (Math.atan2(py, px) * 180) / Math.PI;
      const clamped = Math.max(ARC_START_DEG, Math.min(ARC_END_DEG, deg));
      const nextRatio = (clamped - ARC_START_DEG) / (ARC_END_DEG - ARC_START_DEG);
      const nextLightness = Math.round(96 - nextRatio * 92);
      onLightnessChange?.(nextLightness);
      onChange(hslToHex(h, Math.max(s, 65), nextLightness));
    },
    [center, h, onChange, onLightnessChange, s, viewSize]
  );

  const handlePointerDown = (e: React.PointerEvent<SVGPathElement | SVGCircleElement>) => {
    e.stopPropagation();
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromPointer(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGPathElement | SVGCircleElement>) => {
    if (!draggingRef.current) return;
    e.stopPropagation();
    updateFromPointer(e.clientX, e.clientY);
  };

  const handlePointerUp = (e: React.PointerEvent<SVGPathElement | SVGCircleElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -24, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: -24, scale: 0.9 }}
      transition={{ type: "spring", stiffness: 360, damping: 28, mass: 0.7 }}
      className={cn("pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10", className)}
      style={{ width: viewSize, height: viewSize }}
    >
      <svg
        ref={svgRef}
        viewBox={`0 0 ${viewSize} ${viewSize}`}
        className="w-full h-full overflow-visible"
        role="slider"
        aria-label="Adjust color lightness"
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={l}
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor={pureHueHex} />
            <stop offset="100%" stopColor="#0A0A0A" />
          </linearGradient>
          <filter id={`${gradientId}-shadow`} x="-40%" y="-40%" width="180%" height="180%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000000" floodOpacity="0.16" />
          </filter>
        </defs>

        {/* Subtle outer track halo */}
        <path
          d={arcPath}
          fill="none"
          stroke="currentColor"
          strokeWidth={TRACK_WIDTH + 6}
          strokeLinecap="round"
          className="text-white dark:text-zinc-900 pointer-events-auto cursor-pointer"
          filter={`url(#${gradientId}-shadow)`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
        />

        {/* Luminance gradient arc */}
        <path
          d={arcPath}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={TRACK_WIDTH}
          strokeLinecap="round"
          className="pointer-events-auto cursor-pointer"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
        />

        {/* Draggable thumb */}
        <circle
          cx={thumbPt.x}
          cy={thumbPt.y}
          r={10}
          fill={activeHex}
          stroke="#FFFFFF"
          strokeWidth={3}
          filter={`url(#${gradientId}-shadow)`}
          className="pointer-events-auto cursor-grab active:cursor-grabbing"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
        />
      </svg>
    </motion.div>
  );
}
