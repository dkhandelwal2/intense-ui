import { STAGE_COMPACT_BREAKPOINT } from "./constants";
import {
  computeBentoLayout,
  computeGridLayout,
  computeListLayout,
  computeMasonryLayout,
} from "./layout-grid-modes";
import {
  computeCarouselLayout,
  computeFanLayout,
  computeHelixLayout,
  computeOrbitLayout,
  computeStackLayout,
} from "./layout-radial-modes";
import type { CardGeometry, MorphItem, MorphLayout, StageSize } from "./types";

export {
  CARD_SPRING,
  DEFAULT_MORPH_ITEMS,
  FAN_PEEK_SPRING,
  LAYOUT_OPTIONS,
  SWITCH_PILL_SPRING,
} from "./constants";

export function clampIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return Math.max(0, Math.min(length - 1, index));
}

export function getOpenGeometry(stage: StageSize): CardGeometry {
  const isCompact = stage.width < STAGE_COMPACT_BREAKPOINT;
  const width = isCompact
    ? Math.max(220, stage.width - 24)
    : Math.min(430, stage.width - 48);
  const height = isCompact
    ? Math.max(230, stage.height - 20)
    : Math.min(286, stage.height - 24);

  return {
    x: (stage.width - width) / 2,
    y: (stage.height - height) / 2,
    width,
    height,
    rotate: 0,
    rotateY: 0,
    scale: 1,
    opacity: 1,
    zIndex: 1000,
    pointerEvents: "auto",
  };
}

export function getListContentHeight(
  count: number,
  stageWidth: number
): number {
  if (count <= 0) return 0;
  const isCompact = stageWidth < STAGE_COMPACT_BREAKPOINT;
  const cols = isCompact ? 1 : 2;
  const padY = isCompact ? 14 : 18;
  const gapY = 8;
  const rowH = isCompact ? 46 : 44;
  const rows = Math.ceil(count / cols);
  return padY * 2 + rows * rowH + Math.max(0, rows - 1) * gapY;
}

export function computeCardGeometries(
  items: readonly MorphItem[],
  layout: MorphLayout,
  stage: StageSize,
  activeOffset: number,
  openId: string | null,
  peekId: string | null = null
): CardGeometry[] {
  if (items.length === 0) return [];

  const isCompact = stage.width < STAGE_COMPACT_BREAKPOINT;
  const baseGeometries = computeBaseLayout(
    items,
    layout,
    stage,
    activeOffset,
    isCompact
  );

  if (openId) {
    const openGeo = getOpenGeometry(stage);
    return baseGeometries.map((geo, i) =>
      items[i].id === openId
        ? openGeo
        : {
            ...geo,
            scale: geo.scale * 0.94,
            opacity: geo.opacity * 0.16,
            zIndex: Math.min(geo.zIndex, 10),
            pointerEvents: "none",
          }
    );
  }

  if (layout === "fan" && peekId) {
    const peekIndex = items.findIndex((item) => item.id === peekId);
    if (peekIndex !== -1) {
      return baseGeometries.map((geo, i) => {
        if (i === peekIndex) {
          return {
            ...geo,
            y: geo.y - (isCompact ? 28 : 40),
            rotate: geo.rotate * 0.18,
            scale: 1.09,
            zIndex: 400,
          };
        }
        const dir = i < peekIndex ? -1 : 1;
        const dist = Math.abs(i - peekIndex);
        const push = isCompact ? 8 : 14;
        return {
          ...geo,
          x: geo.x + dir * (push / Math.max(1, dist)),
          opacity: dist <= 2 ? 0.94 : 0.88,
        };
      });
    }
  }

  return baseGeometries;
}

function computeBaseLayout(
  items: readonly MorphItem[],
  layout: MorphLayout,
  stage: StageSize,
  activeOffset: number,
  isCompact: boolean
): CardGeometry[] {
  const padX = isCompact ? 16 : 28;
  const padY = isCompact ? 20 : 28;
  const gridCtx = { items, stage, isCompact, padX, padY };
  const radialCtx = { items, stage, activeOffset, isCompact };

  switch (layout) {
    case "grid":
      return computeGridLayout(gridCtx);
    case "masonry":
      return computeMasonryLayout(gridCtx);
    case "list":
      return computeListLayout(gridCtx);
    case "bento":
      return computeBentoLayout(gridCtx);
    case "fan":
      return computeFanLayout(radialCtx);
    case "carousel":
      return computeCarouselLayout(radialCtx);
    case "stack":
      return computeStackLayout(radialCtx);
    case "orbit":
      return computeOrbitLayout(radialCtx);
    case "helix":
      return computeHelixLayout(radialCtx);
  }
}
