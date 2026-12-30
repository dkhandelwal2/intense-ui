export interface ColorGridCustomProps {
  value: string;
  size: "sm" | "md" | "lg";
  variant?: "default" | "radial";
  orientation: "horizontal" | "vertical";
  showCustomPicker: boolean;
  showSelectedColor?: boolean;
  showLightnessSlider?: boolean;
  draggable: boolean;
  columns?: number;
}

export const DEFAULT_COLOR_GRID_PROPS: ColorGridCustomProps = {
  value: "var(--theme-primary)",
  size: "md",
  variant: "default",
  orientation: "horizontal",
  showCustomPicker: true,
  showSelectedColor: true,
  showLightnessSlider: true,
  draggable: false,
};
