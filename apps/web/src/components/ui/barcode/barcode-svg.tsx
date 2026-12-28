"use client";

import React, { useEffect, useId, useMemo, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import type { BarcodeSVGProps } from "./types";
import { encodeBarcode, binaryToSvgPath } from "./encoders";
import { QrColorPicker, resolveQrColor } from "./qr-color-picker";

export type { BarcodeSVGProps } from "./types";
export { DEFAULT_QR_COLOR_PALETTE, QrColorPicker } from "./qr-color-picker";

export function BarcodeSVG({
  value,
  format = "code128",
  barWidth = 2,
  height = 80,
  size,
  color = "currentColor",
  textColor,
  background = "transparent",
  showText = true,
  copyable = false,
  downloadable = false,
  dotStyle = "square",
  centerIcon,
  enableColorPicker = false,
  colorPalette,
  onColorChange,
  className,
  ...props
}: BarcodeSVGProps) {
  const reactId = useId().replace(/:/g, "");
  const gradientId = `qr-rad-${reactId}`;
  const clipId = `qr-clip-${reactId}`;
  const glowId = `qr-glow-${reactId}`;
  const [copied, setCopied] = useState(false);
  const [pickedColor, setPickedColor] = useState<string | null>(null);
  const [waveTick, setWaveTick] = useState(0);
  const svgRef = useRef<SVGSVGElement>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activePickerColor =
    pickedColor ?? (color && color !== "currentColor" ? color : "");
  const resolvedPickedColor = pickedColor ? resolveQrColor(pickedColor) : null;

  const handlePickColor = (nextColor: string) => {
    setPickedColor(nextColor);
    setWaveTick((prev) => prev + 1);
    onColorChange?.(nextColor);
  };

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);
  const encoded = useMemo(() => encodeBarcode(format, value), [format, value]);

  const { pathData, svgWidth, svgHeight, badgeDim } = useMemo(() => {
    if (!encoded.valid) return { pathData: "", svgWidth: 0, svgHeight: 0, badgeDim: null };

    if (encoded.is2D && encoded.matrix) {
      const matrix = encoded.matrix;
      const n = matrix.length;
      const dim = size || (height > 100 ? height : 140);
      const pad = dim <= 60 ? 2 : 8;
      const m = (dim - pad * 2) / n;
      const clearRadius = centerIcon ? Math.floor(n * 0.15) : 0;
      const centerCoord = (n - 1) / 2;
      let path = "";

      const total = n * n;
      for (let idx = 0; idx < total; idx++) {
        const r = Math.floor(idx / n);
        const c = idx % n;
        if (!matrix[r][c]) continue;
        if (clearRadius > 0 && Math.abs(r - centerCoord) <= clearRadius && Math.abs(c - centerCoord) <= clearRadius) {
          continue;
        }
        const x = pad + c * m;
        const y = pad + r * m;
        if (dotStyle === "dots") {
          const cx = x + m / 2;
          const cy = y + m / 2;
          const rad = m * 0.42;
          path += `M${cx},${cy} m-${rad},0 a${rad},${rad} 0 1,0 ${rad * 2},0 a${rad},${rad} 0 1,0 -${rad * 2},0 `;
        } else if (dotStyle === "rounded") {
          const rad = m * 0.3;
          path += `M${x + rad},${y} h${m - rad * 2} q${rad},0 ${rad},${rad} v${m - rad * 2} q0,${rad} -${rad},${rad} h-${m - rad * 2} q-${rad},0 -${rad},-${rad} v-${m - rad * 2} q0,-${rad} ${rad},-${rad}Z `;
        } else {
          path += `M${x},${y}h${m}v${m}h-${m}Z `;
        }
      }
      const bSize = Math.round(dim * 0.185);
      return { pathData: path, svgWidth: dim, svgHeight: dim, badgeDim: { size: bSize, pos: Math.round((dim - bSize) / 2) } };
    }

    const path = binaryToSvgPath(encoded.binary, barWidth, height);
    return { pathData: path, svgWidth: encoded.binary.length * barWidth, svgHeight: height, badgeDim: null };
  }, [encoded, barWidth, height, size, dotStyle, centerIcon]);

  const handleCopy = () => {
    if (!value) return;
    navigator.clipboard?.writeText(value);
    setCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => {
      setCopied(false);
      copyTimerRef.current = null;
    }, 2000);
  };

  const handleDownload = () => {
    if (!svgRef.current) return;
    let s = new XMLSerializer().serializeToString(svgRef.current);
    if (!s.includes('xmlns="http://www.w3.org/2000/svg"')) s = s.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
    s = s.replace(/fill="currentColor"/g, 'fill="#09090b"');
    const blob = new Blob([s], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `barcode-${encoded.is2D ? (centerIcon ? "qr-logo" : "qr") : "1d"}-${value || "code"}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!encoded.valid) {
    return (
      <div className={cn("p-4 rounded-xl border border-red-500/20 bg-red-500/5 text-xs text-red-400 font-mono text-center", className)}>
        {encoded.error || "Invalid barcode input"}
      </div>
    );
  }

  return (
    <div className={cn("group relative inline-flex flex-col items-center select-none", className)} {...props}>
      {(copyable || downloadable) && (
        <div className="absolute -top-3 -right-3 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg p-0.5 shadow-md z-10">
          {copyable && (
            <button
              type="button"
              onClick={handleCopy}
              className="p-1.5 rounded text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              title="Copy code"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          )}
          {downloadable && (
            <button
              type="button"
              onClick={handleDownload}
              className="p-1.5 rounded text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              title="Download SVG"
            >
              <Download className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}

      <div className="relative inline-flex items-center justify-center">
        <svg
          ref={svgRef}
          width={svgWidth}
          height={svgHeight}
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          style={{ background, shapeRendering: dotStyle === "square" ? "crispEdges" : "auto" }}
          className="max-w-full h-auto overflow-visible"
          aria-label={`Barcode: ${value}`}
        >
          {background && background !== "transparent" && (
            <rect width="100%" height="100%" fill={background} rx={8} />
          )}
          {encoded.is2D && resolvedPickedColor && (
            <defs>
              <radialGradient id={gradientId} cx="50%" cy="50%" r="76%">
                <stop offset="0%" stopColor="currentColor" />
                <stop offset="48%" stopColor="currentColor" />
                <stop offset="100%" stopColor={resolvedPickedColor} stopOpacity="0.92" />
              </radialGradient>
              <clipPath id={clipId}>
                <path d={pathData} />
              </clipPath>
              <filter id={glowId} x="-35%" y="-35%" width="170%" height="170%">
                <feGaussianBlur stdDeviation="4.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
          )}
          <path
            d={pathData}
            fill={encoded.is2D && resolvedPickedColor ? `url(#${gradientId})` : color}
          />
          {encoded.is2D && resolvedPickedColor && waveTick > 0 && (
            <g className="pointer-events-none">
              {/* Soft outer neon bloom wave radiating behind/across modules */}
              <motion.circle
                key={`bloom-${waveTick}`}
                cx={svgWidth / 2}
                cy={svgHeight / 2}
                fill="none"
                stroke={resolvedPickedColor}
                filter={`url(#${glowId})`}
                initial={{ r: 2, strokeWidth: 18, opacity: 0.75 }}
                animate={{ r: svgWidth * 0.78, strokeWidth: 10, opacity: 0 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Bright white-hot core ring clipped directly onto QR modules */}
              <motion.circle
                key={`core-${waveTick}`}
                cx={svgWidth / 2}
                cy={svgHeight / 2}
                fill="none"
                stroke="#ffffff"
                clipPath={`url(#${clipId})`}
                initial={{ r: 2, strokeWidth: 10, opacity: 0.95 }}
                animate={{ r: svgWidth * 0.78, strokeWidth: 4, opacity: 0 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Saturated color wavefront clipped onto QR modules */}
              <motion.circle
                key={`wave-${waveTick}`}
                cx={svgWidth / 2}
                cy={svgHeight / 2}
                fill="none"
                stroke={resolvedPickedColor}
                clipPath={`url(#${clipId})`}
                initial={{ r: 0, strokeWidth: 22, opacity: 0.85 }}
                animate={{ r: svgWidth * 0.78, strokeWidth: 8, opacity: 0 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              />
            </g>
          )}
          {centerIcon && encoded.is2D && badgeDim && (
            <g className="qr-center-icon" transform={`translate(${badgeDim.pos}, ${badgeDim.pos})`}>
              {typeof centerIcon === "string" ? (
                <image href={centerIcon} width={badgeDim.size} height={badgeDim.size} preserveAspectRatio="xMidYMid meet" />
              ) : React.isValidElement(centerIcon) ? (
                typeof centerIcon.type === "string" && centerIcon.type !== "svg" ? (
                  <foreignObject width={badgeDim.size} height={badgeDim.size}>
                    <div className="w-full h-full flex items-center justify-center">
                      {centerIcon}
                    </div>
                  </foreignObject>
                ) : (
                  (() => {
                    const iconEl = centerIcon as React.ReactElement<{
                      width?: number | string;
                      height?: number | string;
                      size?: number | string;
                      className?: string;
                      style?: React.CSSProperties;
                    }>;
                    return React.cloneElement(iconEl, {
                      width: badgeDim.size,
                      height: badgeDim.size,
                      size: badgeDim.size,
                      className: (iconEl.props?.className || "").replace(/\b([wh]|size)-\S+/g, "").trim(),
                      style: {
                        ...(iconEl.props?.style || {}),
                        width: badgeDim.size,
                        height: badgeDim.size,
                      },
                    });
                  })()
                )
              ) : (
                <foreignObject width={badgeDim.size} height={badgeDim.size}>
                  {centerIcon}
                </foreignObject>
              )}
            </g>
          )}
        </svg>
      </div>

      {enableColorPicker && encoded.is2D && (
        <div className="mt-2.5 flex items-center justify-center w-full">
          <QrColorPicker
            value={activePickerColor}
            palette={colorPalette}
            onChange={handlePickColor}
            onClear={() => setPickedColor(null)}
          />
        </div>
      )}

      {showText && (
        <span
          className={cn(
            "font-mono text-xs mt-2 select-text font-medium text-center max-w-[260px] truncate px-1",
            encoded.is2D || (encoded.text && encoded.text.length > 14)
              ? "tracking-normal"
              : "tracking-[0.25em]",
            !textColor && (!color || color === "currentColor") ? "text-foreground/80" : ""
          )}
          style={{ color: textColor || (color && color !== "currentColor" ? color : undefined) }}
        >
          {encoded.text}
        </span>
      )}
    </div>
  );
}
