"use client";

import React from "react";
import { Bell, Compass, Layers, Palette, Timer } from "lucide-react";
import {
  PlaygroundStudio,
  type PlaygroundStudioStepData,
} from "@/components/showcases/playground-studio/core";
import { toast, type ToastPosition, type ToastVariant } from "@/components/ui/toast";

export interface ToastCustomProps {
  variant: ToastVariant;
  position: ToastPosition;
  stacked: boolean;
  showTimer: boolean;
  showIcon: boolean;
  showCloseButton: boolean;
  rounded: boolean;
  colored: boolean;
  message: string;
  description: string;
  duration: number;
}

export const DEFAULT_TOAST_PROPS: ToastCustomProps = {
  variant: "success",
  position: "bottom-right",
  stacked: true,
  showTimer: true,
  showIcon: true,
  showCloseButton: true,
  rounded: false,
  colored: false,
  message: "Copied to clipboard!",
  description: "Ready to paste in your project.",
  duration: 3200,
};

const TOAST_VARIANTS: ReadonlyArray<{
  id: ToastVariant;
  label: string;
  spec: string;
  badge: string;
}> = [
  { id: "default", label: "Default", spec: "Subtle brand sparkle notification", badge: "DEF" },
  { id: "success", label: "Success", spec: "Emerald confirmation toast", badge: "OK" },
  { id: "error", label: "Error", spec: "Rose alert for failed actions", badge: "ERR" },
  { id: "warning", label: "Warning", spec: "Amber caution notification", badge: "WRN" },
  { id: "info", label: "Info", spec: "Sky informational notice", badge: "INF" },
];

const TOAST_POSITIONS: ReadonlyArray<{
  id: ToastPosition;
  label: string;
  spec: string;
  badge: string;
}> = [
  { id: "top-left", label: "Top Left", spec: "Drops in from upper left", badge: "TL" },
  { id: "top-center", label: "Top Center", spec: "Drops in from top center", badge: "TC" },
  { id: "top-right", label: "Top Right", spec: "Drops in from upper right", badge: "TR" },
  { id: "bottom-left", label: "Bottom Left", spec: "Rises from lower left", badge: "BL" },
  { id: "bottom-center", label: "Bottom Center", spec: "Rises from bottom center", badge: "BC" },
  { id: "bottom-right", label: "Bottom Right", spec: "Rises from lower right", badge: "BR" },
];

const TOAST_DURATIONS: ReadonlyArray<{
  value: number;
  label: string;
  spec: string;
  badge: string;
}> = [
  { value: 1800, label: "Quick", spec: "Auto-dismiss after 1.8 seconds", badge: "1.8s" },
  { value: 3200, label: "Standard", spec: "Auto-dismiss after 3.2 seconds", badge: "3.2s" },
  { value: 5000, label: "Extended", spec: "Auto-dismiss after 5.0 seconds", badge: "5.0s" },
  { value: 0, label: "Persistent", spec: "Stays open until dismissed", badge: "∞" },
];

const TOAST_STACK_MODES: ReadonlyArray<{
  stacked: boolean;
  label: string;
  spec: string;
  badge: string;
}> = [
  { stacked: true, label: "Stacked Deck", spec: "Depth-layered cards, expand on hover", badge: "DECK" },
  { stacked: false, label: "Expanded List", spec: "Always show full spaced stack", badge: "LIST" },
];

const TOAST_TIMER_MODES: ReadonlyArray<{
  showTimer: boolean;
  label: string;
  spec: string;
  badge: string;
}> = [
  { showTimer: true, label: "Show Progress Bar", spec: "Countdown bar along the bottom edge", badge: "ON" },
  { showTimer: false, label: "Hide Progress Bar", spec: "Clean card with no bottom timer bar", badge: "OFF" },
];

export function triggerCustomToast(props: ToastCustomProps): void {
  toast.configure({
    position: props.position,
    stacked: props.stacked,
    showTimer: props.showTimer,
    showIcon: props.showIcon,
    showCloseButton: props.showCloseButton,
    rounded: props.rounded,
    colored: props.colored,
  });
  const options = {
    description: props.description || undefined,
    duration: props.duration,
  };
  if (props.variant === "success") toast.success(props.message, options);
  else if (props.variant === "error") toast.error(props.message, options);
  else if (props.variant === "warning") toast.warning(props.message, options);
  else if (props.variant === "info") toast.info(props.message, options);
  else toast(props.message, options);
}

