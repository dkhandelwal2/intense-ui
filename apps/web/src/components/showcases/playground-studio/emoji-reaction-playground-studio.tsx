"use client";

import React from "react";
import { Maximize2, Sparkles, Sliders } from "lucide-react";
import { PlaygroundStudio, PlaygroundStudioStepData } from "./core";
import {
  EmojiReactionCustomProps,
  DEFAULT_EMOJI_REACTION_PROPS,
} from "@/components/showcases/emoji-reaction/types";
import { EmojiReactionPreview } from "@/components/showcases/emoji-reaction/emoji-reaction-preview";

export interface EmojiReactionPlaygroundStudioProps {
  customProps: EmojiReactionCustomProps;
  onChange: React.Dispatch<React.SetStateAction<EmojiReactionCustomProps>>;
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

const SIZE_OPTIONS = [
  { id: "sm" as const, label: "Small (sm)", badge: "SM", spec: "Compact reaction bar & 18px burst" },
  { id: "md" as const, label: "Medium (md)", badge: "MD", spec: "Balanced bar & 26px 3D particles" },
  { id: "lg" as const, label: "Large (lg)", badge: "LG", spec: "Prominent 34px 3D reaction stream" },
  { id: "xl" as const, label: "Extra Large (xl)", badge: "XL", spec: "Hero 44px 3D confetti burst" },
];

const SPREAD_OPTIONS = [
  { count: 6, label: "Subtle (6×)", badge: "6", spec: "Light 6-emoji spread" },
  { count: 12, label: "Standard (12×)", badge: "12", spec: "Balanced 12-emoji 3D burst" },
  { count: 20, label: "Party (20×)", badge: "20", spec: "Dense 20-emoji shower" },
  { count: 32, label: "Supernova (32×)", badge: "32", spec: "Massive 32-emoji 3D explosion" },
];

const VARIANT_OPTIONS = [
  { id: "bar" as const, label: "Inline Bar", badge: "BAR", spec: "Always-visible reaction toolbar" },
  { id: "trigger" as const, label: "Trigger Button", badge: "POP", spec: "Compact pill that opens reaction bar" },
];

export function EmojiReactionPlaygroundStudio({
  customProps,
  onChange,
  className,
  hidePreview = false,
  onViewCode,
}: EmojiReactionPlaygroundStudioProps) {
  const steps: PlaygroundStudioStepData[] = [
    {
      id: "size",
      titleLine1: "Emoji",
      titleLine2: "size",
      categoryTag: "01 / 03",
      colorGradient: "bg-gradient-to-br from-[#EC4899] via-[#DB2777] to-[#BE185D]",
      icon: <Maximize2 className="w-3.5 h-3.5" />,
      headerTitle: "Emoji Size & Mode",
      headerSubtitle: "sm, md, lg, xl scale & trigger style",
      headerEmoji: "😍",
      rows: [
        ...SIZE_OPTIONS.map((s) => ({
          id: `size-${s.id}`,
          label: s.label,
          spec: s.spec,
          thumbnail: <BadgeThumb text={s.badge} />,
          isSelected: customProps.emojiSize === s.id,
          onSelect: () => onChange((prev) => ({ ...prev, emojiSize: s.id })),
        })),
        ...VARIANT_OPTIONS.map((v) => ({
          id: `variant-${v.id}`,
          label: v.label,
          spec: v.spec,
          thumbnail: <BadgeThumb text={v.badge} />,
          isSelected: customProps.variant === v.id,
          onSelect: () => onChange((prev) => ({ ...prev, variant: v.id })),
        })),
      ],
    },
    {
      id: "spread",
      titleLine1: "Spread",
      titleLine2: "count",
      categoryTag: "02 / 03",
      colorGradient: "bg-gradient-to-br from-[#F59E0B] via-[#D97706] to-[#B45309]",
      icon: <Sparkles className="w-3.5 h-3.5" />,
      headerTitle: "3D Spread Count",
      headerSubtitle: "number of 3D particles per burst",
      headerEmoji: "🎉",
      rows: SPREAD_OPTIONS.map((sp) => ({
        id: `spread-${sp.count}`,
        label: sp.label,
        spec: sp.spec,
        thumbnail: <BadgeThumb text={sp.badge} />,
        isSelected: customProps.spreadCount === sp.count,
        onSelect: () => onChange((prev) => ({ ...prev, spreadCount: sp.count })),
      })),
    },
    {
      id: "effects",
      titleLine1: "3D &",
      titleLine2: "bundle",
      categoryTag: "03 / 03",
      colorGradient: "bg-gradient-to-br from-[#6366F1] via-[#4F46E5] to-[#4338CA]",
      icon: <Sliders className="w-3.5 h-3.5" />,
      headerTitle: "3D Effects & Bundle",
      headerSubtitle: "perspective tumble, emoji bundle & counts",
      headerEmoji: "🧊",
      rows: [
        {
          id: "toggle-3d",
          label: "3D Perspective Tumble",
          spec: "rotateX, rotateY & Z-depth while spreading",
          thumbnail: <BadgeThumb text="3D" />,
          actionType: "toggle",
          toggleChecked: customProps.enable3D,
          onToggleChange: (checked) =>
            onChange((prev) => ({ ...prev, enable3D: checked })),
          onSelect: () =>
            onChange((prev) => ({ ...prev, enable3D: !prev.enable3D })),
        },
        {
          id: "toggle-bundle",
          label: "Full Emoji Bundle (+)",
          spec: "Searchable categorized emoji picker",
          thumbnail: <BadgeThumb text="+" />,
          actionType: "toggle",
          toggleChecked: customProps.showBundlePicker,
          onToggleChange: (checked) =>
            onChange((prev) => ({ ...prev, showBundlePicker: checked })),
          onSelect: () =>
            onChange((prev) => ({
              ...prev,
              showBundlePicker: !prev.showBundlePicker,
            })),
        },
        {
          id: "toggle-counts",
          label: "Reaction Counter Pills",
          spec: "Display live reaction totals below bar",
          thumbnail: <BadgeThumb text="#" />,
          actionType: "toggle",
          toggleChecked: customProps.showCounts,
          onToggleChange: (checked) =>
            onChange((prev) => ({ ...prev, showCounts: checked })),
          onSelect: () =>
            onChange((prev) => ({ ...prev, showCounts: !prev.showCounts })),
        },
      ],
    },
  ];

  return (
    <PlaygroundStudio
      steps={steps}
      preview={
        <EmojiReactionPreview customProps={customProps} isCustomizing />
      }
      onReset={() => onChange(DEFAULT_EMOJI_REACTION_PROPS)}
      onViewCode={onViewCode}
      hidePreview={hidePreview}
      className={className}
    />
  );
}
