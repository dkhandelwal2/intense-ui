"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Copy, MapPin, Navigation2, Radio } from "lucide-react";
import { toast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";
import { EXTERNAL_LINKS } from "@/config/links";
import { BarcodeSVG, DEFAULT_QR_COLOR_PALETTE } from "../barcode-svg";
import type { LocationCardBarcodeProps } from "../types";
import {
  GpsBeaconPin,
  LocationStreetGrid,
  LocationTrafficVehicles,
} from "@/assets/svg";

export { GpsBeaconPin, LocationStreetGrid, LocationTrafficVehicles } from "@/assets/svg";
export type { LocationCardBarcodeProps } from "../types";

export function LocationCardBarcode({
  value,
  format = "qr",
  dotStyle = "dots",
  size = 148,
  color,
  accentColor,
  copyable = true,
  downloadable = true,
  enableColorPicker = false,
  colorPalette,
  onColorChange,
  centerIcon,
  headerIcon,
  metadata,
  className,
  ...props
}: LocationCardBarcodeProps) {
  const [copied, setCopied] = useState(false);
  const [pickerAccent, setPickerAccent] = useState<string | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const title = metadata?.title || metadata?.place || "BROOKLYN";
  const subtitle = metadata?.subtitle || metadata?.address || "New York, NY";
  const coordinates = metadata?.coordinates || "40.6782° N, 73.9442° W";
  const badge = metadata?.badge || "GPS CHECK-IN";
  const accent =
    pickerAccent ||
    accentColor ||
    color ||
    metadata?.accentColor ||
    metadata?.color ||
    "#38bdf8";

  const defaultCenterIcon = <GpsBeaconPin accent={accent} size={34} />;
  const activeCenterIcon =
    centerIcon !== undefined
      ? centerIcon
      : metadata?.logo !== undefined
        ? metadata.logo
        : defaultCenterIcon;

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (typeof navigator === "undefined" || !navigator.clipboard) return;
    navigator.clipboard.writeText(coordinates || value);
    setCopied(true);
    toast.success("Coordinates copied!", {
      description: coordinates || value,
    });
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => {
      setCopied(false);
      copyTimerRef.current = null;
    }, 2000);
  };

  const handleOpenMaps = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (typeof window === "undefined") return;
    const target = coordinates || value;
    const url = target.startsWith("http")
      ? target
      : EXTERNAL_LINKS.getGoogleMapsUrl(target);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      style={{ "--loc-accent": accent } as React.CSSProperties}
      className={cn(
        "group/card relative w-full max-w-[320px] rounded-[28px] bg-gradient-to-b from-white via-zinc-50/95 to-zinc-100/80 dark:from-[#12141a] dark:via-[#0d0f14] dark:to-[#08090c] ring-1 ring-black/[0.08] dark:ring-white/[0.09] text-zinc-900 dark:text-white p-5 flex flex-col font-sans overflow-hidden transition-all duration-300 shadow-[0_24px_56px_-18px_rgba(0,0,0,0.12)] dark:shadow-[0_28px_70px_-16px_rgba(0,0,0,0.75)] select-none",
        className
      )}
      {...props}
    >
      {/* Subtle Top Specular Edge & Radial Glow (GPU-free, no blur filter) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 h-44 w-64 rounded-full opacity-25 dark:opacity-35"
        style={{
          background:
            "radial-gradient(ellipse at center, var(--loc-accent) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px opacity-50"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--loc-accent), transparent)",
        }}
      />

      {/* Live City Street Grid & Traffic Layer */}
      <LocationStreetGrid accent="var(--loc-accent)" />
      <LocationTrafficVehicles accent="var(--loc-accent)" />

      {/* Minimal Header */}
      <div className="relative z-10 flex w-full items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
            style={{
              backgroundColor: "color-mix(in srgb, var(--loc-accent) 14%, transparent)",
            }}
          >
            {headerIcon || (
              <Radio className="h-3.5 w-3.5" style={{ color: "var(--loc-accent)" }} />
            )}
          </span>
          <span className="truncate font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-600 dark:text-zinc-300">
            {badge}
          </span>
        </div>

        <span
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-wider"
          style={{
            backgroundColor: "color-mix(in srgb, var(--loc-accent) 14%, transparent)",
            color: "var(--loc-accent)",
          }}
        >
          <span
            className="h-1.5 w-1.5 rounded-full animate-pulse"
            style={{ backgroundColor: "var(--loc-accent)" }}
          />
          Live
        </span>
      </div>

      {/* Frosted Viewfinder QR Stage */}
      <div className="relative z-10 my-4 flex items-center justify-center self-center rounded-[22px] bg-white/95 p-4 ring-1 ring-black/[0.06] shadow-[0_12px_32px_-12px_rgba(0,0,0,0.12)] backdrop-blur-md dark:bg-[#0c0e13]/88 dark:ring-white/[0.1] dark:shadow-[0_18px_40px_-14px_rgba(0,0,0,0.8)]">
        {/* Crisp Minimal Corner Markers */}
        {(
          [
            "top-2 left-2 border-t-[1.5px] border-l-[1.5px] rounded-tl-[4px]",
            "top-2 right-2 border-t-[1.5px] border-r-[1.5px] rounded-tr-[4px]",
            "bottom-2 left-2 border-b-[1.5px] border-l-[1.5px] rounded-bl-[4px]",
            "bottom-2 right-2 border-b-[1.5px] border-r-[1.5px] rounded-br-[4px]",
          ] as const
        ).map((cornerClass, idx) => (
          <span
            key={idx}
            aria-hidden="true"
            className={cn("pointer-events-none absolute h-2.5 w-2.5 opacity-60", cornerClass)}
            style={{ borderColor: "var(--loc-accent)" }}
          />
        ))}

        <div className="relative z-10 text-zinc-900 dark:text-white">
          <BarcodeSVG
            value={value}
            format={format}
            size={size}
            dotStyle={dotStyle}
            color={pickerAccent || color || "currentColor"}
            centerIcon={activeCenterIcon}
            showText={false}
            copyable={copyable}
            downloadable={downloadable}
            enableColorPicker={enableColorPicker}
            colorPalette={colorPalette ?? DEFAULT_QR_COLOR_PALETTE}
            onColorChange={(hex) => {
              setPickerAccent(hex);
              onColorChange?.(hex);
            }}
          />
        </div>
      </div>

      {/* Readable Location & Full Coordinates */}
      <div className="relative z-10 flex w-full flex-col gap-3 rounded-2xl bg-white/80 p-3.5 ring-1 ring-black/[0.05] backdrop-blur-md dark:bg-white/[0.045] dark:ring-white/[0.08]">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <h3 className="text-[15px] font-bold tracking-tight text-zinc-950 dark:text-white uppercase leading-tight truncate">
              {title}
            </h3>
            {subtitle && (
              <p className="mt-0.5 flex items-center gap-1 text-[11px] font-medium text-zinc-500 dark:text-zinc-400 truncate">
                <MapPin className="h-3 w-3 shrink-0" style={{ color: "var(--loc-accent)" }} />
                <span className="truncate">{subtitle}</span>
              </p>
            )}
          </div>
          <span className="shrink-0 rounded-md bg-black/[0.05] px-1.5 py-0.5 font-mono text-[9.5px] font-medium text-zinc-600 dark:bg-white/[0.07] dark:text-zinc-300">
            GPS
          </span>
        </div>

        {/* Full unclipped coordinates line */}
        <p className="font-mono text-[11.5px] font-medium tracking-tight text-zinc-700 dark:text-zinc-200 tabular-nums">
          {coordinates}
        </p>

        {/* Balanced Action Row */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-zinc-200/75 text-[11.5px] font-semibold text-zinc-800 transition-all hover:bg-zinc-200 active:scale-[0.97] dark:bg-white/[0.08] dark:text-zinc-100 dark:hover:bg-white/[0.14]"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5 opacity-75" />
            )}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>

          <button
            type="button"
            onClick={handleOpenMaps}
            className="inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-full text-[11.5px] font-semibold text-zinc-950 transition-all hover:brightness-105 active:scale-[0.97]"
            style={{ backgroundColor: "var(--loc-accent)" }}
          >
            <Navigation2 className="h-3.5 w-3.5 fill-current" />
            <span>Open Maps</span>
          </button>
        </div>
      </div>
    </div>
  );
}
