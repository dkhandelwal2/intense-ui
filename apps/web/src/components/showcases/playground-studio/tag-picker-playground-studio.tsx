"use client";

import React from "react";
import { Maximize2, SlidersHorizontal, Tag } from "lucide-react";
import { PlaygroundStudio, PlaygroundStudioStepData } from "./core";
import {
  DEFAULT_TAG_PICKER_PROPS,
  TagPickerCustomProps,
} from "@/components/showcases/tag-picker/types";
import { TagPickerPreview } from "@/components/showcases/tag-picker/tag-picker-preview";

export interface TagPickerPlaygroundStudioProps {
  customProps: TagPickerCustomProps;
  onChange: React.Dispatch<React.SetStateAction<TagPickerCustomProps>>;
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
  { id: "sm" as const, label: "Small (sm)", badge: "SM", spec: "Compact pill & tray density" },
  { id: "md" as const, label: "Medium (md)", badge: "MD", spec: "Default reference proportions" },
  { id: "lg" as const, label: "Large (lg)", badge: "LG", spec: "Spacious touch-friendly layout" },
];

const MAX_TAG_OPTIONS = [
  { value: undefined, label: "Unlimited", badge: "∞", spec: "Select any number of tags" },
  { value: 3, label: "Max 3 Tags", badge: "3", spec: "Locks tray after 3 tags" },
  { value: 5, label: "Max 5 Tags", badge: "5", spec: "Locks tray after 5 tags" },
];

const LABEL_OPTIONS = [
  { value: "TAGS", label: "TAGS (Default)", badge: "TAG", spec: "Classic uppercase header" },
  { value: "TECH STACK", label: "TECH STACK", badge: "STK", spec: "Stack selector heading" },
  { value: "SKILLS", label: "SKILLS", badge: "SKL", spec: "Profile skills heading" },
];

export function TagPickerPlaygroundStudio({
  customProps,
  onChange,
  className,
  hidePreview = false,
  onViewCode,
}: TagPickerPlaygroundStudioProps) {
  const steps: PlaygroundStudioStepData[] = [
    {
      id: "size",
      titleLine1: "Scale &",
      titleLine2: "spacing",
      categoryTag: "01 / 03",
      colorGradient: "bg-gradient-to-br from-[#6366F1] via-[#4F46E5] to-[#4338CA]",
      icon: <Maximize2 className="w-3.5 h-3.5" />,
      headerTitle: "Size & Density",
      headerSubtitle: "pill padding, font size & tray rhythm",
      headerEmoji: "📐",
      rows: SIZE_OPTIONS.map((opt) => ({
        id: `size-${opt.id}`,
        label: opt.label,
        spec: opt.spec,
        thumbnail: <BadgeThumb text={opt.badge} />,
        isSelected: customProps.size === opt.id,
        onSelect: () => onChange((prev) => ({ ...prev, size: opt.id })),
      })),
    },
    {
      id: "actions",
      titleLine1: "Controls &",
      titleLine2: "limits",
      categoryTag: "02 / 03",
      colorGradient: "bg-gradient-to-br from-[#EC4899] via-[#DB2777] to-[#BE185D]",
      icon: <SlidersHorizontal className="w-3.5 h-3.5" />,
      headerTitle: "Actions & Selection Limits",
      headerSubtitle: "custom tag input, bulk actions & max cap",
      headerEmoji: "⚙️",
      rows: [
        {
          id: "toggle-allow-create",
          label: "Allow Create Tags",
          spec: "Type custom tags inside the input box",
          thumbnail: <BadgeThumb text="+" />,
          actionType: "toggle",
          toggleChecked: customProps.allowCreate,
          onSelect: () =>
            onChange((prev) => ({ ...prev, allowCreate: !prev.allowCreate })),
          onToggleChange: (checked) =>
            onChange((prev) => ({ ...prev, allowCreate: checked })),
        },
        {
          id: "toggle-select-all",
          label: "Select All Action",
          spec: "Show quick Select all header button",
          thumbnail: <BadgeThumb text="ALL" />,
          actionType: "toggle",
          toggleChecked: customProps.showSelectAll,
          onSelect: () =>
            onChange((prev) => ({ ...prev, showSelectAll: !prev.showSelectAll })),
          onToggleChange: (checked) =>
            onChange((prev) => ({ ...prev, showSelectAll: checked })),
        },
        {
          id: "toggle-remove-all",
          label: "Remove All Action",
          spec: "Show quick Remove all header button",
          thumbnail: <BadgeThumb text="CLR" />,
          actionType: "toggle",
          toggleChecked: customProps.showRemoveAll,
          onSelect: () =>
            onChange((prev) => ({ ...prev, showRemoveAll: !prev.showRemoveAll })),
          onToggleChange: (checked) =>
            onChange((prev) => ({ ...prev, showRemoveAll: checked })),
        },
        ...MAX_TAG_OPTIONS.map((opt) => ({
          id: `max-${opt.value ?? "none"}`,
          label: opt.label,
          spec: opt.spec,
          thumbnail: <BadgeThumb text={opt.badge} />,
          isSelected: customProps.maxTags === opt.value,
          onSelect: () => onChange((prev) => ({ ...prev, maxTags: opt.value })),
        })),
      ],
    },
    {
      id: "label",
      titleLine1: "Header",
      titleLine2: "label",
      categoryTag: "03 / 03",
      colorGradient: "bg-gradient-to-br from-[#10B981] via-[#059669] to-[#047857]",
      icon: <Tag className="w-3.5 h-3.5" />,
      headerTitle: "Section Heading",
      headerSubtitle: "uppercase caption above input box",
      headerEmoji: "🏷️",
      rows: LABEL_OPTIONS.map((opt) => ({
        id: `label-${opt.value}`,
        label: opt.label,
        spec: opt.spec,
        thumbnail: <BadgeThumb text={opt.badge} />,
        isSelected: customProps.label === opt.value,
        onSelect: () => onChange((prev) => ({ ...prev, label: opt.value })),
      })),
    },
  ];

  return (
    <PlaygroundStudio
      steps={steps}
      onReset={() => onChange(DEFAULT_TAG_PICKER_PROPS)}
      onViewCode={onViewCode}
      hidePreview={hidePreview}
      className={className}
      preview={
        <div className="relative w-full h-full overflow-hidden">
          <div className="absolute left-1/2 top-1/2 w-[400px] -translate-x-1/2 -translate-y-1/2 origin-center scale-[0.68] xs:scale-[0.74] sm:scale-90 md:scale-100">
            <TagPickerPreview customProps={customProps} isCustomizing={true} />
          </div>
        </div>
      }
    />
  );
}