export function generateToastCode(props: ToastCustomProps): string {
  const method =
    props.variant === "default" ? "toast" : `toast.${props.variant}`;
  const toasterAttrs = [
    props.position !== "bottom-right" ? `position="${props.position}"` : "",
    !props.stacked ? "stacked={false}" : "",
    !props.showTimer ? "showTimer={false}" : "",
    !props.showIcon ? "showIcon={false}" : "",
    !props.showCloseButton ? "showCloseButton={false}" : "",
    props.rounded ? "rounded" : "",
    props.colored ? "colored" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const descLine = props.description
    ? `\n    description: ${JSON.stringify(props.description)},`
    : "";
  const durLine =
    props.duration !== 3200 ? `\n    duration: ${props.duration},` : "";
  const optsBlock = descLine || durLine ? `, {${descLine}${durLine}\n  }` : "";

  return `import { Toaster, toast } from "@/components/ui/toast";

// Mount once in your root layout:
// <Toaster${toasterAttrs ? ` ${toasterAttrs}` : ""} />
export default function ToastDemo() {
  return (
    <button onClick={() => ${method}(${JSON.stringify(props.message)}${optsBlock})}>
      Show Toast
    </button>
  );
}`;
}

export function ToastPlaygroundStudio({
  customProps,
  onChange,
  className,
  hidePreview = false,
  onViewCode,
}: {
  customProps: ToastCustomProps;
  onChange: React.Dispatch<React.SetStateAction<ToastCustomProps>>;
  className?: string;
  hidePreview?: boolean;
  onViewCode?: () => void;
}) {
  const steps: PlaygroundStudioStepData[] = [
    {
      id: "variant",
      titleLine1: "Toast &",
      titleLine2: "variants",
      categoryTag: "01 / 06",
      colorGradient: "bg-gradient-to-br from-[#EC4899] via-[#DB2777] to-[#BE185D]",
      icon: <Bell className="w-3.5 h-3.5" />,
      headerTitle: "Notification Variant",
      headerSubtitle: "visual tone & icon style",
      headerEmoji: "🔔",
      rows: TOAST_VARIANTS.map((v) => ({
        id: `variant-${v.id}`,
        label: v.label,
        spec: v.spec,
        thumbnail: (
          <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 uppercase">
            {v.badge}
          </span>
        ),
        isSelected: customProps.variant === v.id,
        onSelect: () => {
          const next: ToastCustomProps = { ...customProps, variant: v.id };
          onChange(next);
          triggerCustomToast(next);
        },
      })),
    },
    {
      id: "position",
      titleLine1: "Anchor &",
      titleLine2: "position",
      categoryTag: "02 / 06",
      colorGradient: "bg-gradient-to-br from-[#8B5CF6] via-[#7C3AED] to-[#6D28D9]",
      icon: <Compass className="w-3.5 h-3.5" />,
      headerTitle: "Viewport Position",
      headerSubtitle: "top & bottom corners or center",
      headerEmoji: "🧭",
      rows: TOAST_POSITIONS.map((pos) => ({
        id: `pos-${pos.id}`,
        label: pos.label,
        spec: pos.spec,
        thumbnail: (
          <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
            {pos.badge}
          </span>
        ),
        isSelected: customProps.position === pos.id,
        onSelect: () => {
          const next: ToastCustomProps = { ...customProps, position: pos.id };
          onChange(next);
          toast.configure({ position: pos.id, stacked: next.stacked });
          triggerCustomToast(next);
        },
      })),
    },
    {
      id: "duration",
      titleLine1: "Timing &",
      titleLine2: "progress",
      categoryTag: "03 / 06",
      colorGradient: "bg-gradient-to-br from-[#3B82F6] via-[#2563EB] to-[#1D4ED8]",
      icon: <Timer className="w-3.5 h-3.5" />,
      headerTitle: "Auto-Dismiss Timing",
      headerSubtitle: "live countdown progress bar",
      headerEmoji: "⏱️",
      rows: TOAST_DURATIONS.map((d) => ({
        id: `dur-${d.value}`,
        label: d.label,
        spec: d.spec,
        thumbnail: (
          <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
            {d.badge}
          </span>
        ),
        isSelected: customProps.duration === d.value,
        onSelect: () => {
          const next: ToastCustomProps = { ...customProps, duration: d.value };
          onChange(next);
          triggerCustomToast(next);
        },
      })),
    },
    {
      id: "stacking",
      titleLine1: "Stack &",
      titleLine2: "behavior",
      categoryTag: "04 / 06",
      colorGradient: "bg-gradient-to-br from-[#10B981] via-[#059669] to-[#047857]",
      icon: <Layers className="w-3.5 h-3.5" />,
      headerTitle: "Stack Presentation",
      headerSubtitle: "depth deck vs expanded list",
      headerEmoji: "🗂️",
      rows: TOAST_STACK_MODES.map((mode) => ({
        id: `stack-${mode.badge}`,
        label: mode.label,
        spec: mode.spec,
        thumbnail: (
          <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
            {mode.badge}
          </span>
        ),
        isSelected: customProps.stacked === mode.stacked,
        onSelect: () => {
          const next: ToastCustomProps = { ...customProps, stacked: mode.stacked };
          onChange(next);
          toast.configure({ position: next.position, stacked: mode.stacked });
        },
      })),
    },
    {
      id: "timer-bar",
      titleLine1: "Timer &",
      titleLine2: "bar",
      categoryTag: "05 / 06",
      colorGradient: "bg-gradient-to-br from-[#F59E0B] via-[#D97706] to-[#B45309]",
      icon: <Timer className="w-3.5 h-3.5" />,
      headerTitle: "Progress Bar",
      headerSubtitle: "show or hide bottom timer bar",
      headerEmoji: "⏳",
      rows: TOAST_TIMER_MODES.map((mode) => ({
        id: `timer-bar-${mode.badge}`,
        label: mode.label,
        spec: mode.spec,
        thumbnail: (
          <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
            {mode.badge}
          </span>
        ),
        isSelected: customProps.showTimer === mode.showTimer,
        onSelect: () => {
          const next: ToastCustomProps = { ...customProps, showTimer: mode.showTimer };
          onChange(next);
          toast.configure({
            position: next.position,
            stacked: next.stacked,
            showTimer: mode.showTimer,
          });
          triggerCustomToast(next);
        },
      })),
    },
    {
      id: "appearance",
      titleLine1: "Style &",
      titleLine2: "chrome",
      categoryTag: "06 / 06",
      colorGradient: "bg-gradient-to-br from-[#F43F5E] via-[#E11D48] to-[#BE123C]",
      icon: <Palette className="w-3.5 h-3.5" />,
      headerTitle: "Appearance & Controls",
      headerSubtitle: "pill shape, tint, icon & close",
      headerEmoji: "🎨",
      rows: [
        {
          id: "toggle-rounded",
          label: "Fully Rounded",
          spec: "Switch between card and pill shape",
          thumbnail: (
            <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
              {customProps.rounded ? "ON" : "OFF"}
            </span>
          ),
          isSelected: customProps.rounded,
          onSelect: () => {
            const next = { ...customProps, rounded: !customProps.rounded };
            onChange(next);
            toast.configure({ rounded: next.rounded });
            triggerCustomToast(next);
          },
        },
        {
          id: "toggle-colored",
          label: "Colored Surface",
          spec: "Tint toast background by variant",
          thumbnail: (
            <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
              {customProps.colored ? "ON" : "OFF"}
            </span>
          ),
          isSelected: customProps.colored,
          onSelect: () => {
            const next = { ...customProps, colored: !customProps.colored };
            onChange(next);
            toast.configure({ colored: next.colored });
            triggerCustomToast(next);
          },
        },
        {
          id: "toggle-icon",
          label: "Show Leading Icon",
          spec: "Toggle animated variant icon",
          thumbnail: (
            <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
              {customProps.showIcon ? "ON" : "OFF"}
            </span>
          ),
          isSelected: customProps.showIcon,
          onSelect: () => {
            const next = { ...customProps, showIcon: !customProps.showIcon };
            onChange(next);
            toast.configure({ showIcon: next.showIcon });
            triggerCustomToast(next);
          },
        },
        {
          id: "toggle-close",
          label: "Show Close Button",
          spec: "Toggle the × dismiss icon",
          thumbnail: (
            <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
              {customProps.showCloseButton ? "ON" : "OFF"}
            </span>
          ),
          isSelected: customProps.showCloseButton,
          onSelect: () => {
            const next = {
              ...customProps,
              showCloseButton: !customProps.showCloseButton,
            };
            onChange(next);
            toast.configure({ showCloseButton: next.showCloseButton });
            triggerCustomToast(next);
          },
        },
      ],
    },
  ];

  return (
    <PlaygroundStudio
      steps={steps}
      preview={
        hidePreview ? undefined : (
          <div className="flex items-center justify-center p-6">
            <button
              type="button"
              onClick={() => triggerCustomToast(customProps)}
              className="rounded-full bg-[var(--theme-primary)] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Trigger {customProps.variant} toast
            </button>
          </div>
        )
      }
      description="Customize variant, viewport position, timer duration, and stack mode in real time."
      onReset={() => {
        onChange(DEFAULT_TOAST_PROPS);
        toast.configure({
          position: DEFAULT_TOAST_PROPS.position,
          stacked: DEFAULT_TOAST_PROPS.stacked,
          showTimer: DEFAULT_TOAST_PROPS.showTimer,
          showIcon: DEFAULT_TOAST_PROPS.showIcon,
          showCloseButton: DEFAULT_TOAST_PROPS.showCloseButton,
          rounded: DEFAULT_TOAST_PROPS.rounded,
          colored: DEFAULT_TOAST_PROPS.colored,
        });
      }}
      onViewCode={onViewCode}
      className={className}
    />
  );
}
