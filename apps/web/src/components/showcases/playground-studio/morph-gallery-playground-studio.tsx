"use client";

import React, { memo, useCallback, useMemo } from "react";
import { LayoutGrid, SlidersHorizontal } from "lucide-react";
import { PlaygroundStudio, type PlaygroundStudioStepData } from "./core";
import {
  DEFAULT_MORPH_GALLERY_PROPS,
  type MorphGalleryCustomProps,
} from "@/components/showcases/morph-gallery/types";
import { MorphGalleryPreview } from "@/components/showcases/morph-gallery/morph-gallery-preview";
import {
  MORPH_GALLERY_COUNT_OPTIONS,
  MORPH_GALLERY_MODE_OPTIONS,
} from "./morph-gallery-playground-config";

export interface MorphGalleryPlaygroundStudioProps {
  customProps: MorphGalleryCustomProps;
  onChange: React.Dispatch<React.SetStateAction<MorphGalleryCustomProps>>;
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

export function MorphGalleryPlaygroundStudio({
  customProps,
  onChange,
  className,
  hidePreview = false,
  onViewCode,
}: MorphGalleryPlaygroundStudioProps) {
  const handleReset = useCallback(() => {
    onChange(DEFAULT_MORPH_GALLERY_PROPS);
  }, [onChange]);

  const setProp = useCallback(
    <K extends keyof MorphGalleryCustomProps>(
      key: K,
      value: MorphGalleryCustomProps[K]
    ) => {
      onChange((prev) => ({ ...prev, [key]: value }));
    },
    [onChange]
  );

  const toggleProp = useCallback(
    (key: "showCaption" | "showHeader") => {
      onChange((prev) => ({ ...prev, [key]: !prev[key] }));
    },
    [onChange]
  );

  const steps = useMemo<PlaygroundStudioStepData[]>(
    () => [
      {
        id: "layout",
        titleLine1: "Morph",
        titleLine2: "layout",
        categoryTag: "01 / 02",
        colorGradient:
          "bg-gradient-to-br from-[#6366F1] via-[#4F46E5] to-[#4338CA]",
        icon: <LayoutGrid className="h-3.5 w-3.5" />,
        headerTitle: "Initial Layout Mode",
        headerSubtitle: "pick how cards enter the stage",
        headerEmoji: "🧩",
        rows: MORPH_GALLERY_MODE_OPTIONS.map((opt) => ({
          id: `layout-${opt.value}`,
          label: opt.label,
          spec: opt.spec,
          isSelected: customProps.defaultLayout === opt.value,
          onSelect: () => setProp("defaultLayout", opt.value),
          thumbnail: <BadgeThumb text={opt.badge} />,
        })),
      },
      {
        id: "display",
        titleLine1: "Stage &",
        titleLine2: "caption",
        categoryTag: "02 / 02",
        colorGradient:
          "bg-gradient-to-br from-[#0EA5E9] via-[#0284C7] to-[#0369A1]",
        icon: <SlidersHorizontal className="h-3.5 w-3.5" />,
        headerTitle: "Items & Chrome",
        headerSubtitle: "card density, heading, and caption bar",
        headerEmoji: "⚙️",
        rows: [
          ...MORPH_GALLERY_COUNT_OPTIONS.map((opt) => ({
            id: `count-${opt.value}`,
            label: opt.label,
            spec: opt.spec,
            isSelected: customProps.itemCount === opt.value,
            onSelect: () => setProp("itemCount", opt.value),
            thumbnail: <BadgeThumb text={opt.badge} />,
          })),
          {
            id: "toggle-caption",
            label: "Show Caption Bar",
            spec: "Live title, subtitle, and meta bar",
            actionType: "toggle",
            toggleChecked: customProps.showCaption,
            onSelect: () => toggleProp("showCaption"),
            onToggleChange: (checked) => setProp("showCaption", checked),
            thumbnail: (
              <BadgeThumb text={customProps.showCaption ? "ON" : "OFF"} />
            ),
          },
          {
            id: "toggle-header",
            label: "Show Header",
            spec: "Title and lede above the switcher",
            actionType: "toggle",
            toggleChecked: customProps.showHeader,
            onSelect: () => toggleProp("showHeader"),
            onToggleChange: (checked) => setProp("showHeader", checked),
            thumbnail: (
              <BadgeThumb text={customProps.showHeader ? "ON" : "OFF"} />
            ),
          },
        ],
      },
    ],
    [customProps, setProp, toggleProp]
  );

  const preview = useMemo(
    () => (
      <div className="flex h-full w-full items-center justify-center overflow-hidden p-1">
        <MorphGalleryPreview customProps={customProps} isCustomizing compact />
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
