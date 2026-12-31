import type { ReactNode } from "react";

export type ColorGridVariant = "default" | "radial";

export interface ColorGridProps {
  colors?: string[];
  labels?: Record<string, string>;
  value?: string;
  defaultValue?: string;
  onChange?: (color: string) => void;
  onClear?: () => void;
  draggable?: boolean;
  orientation?: "horizontal" | "vertical";
  columns?: number;
  size?: "sm" | "md" | "lg";
  variant?: ColorGridVariant;
  showCustomPicker?: boolean;
  showSelectedColor?: boolean;
  showLightnessSlider?: boolean;
  triggerIcon?: ReactNode;
  className?: string;
}

export type RadialColorPickerProps = Omit<ColorGridProps, "variant" | "draggable" | "orientation" | "columns">;

export type ColorPaletteProps = ColorGridProps;

export interface HslColor {
  h: number;
  s: number;
  l: number;
}

export interface RadialSwatch {
  color: string;
  angleDeg: number;
  ring: "inner" | "outer";
}

export interface RadialArcSliderProps {
  activeHex: string;
  outerRadius: number;
  onChange: (hex: string) => void;
  onLightnessChange?: (lightness: number) => void;
  className?: string;
}
