"use client";

import React from "react";
import { Maximize2, Mic, SlidersHorizontal } from "lucide-react";
import { PlaygroundStudio, PlaygroundStudioStepData } from "./core";
import {
  RecorderCustomProps,
  DEFAULT_RECORDER_PROPS,
} from "@/components/showcases/recorder/types";
import { RecorderPreview } from "@/components/showcases/recorder/recorder-preview";

export interface RecorderPlaygroundStudioProps {
  customProps: RecorderCustomProps;
  onChange: React.Dispatch<React.SetStateAction<RecorderCustomProps>>;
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
  { id: "video" as const, label: "Video Recorder", badge: "VID", spec: "Camera stage + mic & camera" },
  { id: "audio" as const, label: "Audio Recorder", badge: "AUD", spec: "Voice-only + waveform bars" },
];

const SIZE_OPTIONS = [
  { id: "sm" as const, label: "Small (SM)", badge: "SM", spec: "Compact scale" },
  { id: "md" as const, label: "Medium (MD)", badge: "MD", spec: "Balanced default scale" },
  { id: "lg" as const, label: "Large (LG)", badge: "LG", spec: "Spacious studio scale" },
];

const TITLE_OPTIONS = [
  { title: "", label: "Auto (Record 1, 2...)", badge: "AUTO", spec: "Increments per recording" },
  { title: "Voice Memo", label: "Voice Memo", badge: "01", spec: "Quick audio note" },
  { title: "Studio Cam", label: "Studio Cam", badge: "02", spec: "Camera & audio label" },
];

export function RecorderPlaygroundStudio({
  customProps,
  onChange,
  className,
  hidePreview = false,
  onViewCode,
}: RecorderPlaygroundStudioProps) {
  const steps: PlaygroundStudioStepData[] = [
    {
      id: "variant",
      titleLine1: "Variant",
      titleLine2: "type",
      categoryTag: "01 / 03",
      colorGradient: "bg-gradient-to-br from-[#F43F5E] via-[#E11D48] to-[#BE123C]",
      icon: <Maximize2 className="w-3.5 h-3.5" />,
      headerTitle: "Recorder Variant",
      headerSubtitle: "audio vs video recorder",
      headerEmoji: "🎛️",
      rows: VARIANT_OPTIONS.map((v) => ({
        id: `variant-${v.id}`,
        label: v.label,
        spec: v.spec,
        thumbnail: <BadgeThumb text={v.badge} />,
        isSelected: customProps.variant === v.id,
        onSelect: () => onChange((prev) => ({ ...prev, variant: v.id })),
      })),
    },
    {
      id: "scale",
      titleLine1: "Scale &",
      titleLine2: "size",
      categoryTag: "02 / 03",
      colorGradient: "bg-gradient-to-br from-[#10B981] via-[#059669] to-[#047857]",
      icon: <SlidersHorizontal className="w-3.5 h-3.5" />,
      headerTitle: "Size Preset",
      headerSubtitle: "recorder frame dimensions",
      headerEmoji: "📐",
      rows: SIZE_OPTIONS.map((s) => ({
        id: `size-${s.id}`,
        label: s.label,
        spec: s.spec,
        thumbnail: <BadgeThumb text={s.badge} />,
        isSelected: customProps.size === s.id,
        onSelect: () => onChange((prev) => ({ ...prev, size: s.id })),
      })),
    },
    {
      id: "media",
      titleLine1: "Media &",
      titleLine2: "devices",
      categoryTag: "03 / 03",
      colorGradient: "bg-gradient-to-br from-[#6366F1] via-[#4F46E5] to-[#4338CA]",
      icon: <Mic className="w-3.5 h-3.5" />,
      headerTitle: "Title & Devices",
      headerSubtitle: "label and camera/mic defaults",
      headerEmoji: "🎙️",
      rows: [
        ...TITLE_OPTIONS.map((t) => ({
          id: `title-${t.title || "auto"}`,
          label: t.label,
          spec: t.spec,
          thumbnail: <BadgeThumb text={t.badge} />,
          isSelected: customProps.title === t.title,
          onSelect: () => onChange((prev) => ({ ...prev, title: t.title })),
        })),
        ...(customProps.variant === "video"
          ? [
              {
                id: "toggle-camera",
                label: "Camera Enabled",
                spec: "Initial camera state",
                thumbnail: <BadgeThumb text="CAM" />,
                actionType: "toggle" as const,
                toggleChecked: customProps.defaultCameraOn,
                onSelect: () =>
                  onChange((prev) => ({
                    ...prev,
                    defaultCameraOn: !prev.defaultCameraOn,
                  })),
                onToggleChange: (checked: boolean) =>
                  onChange((prev) => ({ ...prev, defaultCameraOn: checked })),
              },
            ]
          : []),
        {
          id: "toggle-mic",
          label: "Microphone Muted",
          spec: "Initial mic mute state",
          thumbnail: <BadgeThumb text="MIC" />,
          actionType: "toggle",
          toggleChecked: customProps.defaultMuted,
          onSelect: () =>
            onChange((prev) => ({ ...prev, defaultMuted: !prev.defaultMuted })),
          onToggleChange: (checked) =>
            onChange((prev) => ({ ...prev, defaultMuted: checked })),
        },
      ],
    },
  ];

  return (
    <PlaygroundStudio
      steps={steps}
      onReset={() => onChange(DEFAULT_RECORDER_PROPS)}
      onViewCode={onViewCode}
      hidePreview={hidePreview}
      className={className}
      preview={
        <div className="w-full h-full flex items-center justify-center p-3">
          <RecorderPreview customProps={customProps} isCustomizing={true} />
        </div>
      }
    />
  );
}
