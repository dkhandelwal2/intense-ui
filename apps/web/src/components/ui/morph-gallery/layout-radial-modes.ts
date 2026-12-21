import type { CardGeometry, MorphItem, StageSize } from "./types";

interface RadialLayoutContext {
  items: readonly MorphItem[];
  stage: StageSize;
  activeOffset: number;
  isCompact: boolean;
}

export function computeFanLayout({
  items,
  stage,
  isCompact,
}: RadialLayoutContext): CardGeometry[] {
  const count = items.length;
  const cardW = isCompact ? 86 : 110;
  const cardH = isCompact ? 120 : 154;
  const maxSpreadDeg = Math.min(42, Math.max(18, count * 3));
  const arcRadiusX = Math.min(stage.width * 0.34, isCompact ? 98 : 175);
  const arcDropY = isCompact ? 42 : 56;
  const centerX = (stage.width - cardW) / 2;
  const centerY = (stage.height - cardH) / 2 - 4;

  return items.map((_, i) => {
    const t = count <= 1 ? 0 : (i / (count - 1)) * 2 - 1;
    return {
      x: centerX + t * arcRadiusX,
      y: centerY + t * t * arcDropY,
      width: cardW,
      height: cardH,
      rotate: t * maxSpreadDeg,
      rotateY: 0,
      scale: 1,
      opacity: 1,
      zIndex: i + 1,
      pointerEvents: "auto",
    };
  });
}

export function computeCarouselLayout({
  items,
  stage,
  activeOffset,
  isCompact,
}: RadialLayoutContext): CardGeometry[] {
  const cardW = isCompact ? 148 : 178;
  const cardH = isCompact ? 196 : 236;
  const stepX = isCompact ? 160 : 196;
  const centerX = (stage.width - cardW) / 2;
  const centerY = (stage.height - cardH) / 2;

  return items.map((_, i) => {
    const offset = i - activeOffset;
    const abs = Math.abs(offset);
    const visible = abs <= 3.2;
    const opacity =
      abs <= 2.1 ? 1 : abs <= 3.2 ? Math.max(0.25, 1 - (abs - 2) * 0.6) : 0;

    return {
      x: centerX + offset * stepX,
      y: centerY,
      width: cardW,
      height: cardH,
      rotate: 0,
      rotateY: Math.max(-28, Math.min(28, -offset * 9)),
      scale: Math.max(0.78, 1 - abs * 0.055),
      opacity,
      zIndex: Math.round(120 - abs * 10),
      pointerEvents: visible ? "auto" : "none",
    };
  });
}

export function computeStackLayout({
  items,
  stage,
  activeOffset,
  isCompact,
}: RadialLayoutContext): CardGeometry[] {
  const cardW = isCompact ? 168 : 210;
  const cardH = isCompact ? 186 : 230;
  const centerX = (stage.width - cardW) / 2;
  const centerY = (stage.height - cardH) / 2;

  return items.map((_, i) => {
    const offset = i - activeOffset;
    if (offset < -0.5) {
      const peel = Math.min(2.2, Math.abs(offset));
      return {
        x: centerX - peel * (isCompact ? 130 : 190),
        y: centerY - peel * 18,
        width: cardW,
        height: cardH,
        rotate: -12 * peel,
        rotateY: 0,
        scale: Math.max(0.84, 1 - peel * 0.08),
        opacity: offset < -1.1 ? 0 : Math.max(0, 1 + offset * 0.9),
        zIndex: 350,
        pointerEvents: "none",
      };
    }

    const depth = Math.max(0, offset);
    const visible = depth <= 4.5;
    const tiltSign = i % 2 === 0 ? 1 : -1;
    return {
      x: centerX + depth * (isCompact ? 10 : 16),
      y: centerY + depth * 3,
      width: cardW,
      height: cardH,
      rotate: depth === 0 ? 0 : tiltSign * Math.min(10, 2.6 * depth),
      rotateY: 0,
      scale: Math.max(0.76, 1 - depth * 0.052),
      opacity: visible ? Math.max(0.28, 1 - depth * 0.16) : 0,
      zIndex: Math.round(300 - depth * 20),
      pointerEvents: depth <= 1.2 ? "auto" : "none",
    };
  });
}

export function computeOrbitLayout({
  items,
  stage,
  activeOffset,
  isCompact,
}: RadialLayoutContext): CardGeometry[] {
  const count = items.length;
  const cardW = isCompact ? 76 : 96;
  const cardH = isCompact ? 100 : 124;
  const radiusX = Math.min(stage.width * 0.36, isCompact ? 108 : 192);
  const radiusY = Math.min(stage.height * 0.3, isCompact ? 62 : 76);
  const centerX = (stage.width - cardW) / 2;
  const centerY = (stage.height - cardH) / 2;
  const stepRad = (2 * Math.PI) / Math.max(1, count);

  return items.map((_, i) => {
    const angle = (i - activeOffset) * stepRad;
    const sin = Math.sin(angle);
    const cos = Math.cos(angle);
    return {
      x: centerX + sin * radiusX,
      y: centerY + cos * radiusY,
      width: cardW,
      height: cardH,
      rotate: sin * 6,
      rotateY: sin * 28,
      scale: 0.68 + 0.36 * ((cos + 1) / 2),
      opacity: 0.36 + 0.64 * ((cos + 1) / 2),
      zIndex: Math.round(200 + 100 * cos),
      pointerEvents: "auto",
    };
  });
}

export function computeHelixLayout({
  items,
  stage,
  activeOffset,
  isCompact,
}: RadialLayoutContext): CardGeometry[] {
  const cardW = isCompact ? 82 : 104;
  const cardH = isCompact ? 110 : 138;
  const radiusX = Math.min(stage.width * 0.36, isCompact ? 96 : 185);
  const stepY = isCompact ? 14 : 18;
  const centerX = (stage.width - cardW) / 2;
  const centerY = (stage.height - cardH) / 2;

  return items.map((_, i) => {
    const offset = i - activeOffset;
    const theta = (offset * 30 * Math.PI) / 180;
    const cos = Math.cos(theta);
    const sin = Math.sin(theta);
    const edgeHidden = Math.abs(offset) > 5.2;
    const opacity = edgeHidden
      ? 0
      : cos >= 0
        ? 0.58 + 0.42 * cos
        : Math.max(0.2, 0.48 + cos * 0.25);

    return {
      x: centerX + sin * radiusX,
      y: centerY + offset * stepY,
      width: cardW,
      height: cardH,
      rotate: 0,
      rotateY: Math.trunc(sin * 42),
      scale: 0.8 + 0.2 * cos,
      opacity,
      zIndex: Math.round(200 + 100 * cos),
      pointerEvents: edgeHidden ? "none" : "auto",
    };
  });
}
