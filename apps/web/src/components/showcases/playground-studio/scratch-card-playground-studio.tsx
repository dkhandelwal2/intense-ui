"use client";

import React from "react";
import { Brush, Maximize2, Sparkles } from "lucide-react";
import { PlaygroundStudio, PlaygroundStudioStepData } from "./core";
import {
  ScratchCardCustomProps,
  DEFAULT_SCRATCH_CARD_PROPS,
} from "@/components/showcases/scratch-card/types";
import { ScratchCardPreview } from "@/components/showcases/scratch-card/scratch-card-preview";

export interface ScratchCardPlaygroundStudioProps {
  customProps: ScratchCardCustomProps;
  onChange: React.Dispatch<React.SetStateAction<ScratchCardCustomProps>>;
  className?: string;
  hidePreview?: boolean;
  onViewCode?: () => void;
}

function BadgeThumb({ text }: { text: string }) {
  return (
    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-[10px] font-bold tracking-tight text-white dark:bg-zinc-800">
      {text}
    </span>
  );
}

const VARIANT_OPTIONS = [
  { id: "gift-ribbon" as const, label: "Gift Ribbon", badge: "GF", spec: "Satin ribbon & bow gift card" },
  { id: "lottery-ticket" as const, label: "Lottery Ticket", badge: "TK", spec: "Perforated stub & diamond foil" },
  { id: "holographic" as const, label: "Holographic", badge: "HG", spec: "Iridescent prism & star sparkles" },
  { id: "classic" as const, label: "Classic Foil", badge: "CL", spec: "Clean brushed metallic surface" },
];

const FOIL_OPTIONS = [
  { id: "silver" as const, label: "Silver Foil", badge: "AG", spec: "Classic brushed metallic silver" },
  { id: "gold" as const, label: "Gold Ticket", badge: "AU", spec: "Warm golden reward foil" },
  { id: "obsidian" as const, label: "Obsidian Dark", badge: "OB", spec: "Stealth dark carbon coating" },
  { id: "theme" as const, label: "Theme Gradient", badge: "TH", spec: "Matches active theme accent" },
];

const BRUSH_OPTIONS = [
  { size: 18, label: "Fine Brush (18px)", badge: "18", spec: "Detailed scratch nib" },
  { size: 28, label: "Standard Brush (28px)", badge: "28", spec: "Balanced coin-sized stroke" },
  { size: 42, label: "Wide Brush (42px)", badge: "42", spec: "Fast broad clear" },
];

const SIZE_OPTIONS = [
  { width: 280, height: 170, label: "Compact (280×170)", badge: "SM", spec: "Pocket voucher card" },
  { width: 320, height: 200, label: "Standard (320×200)", badge: "MD", spec: "Default gift card ratio" },
  { width: 380, height: 220, label: "Wide (380×220)", badge: "LG", spec: "Spacious reveal banner" },
];

export function ScratchCardPlaygroundStudio({
  customProps,
  onChange,
  className,
  hidePreview = false,
  onViewCode,
}: ScratchCardPlaygroundStudioProps) {
  const steps: PlaygroundStudioStepData[] = [
    {
      id: "foil",
      titleLine1: "Style &",
      titleLine2: "foil",
      categoryTag: "01 / 03",
      colorGradient: "bg-gradient-to-br from-[#F59E0B] via-[#D97706] to-[#B45309]",
      icon: <Sparkles className="w-3.5 h-3.5" />,
      headerTitle: "Card Style & Foil",
      headerSubtitle: "gift ribbon, ticket stub, holographic, or classic",
      headerEmoji: "🎁",
      rows: [
        ...VARIANT_OPTIONS.map((v) => ({
          id: `variant-${v.id}`,
          label: v.label,
          spec: v.spec,
          thumbnail: <BadgeThumb text={v.badge} />,
          isSelected: customProps.variant === v.id,
          onSelect: () => onChange((prev) => ({ ...prev, variant: v.id })),
        })),
        ...FOIL_OPTIONS.map((f) => ({
          id: `foil-${f.id}`,
          label: f.label,
          spec: f.spec,
          thumbnail: <BadgeThumb text={f.badge} />,
          isSelected: customProps.foilPreset === f.id,
          onSelect: () => onChange((prev) => ({ ...prev, foilPreset: f.id })),
        })),
      ],
    },
    {
      id: "brush",
      titleLine1: "Brush &",
      titleLine2: "HUD",
      categoryTag: "02 / 03",
      colorGradient: "bg-gradient-to-br from-[#EC4899] via-[#DB2777] to-[#BE185D]",
      icon: <Brush className="w-3.5 h-3.5" />,
      headerTitle: "Brush & Controls",
      headerSubtitle: "eraser size, progress badge & reset",
      headerEmoji: "🖌️",
      rows: [
        ...BRUSH_OPTIONS.map((b) => ({
          id: `brush-${b.size}`,
          label: b.label,
          spec: b.spec,
          thumbnail: <BadgeThumb text={b.badge} />,
          isSelected: customProps.brushSize === b.size,
          onSelect: () => onChange((prev) => ({ ...prev, brushSize: b.size })),
        })),
        {
          id: "toggle-progress",
          label: "Progress Badge",
          spec: "Show live scratched percentage",
          thumbnail: <BadgeThumb text="%" />,
          actionType: "toggle",
          toggleChecked: customProps.showProgress,
          onSelect: () =>
            onChange((prev) => ({ ...prev, showProgress: !prev.showProgress })),
          onToggleChange: (checked) =>
            onChange((prev) => ({ ...prev, showProgress: checked })),
        },
        {
          id: "toggle-reset",
          label: "Reset Button",
          spec: "Show reset control after scratching",
          thumbnail: <BadgeThumb text="RST" />,
          actionType: "toggle",
          toggleChecked: customProps.showReset,
          onSelect: () =>
            onChange((prev) => ({ ...prev, showReset: !prev.showReset })),
          onToggleChange: (checked) =>
            onChange((prev) => ({ ...prev, showReset: checked })),
        },
      ],
    },
    {
      id: "size",
      titleLine1: "Card",
      titleLine2: "scale",
      categoryTag: "03 / 03",
      colorGradient: "bg-gradient-to-br from-[#6366F1] via-[#4F46E5] to-[#4338CA]",
      icon: <Maximize2 className="w-3.5 h-3.5" />,
      headerTitle: "Card Dimensions",
      headerSubtitle: "width and height proportions",
      headerEmoji: "📐",
      rows: SIZE_OPTIONS.map((s) => ({
        id: `size-${s.width}`,
        label: s.label,
        spec: s.spec,
        thumbnail: <BadgeThumb text={s.badge} />,
        isSelected: customProps.width === s.width && customProps.height === s.height,
        onSelect: () =>
          onChange((prev) => ({ ...prev, width: s.width, height: s.height })),
      })),
    },
  ];

  return (
    <PlaygroundStudio
      steps={steps}
      onReset={() => onChange(DEFAULT_SCRATCH_CARD_PROPS)}
      onViewCode={onViewCode}
      hidePreview={hidePreview}
      className={className}
      preview={
        <div className="w-full h-full flex items-center justify-center p-3">
          <ScratchCardPreview customProps={customProps} isCustomizing={true} />
        </div>
      }
    />
  );
}
