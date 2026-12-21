import type {
  RevealCopyAccent,
  RevealCopySize,
} from "@/components/ui/reveal-copy";

export interface ValuePresetOption {
  readonly id: string;
  readonly label: string;
  readonly badge: string;
  readonly spec: string;
  readonly value: string;
  readonly visibleStart: number;
  readonly visibleEnd: number;
  readonly groupSize: number;
}

export interface SelectableOption<T extends string | number> {
  readonly value: T;
  readonly label: string;
  readonly badge: string;
  readonly spec: string;
}

export interface AccentOption {
  readonly value: RevealCopyAccent;
  readonly label: string;
  readonly spec: string;
}

export const REVEAL_COPY_VALUE_PRESETS: readonly ValuePresetOption[] = [
  {
    id: "card",
    label: "Card Number",
    badge: "CRD",
    spec: "16-digit grouped card number",
    value: "4485 1996 2057 7516",
    visibleStart: 4,
    visibleEnd: 4,
    groupSize: 4,
  },
  {
    id: "apikey",
    label: "API Secret Key",
    badge: "KEY",
    spec: "Prefixed token without grouping",
    value: "sklive9f4a2c8e1b7d30a5",
    visibleStart: 6,
    visibleEnd: 4,
    groupSize: 0,
  },
  {
    id: "pin",
    label: "Recovery Code",
    badge: "PIN",
    spec: "12-digit backup code",
    value: "9482 7103 5529",
    visibleStart: 0,
    visibleEnd: 4,
    groupSize: 4,
  },
];

export const REVEAL_COPY_MASK_CHAR_OPTIONS: readonly SelectableOption<string>[] =
  [
    {
      value: "x",
      label: 'Mask with "x"',
      badge: "xxx",
      spec: "Classic subtle mask",
    },
    {
      value: "•",
      label: 'Mask with "•"',
      badge: "•••",
      spec: "Dot password style",
    },
    {
      value: "*",
      label: 'Mask with "*"',
      badge: "***",
      spec: "Asterisk style",
    },
  ];

export const REVEAL_COPY_DURATION_OPTIONS: readonly SelectableOption<number>[] = [
  {
    value: 3000,
    label: "3 Seconds",
    badge: "3s",
    spec: "Quick auto-mask window",
  },
  {
    value: 5000,
    label: "5 Seconds",
    badge: "5s",
    spec: "Balanced default window",
  },
  {
    value: 8000,
    label: "8 Seconds",
    badge: "8s",
    spec: "Relaxed reading window",
  },
];

export const REVEAL_COPY_SIZE_OPTIONS: readonly SelectableOption<RevealCopySize>[] =
  [
    { value: "sm", label: "Small", badge: "SM", spec: "Compact inline pill" },
    {
      value: "md",
      label: "Medium",
      badge: "MD",
      spec: "Balanced default size",
    },
    {
      value: "lg",
      label: "Large",
      badge: "LG",
      spec: "Prominent display pill",
    },
  ];

export const REVEAL_COPY_ACCENT_OPTIONS: readonly AccentOption[] = [
  { value: "emerald", label: "Emerald", spec: "Fresh mint confirmation" },
  { value: "indigo", label: "Indigo", spec: "Cohesive lavender & indigo" },
  { value: "sky", label: "Sky", spec: "Crisp blue ring" },
  { value: "violet", label: "Violet", spec: "Soft purple accent" },
  { value: "rose", label: "Rose", spec: "High-contrast pink" },
  { value: "amber", label: "Amber", spec: "Warm golden ring" },
];
