import React from "react";

export type LayoutModeIconKey =
  | "grid"
  | "masonry"
  | "list"
  | "bento"
  | "fan"
  | "stack"
  | "carousel"
  | "orbit"
  | "helix";

export interface LayoutModeIconProps {
  layout: LayoutModeIconKey;
  className?: string;
}

const LAYOUT_ICON_PATHS: Record<LayoutModeIconKey, string> = {
  grid: "M3 3h5.5v5.5H3zM11.5 3H17v5.5h-5.5zM3 11.5h5.5V17H3zM11.5 11.5H17V17h-5.5z",
  masonry:
    "M3 3h5.5v8H3zM11.5 3H17v4.5h-5.5zM3 14h5.5v3H3zM11.5 10.5H17V17h-5.5z",
  list: "M3 5h2M8 5h9M3 10h2M8 10h9M3 15h2M8 15h9",
  bento:
    "M3 3h8v8H3zM13 3h4v3.5h-4zM13 8.5h4V11h-4zM3 13h5v4H3zM10 13h7v4h-7z",
  fan: "M10 16.5 4 6.5M10 16.5 16 6.5M10 16.5V4M4 6.5c3.5-2 8.5-2 12 0",
  stack: "M6 5h9v11H6zM4 7.5 6 7v7.5L4 14M15 7l2 .5v7l-2 .5",
  carousel: "M6.5 4h7v12h-7zM3 6.5v7M17 6.5v7",
  orbit:
    "M10 3.2a2 2 0 1 0 0 .01M3.6 12.2a2 2 0 1 0 0 .01M16.4 12.2a2 2 0 1 0 0 .01M10 10m-6 0a6 6 0 1 0 12 0a6 6 0 1 0 -12 0",
  helix: "M5 3c0 4 10 3 10 7s-10 3-10 7M15 3c0 4-10 3-10 7s10 3 10 7",
};

export function LayoutModeIcon({
  layout,
  className = "h-4 w-4",
}: LayoutModeIconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={LAYOUT_ICON_PATHS[layout]} />
    </svg>
  );
}
