import { BENTO_COMPACT_SLOTS, BENTO_DESKTOP_SLOTS } from "./constants";
import type { CardGeometry, MorphItem, StageSize } from "./types";

interface GridLayoutContext {
  items: readonly MorphItem[];
  stage: StageSize;
  isCompact: boolean;
  padX: number;
  padY: number;
}

export function computeGridLayout({
  items,
  stage,
  isCompact,
  padX,
  padY,
}: GridLayoutContext): CardGeometry[] {
  const count = items.length;
  const cols = isCompact ? 3 : 4;
  const gap = isCompact ? 10 : 14;
  const maxGridW = Math.min(stage.width - padX * 2, isCompact ? 340 : 460);
  const rows = Math.ceil(count / cols);
  const cardWByWidth = (maxGridW - gap * (cols - 1)) / cols;
  const cardHByHeight =
    (stage.height - padY * 2 - gap * Math.max(0, rows - 1)) / Math.max(1, rows);
  const size = Math.max(48, Math.min(cardWByWidth, cardHByHeight));
  const totalW = cols * size + (cols - 1) * gap;
  const totalH = rows * size + Math.max(0, rows - 1) * gap;
  const startX = (stage.width - totalW) / 2;
  const startY = (stage.height - totalH) / 2;

  return items.map((_, i) => ({
    x: startX + (i % cols) * (size + gap),
    y: startY + Math.floor(i / cols) * (size + gap),
    width: size,
    height: size,
    rotate: 0,
    rotateY: 0,
    scale: 1,
    opacity: 1,
    zIndex: count - i,
    pointerEvents: "auto",
  }));
}

export function computeMasonryLayout({
  items,
  stage,
  isCompact,
  padX,
  padY,
}: GridLayoutContext): CardGeometry[] {
  const count = items.length;
  const cols = isCompact ? 3 : 4;
  const gap = isCompact ? 9 : 12;
  const totalW = Math.min(stage.width - padX * 2, isCompact ? 340 : 460);
  const colW = (totalW - gap * (cols - 1)) / cols;
  const startX = (stage.width - totalW) / 2;
  const colHeights = Array<number>(cols).fill(0);
  const raw = items.map((item, i) => {
    const targetCol = colHeights.indexOf(Math.min(...colHeights));
    const ratio = item.aspect ?? (i % 3 === 0 ? 1.28 : i % 2 === 0 ? 0.85 : 1.05);
    const height = Math.round(colW * Math.max(0.7, Math.min(1.42, ratio)));
    const entry = {
      x: startX + targetCol * (colW + gap),
      y: colHeights[targetCol],
      height,
    };
    colHeights[targetCol] += height + gap;
    return entry;
  });

  const maxH = Math.max(...colHeights) - gap;
  const fitScale = Math.min(1, (stage.height - padY * 2) / Math.max(1, maxH));
  const offsetY = (stage.height - maxH * fitScale) / 2;

  return raw.map((r, i) => ({
    x: stage.width / 2 + (r.x - stage.width / 2) * fitScale,
    y: offsetY + r.y * fitScale,
    width: colW * fitScale,
    height: r.height * fitScale,
    rotate: 0,
    rotateY: 0,
    scale: 1,
    opacity: 1,
    zIndex: count - i,
    pointerEvents: "auto",
  }));
}

export function computeListLayout({
  items,
  stage,
  isCompact,
  padX,
}: GridLayoutContext): CardGeometry[] {
  const count = items.length;
  const cols = isCompact ? 1 : 2;
  const gapX = 12;
  const gapY = 8;
  const listPadY = isCompact ? 14 : 18;
  const rowH = isCompact ? 46 : 44;
  const rows = Math.ceil(count / cols);
  const availW = stage.width - padX * 2;
  const colW = cols === 1 ? availW : (availW - gapX) / 2;
  const totalH = rows * rowH + Math.max(0, rows - 1) * gapY;
  const startY =
    totalH + listPadY * 2 <= stage.height
      ? (stage.height - totalH) / 2
      : listPadY;

  return items.map((_, i) => {
    const col = cols === 1 ? 0 : i % cols;
    const row = cols === 1 ? i : Math.floor(i / cols);
    return {
      x: padX + col * (colW + gapX),
      y: startY + row * (rowH + gapY),
      width: colW,
      height: rowH,
      rotate: 0,
      rotateY: 0,
      scale: 1,
      opacity: 1,
      zIndex: count - i,
      pointerEvents: "auto",
    };
  });
}

export function computeBentoLayout({
  items,
  stage,
  isCompact,
  padX,
}: GridLayoutContext): CardGeometry[] {
  const count = items.length;
  const gap = isCompact ? 8 : 10;
  const slots = isCompact ? BENTO_COMPACT_SLOTS : BENTO_DESKTOP_SLOTS;
  const cols = isCompact ? 3 : 6;
  const rows = isCompact ? 4 : 3;
  const availW = stage.width - padX * 2;
  const availH = stage.height - (isCompact ? 28 : 40);
  const cellW = (availW - gap * (cols - 1)) / cols;
  const cellH = (availH - gap * (rows - 1)) / rows;
  const startX = padX;
  const startY = (stage.height - availH) / 2;

  return items.map((_, i) => {
    const slot = slots[i];
    if (!slot) {
      return {
        x: stage.width / 2 - cellW / 2,
        y: stage.height / 2 - cellH / 2,
        width: cellW,
        height: cellH,
        rotate: 0,
        rotateY: 0,
        scale: 0.7,
        opacity: 0,
        zIndex: 0,
        pointerEvents: "none",
      };
    }
    return {
      x: startX + slot.col * (cellW + gap),
      y: startY + slot.row * (cellH + gap),
      width: slot.colSpan * cellW + (slot.colSpan - 1) * gap,
      height: slot.rowSpan * cellH + (slot.rowSpan - 1) * gap,
      rotate: 0,
      rotateY: 0,
      scale: 1,
      opacity: 1,
      zIndex: count - i,
      pointerEvents: "auto",
    };
  });
}
