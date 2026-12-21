"use client";

import React, { memo, useCallback, useMemo } from "react";
import { Eye, Palette, Timer } from "lucide-react";
import { PlaygroundStudio, type PlaygroundStudioStepData } from "./core";
import {
  DEFAULT_REVEAL_COPY_PROPS,
  type RevealCopyCustomProps,
} from "@/components/showcases/reveal-copy/types";
import { RevealCopyPreview } from "@/components/showcases/reveal-copy/reveal-copy-preview";
import { ACCENT_TOKENS } from "@/components/ui/reveal-copy";
import {
  REVEAL_COPY_ACCENT_OPTIONS,
  REVEAL_COPY_DURATION_OPTIONS,
  REVEAL_COPY_MASK_CHAR_OPTIONS,
  REVEAL_COPY_SIZE_OPTIONS,
  REVEAL_COPY_VALUE_PRESETS,
} from "./reveal-copy-playground-config";

export interface RevealCopyPlaygroundStudioProps {
  customProps: RevealCopyCustomProps;
  onChange: React.Dispatch<React.SetStateAction<RevealCopyCustomProps>>;
  className?: string;
  hidePreview?: boolean;
  onViewCode?: () => void;
}

const BadgeThumb = memo(function BadgeThumb({ text }: { text: string }) {
  return (
    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-[10px] font-bold tracking-tight text-white dark:bg-zinc-800">
      {text}
    </span>
  );
});

const ColorSwatchThumb = memo(function ColorSwatchThumb({
  color,
}: {
  color: string;
}) {
  return (
    <span
      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-black/10 dark:border-white/15"
      style={{ backgroundColor: color }}
    />
  );
});

export function RevealCopyPlaygroundStudio({
  customProps,
  onChange,
  className,
  hidePreview = false,
  onViewCode,
}: RevealCopyPlaygroundStudioProps) {
  const handleReset = useCallback(() => {
    onChange(DEFAULT_REVEAL_COPY_PROPS);
  }, [onChange]);

  const setProp = useCallback(
    <K extends keyof RevealCopyCustomProps>(
      key: K,
      value: RevealCopyCustomProps[K]
    ) => {
      onChange((prev) => ({ ...prev, [key]: value }));
    },
    [onChange]
  );

  const toggleProp = useCallback(
    (key: "hideAfterCopy" | "disabled") => {
      onChange((prev) => ({ ...prev, [key]: !prev[key] }));
    },
    [onChange]
  );

  const steps = useMemo<PlaygroundStudioStepData[]>(
    () => [
      {
        id: "masking",
        titleLine1: "Mask &",
        titleLine2: "format",
        categoryTag: "01 / 03",
        colorGradient:
          "bg-gradient-to-br from-[#6366F1] via-[#4F46E5] to-[#4338CA]",
        icon: <Eye className="w-3.5 h-3.5" />,
        headerTitle: "Preset Value & Masking",
        headerSubtitle: "choose a secret format and mask glyph",
        headerEmoji: "👁️",
        rows: [
          ...REVEAL_COPY_VALUE_PRESETS.map((preset) => ({
            id: `preset-${preset.id}`,
            label: preset.label,
            spec: preset.spec,
            isSelected: customProps.value === preset.value,
            onSelect: () =>
              onChange((prev) => ({
                ...prev,
                value: preset.value,
                visibleStart: preset.visibleStart,
                visibleEnd: preset.visibleEnd,
                groupSize: preset.groupSize,
              })),
            thumbnail: <BadgeThumb text={preset.badge} />,
          })),
          ...REVEAL_COPY_MASK_CHAR_OPTIONS.map((opt) => ({
            id: `mask-${opt.badge}`,
            label: opt.label,
            spec: opt.spec,
            isSelected: customProps.maskChar === opt.value,
            onSelect: () => setProp("maskChar", opt.value),
            thumbnail: <BadgeThumb text={opt.badge} />,
          })),
        ],
      },
      {
        id: "timing",
        titleLine1: "Timer &",
        titleLine2: "behavior",
        categoryTag: "02 / 03",
        colorGradient:
          "bg-gradient-to-br from-[#10B981] via-[#059669] to-[#047857]",
        icon: <Timer className="w-3.5 h-3.5" />,
        headerTitle: "Countdown & Copy Rules",
        headerSubtitle: "auto-hide duration and post-copy state",
        headerEmoji: "⏱️",
        rows: [
          ...REVEAL_COPY_DURATION_OPTIONS.map((opt) => ({
            id: `dur-${opt.value}`,
            label: opt.label,
            spec: opt.spec,
            isSelected: customProps.revealDuration === opt.value,
            onSelect: () => setProp("revealDuration", opt.value),
            thumbnail: <BadgeThumb text={opt.badge} />,
          })),
          {
            id: "toggle-hide-after-copy",
            label: "Hide After Copy",
            spec: "Auto-mask right after checkmark fades",
            actionType: "toggle",
            toggleChecked: customProps.hideAfterCopy,
            onSelect: () => toggleProp("hideAfterCopy"),
            onToggleChange: (checked) => setProp("hideAfterCopy", checked),
            thumbnail: (
              <BadgeThumb text={customProps.hideAfterCopy ? "ON" : "OFF"} />
            ),
          },
          {
            id: "toggle-disabled",
            label: "Disabled State",
            spec: "Disable reveal & copy interactions",
            actionType: "toggle",
            toggleChecked: customProps.disabled,
            onSelect: () => toggleProp("disabled"),
            onToggleChange: (checked) => setProp("disabled", checked),
            thumbnail: (
              <BadgeThumb text={customProps.disabled ? "OFF" : "ON"} />
            ),
          },
        ],
      },
      {
        id: "style",
        titleLine1: "Size &",
        titleLine2: "accent",
        categoryTag: "03 / 03",
        colorGradient:
          "bg-gradient-to-br from-[#EC4899] via-[#DB2777] to-[#BE185D]",
        icon: <Palette className="w-3.5 h-3.5" />,
        headerTitle: "Size & Ring Accent",
        headerSubtitle: "scale and countdown ring palette",
        headerEmoji: "🎨",
        rows: [
          ...REVEAL_COPY_SIZE_OPTIONS.map((opt) => ({
            id: `size-${opt.value}`,
            label: opt.label,
            spec: opt.spec,
            isSelected: customProps.size === opt.value,
            onSelect: () => setProp("size", opt.value),
            thumbnail: <BadgeThumb text={opt.badge} />,
          })),
          ...REVEAL_COPY_ACCENT_OPTIONS.map((opt) => ({
            id: `accent-${opt.value}`,
            label: opt.label,
            spec: opt.spec,
            isSelected: customProps.accent === opt.value,
            onSelect: () => setProp("accent", opt.value),
            thumbnail: (
              <ColorSwatchThumb color={ACCENT_TOKENS[opt.value].swatch} />
            ),
          })),
        ],
      },
    ],
    [customProps, onChange, setProp, toggleProp]
  );

  const preview = useMemo(
    () => (
      <div className="w-full h-full flex items-center justify-center p-3">
        <RevealCopyPreview customProps={customProps} isCustomizing />
      </div>
    ),
    [customProps]
  );

  return (
    <PlaygroundStudio
      steps={steps}
      onReset={handleReset}
      onViewCode={onViewCode}
      hidePreview={hidePreview}
      className={className}
      preview={preview}
    />
  );
}
