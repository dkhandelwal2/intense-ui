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
  showCustomPicker?: boolean;
  showSelectedColor?: boolean;
  className?: string;
}

export type ColorPaletteProps = ColorGridProps;
