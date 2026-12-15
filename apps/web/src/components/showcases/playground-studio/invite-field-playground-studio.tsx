"use client";

import React from "react";
import { Palette, ShieldCheck, Users } from "lucide-react";
import { PlaygroundStudio, type PlaygroundStudioStepData } from "./core";
import {
  DEFAULT_INVITE_FIELD_PROPS,
  type InviteFieldCustomProps,
} from "@/components/showcases/invite-field/types";
import { InviteFieldPreview } from "@/components/showcases/invite-field/invite-field-preview";

export interface InviteFieldPlaygroundStudioProps {
  customProps: InviteFieldCustomProps;
  onChange: React.Dispatch<React.SetStateAction<InviteFieldCustomProps>>;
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

function ColorSwatchThumb({ color }: { color: string }) {
  return (
    <span
      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-black/10 dark:border-white/15"
      style={{ backgroundColor: color }}
    />
  );
}

const MAX_VISIBLE_OPTIONS = [
  { value: 2, label: "Show 2 Avatars", badge: "2", spec: "Compact stack with +N" },
  { value: 3, label: "Show 3 Avatars", badge: "3", spec: "Balanced avatar stack" },
  { value: 4, label: "Show 4 Avatars", badge: "4", spec: "Default stack density" },
];

const SEAT_CAP_OPTIONS = [
  { value: undefined, label: "Unlimited Seats", badge: "∞", spec: "No cap on team invites" },
  { value: 4, label: "Max 4 Seats", badge: "4", spec: "Locks trigger at 4 members" },
  { value: 6, label: "Max 6 Seats", badge: "6", spec: "Locks trigger at 6 members" },
];

const ROLE_OPTIONS = [
  { value: "Member" as const, label: "Member", badge: "MBR", spec: "Standard collaborator role" },
  { value: "Admin" as const, label: "Admin", badge: "ADM", spec: "Full workspace access" },
  { value: "Viewer" as const, label: "Viewer", badge: "VWR", spec: "Read-only permission" },
];

const ACCENT_OPTIONS = [
  { value: "var(--theme-primary)", label: "Theme Primary", spec: "Default active site theme" },
  { value: "#3074fe", label: "Electric Blue", spec: "Classic crisp cobalt" },
  { value: "#10b981", label: "Emerald", spec: "Fresh green accent" },
  { value: "#f97316", label: "Tangerine", spec: "Warm orange accent" },
];

const LABEL_PRESET_OPTIONS = [
  { trigger: "Invite", send: "Send", label: "Invite / Send", badge: "INV", spec: "Default button copy" },
  { trigger: "Add", send: "Add", label: "Add / Add", badge: "ADD", spec: "Compact team addition" },
  { trigger: "Share", send: "Go", label: "Share / Go", badge: "SHR", spec: "Collaborative share copy" },
];

export function InviteFieldPlaygroundStudio({
  customProps,
  onChange,
  className,
  hidePreview = false,
  onViewCode,
}: InviteFieldPlaygroundStudioProps) {
  const steps: PlaygroundStudioStepData[] = [
    {
      id: "stack",
      titleLine1: "Avatar",
      titleLine2: "stack limit",
      categoryTag: "01 / 03",
      colorGradient: "bg-gradient-to-br from-[#3074FE] via-[#2563EB] to-[#1D4ED8]",
      icon: <Users className="w-3.5 h-3.5" />,
      headerTitle: "Avatar Stack & Seat Cap",
      headerSubtitle: "visible avatars and optional team seat limit",
      headerEmoji: "👥",
      rows: [
        ...MAX_VISIBLE_OPTIONS.map((opt) => ({
          id: String(opt.value),
          label: opt.label,
          spec: opt.spec,
          isSelected: customProps.maxVisible === opt.value,
          onSelect: () => onChange((p) => ({ ...p, maxVisible: opt.value })),
          thumbnail: <BadgeThumb text={opt.badge} />,
        })),
        ...SEAT_CAP_OPTIONS.map((opt) => ({
          id: `seat-cap-${opt.value ?? "none"}`,
          label: opt.label,
          spec: opt.spec,
          isSelected: customProps.maxMembers === opt.value,
          onSelect: () => onChange((p) => ({ ...p, maxMembers: opt.value })),
          thumbnail: <BadgeThumb text={opt.badge} />,
        })),
      ],
    },
    {
      id: "role",
      titleLine1: "Roles &",
      titleLine2: "permissions",
      categoryTag: "02 / 03",
      colorGradient: "bg-gradient-to-br from-[#10B981] via-[#059669] to-[#047857]",
      icon: <ShieldCheck className="w-3.5 h-3.5" />,
      headerTitle: "Role & Admin Access",
      headerSubtitle: "default role and admin-only lock",
      headerEmoji: "🛡️",
      rows: [
        {
          id: "toggle-is-admin",
          label: "Admin Role Control",
          spec: "Allow changing roles (unlock dropdown)",
          actionType: "toggle",
          toggleChecked: customProps.isAdmin,
          onSelect: () => onChange((p) => ({ ...p, isAdmin: !p.isAdmin })),
          onToggleChange: (checked) =>
            onChange((p) => ({ ...p, isAdmin: checked })),
          thumbnail: <BadgeThumb text={customProps.isAdmin ? "ADM" : "LCK"} />,
        },
        {
          id: "toggle-allow-remove",
          label: "Admin Member Removal",
          spec: "Show × remove controls for admins",
          actionType: "toggle",
          toggleChecked: customProps.allowRemove,
          onSelect: () =>
            onChange((p) => ({ ...p, allowRemove: !p.allowRemove })),
          onToggleChange: (checked) =>
            onChange((p) => ({ ...p, allowRemove: checked })),
          thumbnail: <BadgeThumb text={customProps.allowRemove ? "DEL" : "OFF"} />,
        },
        ...ROLE_OPTIONS.map((opt) => ({
          id: opt.value,
          label: opt.label,
          spec: opt.spec,
          isSelected: customProps.defaultRole === opt.value,
          onSelect: () => onChange((p) => ({ ...p, defaultRole: opt.value })),
          thumbnail: <BadgeThumb text={opt.badge} />,
        })),
      ],
    },
    {
      id: "accent",
      titleLine1: "Accent &",
      titleLine2: "state",
      categoryTag: "03 / 03",
      colorGradient: "bg-gradient-to-br from-[#EC4899] via-[#DB2777] to-[#BE185D]",
      icon: <Palette className="w-3.5 h-3.5" />,
      headerTitle: "Accent, Labels & State",
      headerSubtitle: "accent color, button copy & disabled",
      headerEmoji: "🎨",
      rows: [
        ...ACCENT_OPTIONS.map((opt) => ({
          id: `accent-${opt.label}`,
          label: opt.label,
          spec: opt.spec,
          isSelected: customProps.accentColor === opt.value,
          onSelect: () => onChange((p) => ({ ...p, accentColor: opt.value })),
          thumbnail: <ColorSwatchThumb color={opt.value} />,
        })),
        ...LABEL_PRESET_OPTIONS.map((opt) => ({
          id: `labels-${opt.trigger}`,
          label: `Labels: ${opt.label}`,
          spec: opt.spec,
          isSelected:
            customProps.triggerLabel === opt.trigger &&
            customProps.sendLabel === opt.send,
          onSelect: () =>
            onChange((p) => ({
              ...p,
              triggerLabel: opt.trigger,
              sendLabel: opt.send,
            })),
          thumbnail: <BadgeThumb text={opt.badge} />,
        })),
        {
          id: "toggle-disabled",
          label: "Disabled State",
          spec: "Lock user interaction & opening",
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
      onReset={() => onChange(DEFAULT_INVITE_FIELD_PROPS)}
      onViewCode={onViewCode}
      hidePreview={hidePreview}
      className={className}
      preview={
        <div className="w-full h-full flex items-center justify-center p-3">
          <InviteFieldPreview customProps={customProps} isCustomizing />
        </div>
      }
    />
  );
}
