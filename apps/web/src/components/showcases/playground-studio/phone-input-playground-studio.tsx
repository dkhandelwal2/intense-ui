"use client";

import React from "react";
import { Globe, Maximize2, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { PlaygroundStudio, type PlaygroundStudioStepData } from "./core";
import {
  DEFAULT_PHONE_INPUT_PROPS,
  type PhoneInputCustomProps,
} from "@/components/showcases/phone-input/types";
import { PhoneInputPreview } from "@/components/showcases/phone-input/phone-input-preview";

export interface PhoneInputPlaygroundStudioProps {
  customProps: PhoneInputCustomProps;
  onChange: React.Dispatch<React.SetStateAction<PhoneInputCustomProps>>;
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
  { id: "sm" as const, label: "Small (sm)", badge: "SM", spec: "Compact 44px height & 14px text" },
  { id: "md" as const, label: "Medium (md)", badge: "MD", spec: "Default 56px height & 16px text" },
  { id: "lg" as const, label: "Large (lg)", badge: "LG", spec: "Spacious 64px height & 18px text" },
];

const COUNTRY_PRESETS = [
  { code: "US" as const, label: "United States (+1)", badge: "US", spec: "Parenthesized (415) 555-0132" },
  { code: "IN" as const, label: "India (+91)", badge: "IN", spec: "5-5 grouped 98765 43210" },
  { code: "JP" as const, label: "Japan (+81)", badge: "JP", spec: "2-4-4 grouped 90 1234 5678" },
  { code: "NG" as const, label: "Nigeria (+234)", badge: "NG", spec: "3-3-4 grouped 803 123 4567" },
  { code: "BR" as const, label: "Brazil (+55)", badge: "BR", spec: "(11) 98765-4321 format" },
];

const CARET_PRESETS = [
  { value: "var(--theme-primary, #FF0084)", label: "Theme Primary", spec: "Active theme primary cursor", swatch: "bg-[var(--theme-primary)]" },
  { value: "#2563EB", label: "Electric Blue", spec: "#2563EB crisp blue caret", swatch: "bg-[#2563EB]" },
  { value: "#10B981", label: "Emerald", spec: "#10B981 emerald caret", swatch: "bg-[#10B981]" },
  { value: "#F59E0B", label: "Amber", spec: "#F59E0B warm amber caret", swatch: "bg-[#F59E0B]" },
];

export function PhoneInputPlaygroundStudio({
  customProps,
  onChange,
  className,
  hidePreview = false,
  onViewCode,
}: PhoneInputPlaygroundStudioProps) {
  const steps: PlaygroundStudioStepData[] = [
    {
      id: "size",
      titleLine1: "Scale &",
      titleLine2: "sizing",
      categoryTag: "01 / 04",
      colorGradient: "bg-gradient-to-br from-[#6366F1] via-[#4F46E5] to-[#4338CA]",
      icon: <Maximize2 className="w-3.5 h-3.5" />,
      headerTitle: "Input Size",
      headerSubtitle: "height, padding, flag & font scale",
      headerEmoji: "📐",
      rows: SIZE_OPTIONS.map((opt) => ({
        id: `size-${opt.id}`,
        label: opt.label,
        spec: opt.spec,
        isSelected: customProps.size === opt.id,
        onSelect: () => onChange((p) => ({ ...p, size: opt.id })),
        thumbnail: <BadgeThumb text={opt.badge} />,
      })),
    },
    {
      id: "country",
      titleLine1: "Default",
      titleLine2: "country",
      categoryTag: "02 / 04",
      colorGradient: "bg-gradient-to-br from-[#2563EB] via-[#1D4ED8] to-[#1E40AF]",
      icon: <Globe className="w-3.5 h-3.5" />,
      headerTitle: "Starting Country",
      headerSubtitle: "flag, dial code & formatting pattern",
      headerEmoji: "🌍",
      rows: COUNTRY_PRESETS.map((opt) => ({
        id: `country-${opt.code}`,
        label: opt.label,
        spec: opt.spec,
        isSelected: customProps.defaultCountry === opt.code,
        onSelect: () => onChange((p) => ({ ...p, defaultCountry: opt.code })),
        thumbnail: <BadgeThumb text={opt.badge} />,
      })),
    },
    {
      id: "validation",
      titleLine1: "Validation &",
      titleLine2: "dropdown",
      categoryTag: "03 / 04",
      colorGradient: "bg-gradient-to-br from-[#10B981] via-[#059669] to-[#047857]",
      icon: <ShieldCheck className="w-3.5 h-3.5" />,
      headerTitle: "Selector & Checkmark",
      headerSubtitle: "country picker popover & valid icon",
      headerEmoji: "✅",
      rows: [
        {
          id: "toggle-country-select",
          label: "Country Dropdown",
          spec: "Allow switching countries via flag click",
          actionType: "toggle",
          toggleChecked: customProps.allowCountrySelect,
          onSelect: () =>
            onChange((p) => ({
              ...p,
              allowCountrySelect: !p.allowCountrySelect,
            })),
          onToggleChange: (checked) =>
            onChange((p) => ({ ...p, allowCountrySelect: checked })),
          thumbnail: (
            <BadgeThumb text={customProps.allowCountrySelect ? "ON" : "LCK"} />
          ),
        },
        {
          id: "toggle-validation",
          label: "Validation Checkmark",
          spec: "Show emerald ✓ when digits complete",
          actionType: "toggle",
          toggleChecked: customProps.showValidation,
          onSelect: () =>
            onChange((p) => ({ ...p, showValidation: !p.showValidation })),
          onToggleChange: (checked) =>
            onChange((p) => ({ ...p, showValidation: checked })),
          thumbnail: (
            <BadgeThumb text={customProps.showValidation ? "✓" : "OFF"} />
          ),
        },
      ],
    },
    {
      id: "state",
      titleLine1: "Cursor &",
      titleLine2: "state",
      categoryTag: "04 / 04",
      colorGradient: "bg-gradient-to-br from-[#8B5CF6] via-[#7C3AED] to-[#6D28D9]",
      icon: <SlidersHorizontal className="w-3.5 h-3.5" />,
      headerTitle: "Cursor Color & State",
      headerSubtitle: "caret color & interactive lock",
      headerEmoji: "📞",
      rows: [
        ...CARET_PRESETS.map((preset) => ({
          id: `caret-${preset.label.toLowerCase().replace(/\s+/g, "-")}`,
          label: `Cursor: ${preset.label}`,
          spec: preset.spec,
          isSelected: customProps.caretColor === preset.value,
          onSelect: () => onChange((p) => ({ ...p, caretColor: preset.value })),
          thumbnail: (
            <span className={`inline-block h-6 w-6 rounded-lg ${preset.swatch} ring-1 ring-black/10 dark:ring-white/15`} />
          ),
        })),
        {
          id: "toggle-disabled",
          label: "Disabled State",
          spec: "Lock typing and flag selection",
          actionType: "toggle",
          toggleChecked: customProps.disabled,
          onSelect: () => onChange((p) => ({ ...p, disabled: !p.disabled })),
          onToggleChange: (checked) =>
            onChange((p) => ({ ...p, disabled: checked })),
          thumbnail: <BadgeThumb text={customProps.disabled ? "OFF" : "ON"} />,
        },
      ],
    },
  ];

  return (
    <PlaygroundStudio
      steps={steps}
      onReset={() => onChange(DEFAULT_PHONE_INPUT_PROPS)}
      onViewCode={onViewCode}
      hidePreview={hidePreview}
      className={className}
      preview={
        <div className="w-full h-full flex items-center justify-center p-3">
          <PhoneInputPreview customProps={customProps} isCustomizing />
        </div>
      }
    />
  );
}
