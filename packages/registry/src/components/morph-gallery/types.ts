import type React from "react";

export type MorphLayout =
  | "grid"
  | "masonry"
  | "list"
  | "bento"
  | "fan"
  | "stack"
  | "carousel"
  | "orbit"
  | "helix";

export interface MorphItem {
  id: string;
  title: string;
  subtitle?: string;
  meta?: string;
  image?: string;
  description?: string;
  /** Optional CSS gradient or color used when no `image` URL is provided. */
  tone?: string;
  /** Optional aspect ratio multiplier (height / width) used in masonry layout. */
  aspect?: number;
}

export interface MorphGalleryProps {
  /** Collection of items to arrange across layouts (12–24 recommended). */
  items?: MorphItem[];
  /** Optional limit on the number of items rendered from `items`. */
  maxItems?: number;
  /** Optional heading displayed above the layout switcher. */
  title?: string;
  /** Optional supporting line displayed under the heading. */
  lede?: string;
  /** Optional subset of layout modes to expose (pass 1 mode to lock to a single style). */
  layouts?: readonly MorphLayout[];
  /** Show or hide the layout switcher rail (auto-hides when only 1 layout is available). */
  showSwitch?: boolean;
  /** Orientation of the layout switcher rail. Defaults to "vertical" on desktop. */
  switchOrientation?: "vertical" | "horizontal";
  /** Initial active layout mode. */
  defaultLayout?: MorphLayout;
  /** Controlled active layout mode. */
  layout?: MorphLayout;
  /** Fired whenever the user switches layouts. */
  onLayoutChange?: (layout: MorphLayout) => void;
  /** Fired when a card opens or closes in place. */
  onOpen?: (item: MorphItem | null) => void;
  /** Show the caption bar beneath the stage. */
  showCaption?: boolean;
  /** Optional class name applied to the outer root container. */
  className?: string;
}

export interface CardGeometry {
  x: number;
  y: number;
  width: number;
  height: number;
  rotate: number;
  rotateY: number;
  scale: number;
  opacity: number;
  zIndex: number;
  pointerEvents: "auto" | "none";
}

export interface StageSize {
  width: number;
  height: number;
}

export interface LayoutOption {
  readonly id: MorphLayout;
  readonly label: string;
  readonly hint: string;
}

export interface CaptionBarProps {
  id: string;
  item: MorphItem | null;
  itemCount: number;
  isOpen: boolean;
  useFanClickPeek: boolean;
  layoutMeta?: LayoutOption;
}

export interface GridLayoutContext {
  items: readonly MorphItem[];
  stage: StageSize;
  isCompact: boolean;
  padX: number;
  padY: number;
}

export interface RadialLayoutContext {
  items: readonly MorphItem[];
  stage: StageSize;
  activeOffset: number;
  isCompact: boolean;
}

export interface LayoutSwitchProps {
  value: MorphLayout;
  options?: readonly LayoutOption[];
  onChange: (layout: MorphLayout) => void;
  orientation?: "vertical" | "horizontal";
  reducedMotion?: boolean | null;
}

export interface MorphCardProps {
  item: MorphItem;
  index: number;
  layout: MorphLayout;
  geometry: CardGeometry;
  isOpen: boolean;
  isFanPeeking?: boolean;
  isFanReturning?: boolean;
  isTabStop: boolean;
  isDragging: boolean;
  reducedMotion: boolean;
  onActivate: (id: string, index: number) => void;
  onHoverStart: (id: string) => void;
  onHoverEnd: (id: string) => void;
  onKeyDown: (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => void;
  registerRef: (index: number, node: HTMLButtonElement | null) => void;
}

export interface UseCardNavigationOptions {
  itemCount: number;
  isOpen: boolean;
  onSelectIndex: (index: number) => void;
  onCloseOpen: () => void;
}

export interface UseFanPeekOptions {
  activeLayout: MorphLayout;
  openId: string | null;
  useFanClickPeek: boolean;
}

export interface UseGalleryDragOptions {
  activeLayout: MorphLayout;
  isDragLayout: boolean;
  isBlocked: boolean;
  itemCount: number;
  safeActiveIndex: number;
  onCommitIndex: (index: number) => void;
}

export interface UseMorphGalleryOptions {
  items: MorphItem[];
  maxItems?: number;
  layouts?: readonly MorphLayout[];
  defaultLayout: MorphLayout;
  controlledLayout?: MorphLayout;
  onLayoutChange?: (layout: MorphLayout) => void;
  onOpen?: (item: MorphItem | null) => void;
}
