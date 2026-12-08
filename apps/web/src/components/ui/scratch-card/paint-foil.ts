import { SCRATCH_FOIL_GRADIENTS, resolveCssColor } from "./constants";
import type { ScratchCardFoilPreset, ScratchCardVariant } from "./types";

interface PaintSurfaceOptions {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  variant: ScratchCardVariant;
  foilPreset: ScratchCardFoilPreset;
  coverColor?: string;
  coverText?: string;
}

function paintBaseFoil(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  foilPreset: ScratchCardFoilPreset,
  coverColor?: string
) {
  if (coverColor) {
    ctx.fillStyle = resolveCssColor(coverColor);
    ctx.fillRect(0, 0, width, height);
    return;
  }
  const [c1, c2, c3] = SCRATCH_FOIL_GRADIENTS[foilPreset];
  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, resolveCssColor(c1, "#e4e4e7"));
  grad.addColorStop(0.5, resolveCssColor(c2, "#a1a1aa"));
  grad.addColorStop(1, resolveCssColor(c3, "#d4d4d8"));
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  fill: string
) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(cx, cy - r);
  ctx.quadraticCurveTo(cx, cy, cx + r, cy);
  ctx.quadraticCurveTo(cx, cy, cx, cy + r);
  ctx.quadraticCurveTo(cx, cy, cx - r, cy);
  ctx.quadraticCurveTo(cx, cy, cx, cy - r);
  ctx.fill();
}

/**
 * Variant 1 (Reference 1): Royal Blue Gift Card with crisp white cross-ribbon,
 * outlined white bow, diagonal glossy sheen, and 4x3 dot matrix.
 */
function paintGiftRibbon(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  foilPreset: ScratchCardFoilPreset,
  coverColor?: string
) {
  if (coverColor) {
    ctx.fillStyle = resolveCssColor(coverColor);
    ctx.fillRect(0, 0, width, height);
  } else if (foilPreset === "obsidian") {
    paintBaseFoil(ctx, width, height, "obsidian");
  } else if (foilPreset === "gold") {
    paintBaseFoil(ctx, width, height, "gold");
  } else {
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#1d6bf3");
    grad.addColorStop(1, "#0d47d9");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  }

  // Subtle diagonal glossy sheen across bottom-right half
  ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
  ctx.beginPath();
  ctx.moveTo(width, 0);
  ctx.lineTo(width, height);
  ctx.lineTo(width * 0.25, height);
  ctx.closePath();
  ctx.fill();

  // 4x3 dot matrix in bottom-right corner
  ctx.fillStyle = "rgba(255, 255, 255, 0.24)";
  const startX = width - 82;
  const startY = height - 48;
  for (let row = 0; row < 3; row += 1) {
    for (let col = 0; col < 4; col += 1) {
      ctx.beginPath();
      ctx.arc(startX + col * 18, startY + row * 14, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const ribbonX = Math.round(width * 0.27);
  const ribbonY = Math.round(height * 0.44);
  const bandW = 16;

  // Soft drop shadow behind white ribbons
  ctx.fillStyle = "rgba(10, 30, 90, 0.16)";
  ctx.fillRect(0, ribbonY - bandW / 2 + 2, width, bandW);
  ctx.fillRect(ribbonX - bandW / 2 + 2, 0, bandW, height);

  // Crisp white cross-ribbon bands
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, ribbonY - bandW / 2, width, bandW);
  ctx.fillRect(ribbonX - bandW / 2, 0, bandW, height);

  // Outlined white bow loops + tails at intersection
  ctx.save();
  ctx.strokeStyle = "#ffffff";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = 7;

  // Left loop
  ctx.beginPath();
  ctx.moveTo(ribbonX - 3, ribbonY);
  ctx.bezierCurveTo(ribbonX - 34, ribbonY - 26, ribbonX - 42, ribbonY + 8, ribbonX - 4, ribbonY + 1);
  ctx.stroke();

  // Right loop
  ctx.beginPath();
  ctx.moveTo(ribbonX + 3, ribbonY);
  ctx.bezierCurveTo(ribbonX + 34, ribbonY - 26, ribbonX + 42, ribbonY + 8, ribbonX + 4, ribbonY + 1);
  ctx.stroke();

  // Ribbon tails
  ctx.lineWidth = 7.5;
  ctx.beginPath();
  ctx.moveTo(ribbonX - 2, ribbonY + 3);
  ctx.lineTo(ribbonX - 22, ribbonY + 26);
  ctx.moveTo(ribbonX + 2, ribbonY + 3);
  ctx.lineTo(ribbonX + 22, ribbonY + 26);
  ctx.stroke();

  // Subtle inner knot highlight
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(ribbonX, ribbonY, 7.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Variant 2 (Reference 2): Brushed Gold Foil with stitched dashed border,
 * embossed coin-star medallion, 4-point sparkles, and bold "SCRATCH ME" text.
 */
function paintStitchedGoldFoil(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  foilPreset: ScratchCardFoilPreset,
  coverColor?: string,
  coverText?: string
) {
  if (coverColor) {
    ctx.fillStyle = resolveCssColor(coverColor);
    ctx.fillRect(0, 0, width, height);
  } else if (foilPreset === "silver" || foilPreset === "obsidian" || foilPreset === "theme") {
    paintBaseFoil(ctx, width, height, foilPreset);
  } else {
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#fde047");
    grad.addColorStop(0.5, "#facc15");
    grad.addColorStop(1, "#eab308");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  }

  const isDark = foilPreset === "obsidian";

  // Diagonal brushed metallic sheen
  ctx.strokeStyle = isDark ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.22)";
  ctx.lineWidth = 1;
  for (let offset = -height; offset < width + height; offset += 12) {
    ctx.beginPath();
    ctx.moveTo(offset, 0);
    ctx.lineTo(offset + height * 0.65, height);
    ctx.stroke();
  }

  // Subtle metallic grain speckles
  ctx.fillStyle = isDark ? "rgba(255,255,255,0.07)" : "rgba(161, 98, 7, 0.14)";
  for (let i = 0; i < 110; i += 1) {
    const gx = ((i * 73) % 97) / 97 * width;
    const gy = ((i * 41) % 89) / 89 * height;
    ctx.fillRect(gx, gy, 1.5, 1.5);
  }

  // Stitched dashed rounded border
  ctx.save();
  ctx.strokeStyle = isDark ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.72)";
  ctx.lineWidth = 1.6;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.roundRect(10, 10, width - 20, height - 20, 16);
  ctx.stroke();
  ctx.restore();

  // Decorative 4-point sparkles
  drawFourPointStar(ctx, width * 0.89, height * 0.16, 6, "rgba(255,255,255,0.85)");
  drawFourPointStar(ctx, width * 0.56, height * 0.22, 5, "rgba(255,255,255,0.72)");
  drawFourPointStar(ctx, width * 0.78, height * 0.82, 7, "rgba(255,255,255,0.88)");
  drawFourPointStar(ctx, width * 0.34, height * 0.82, 4, "rgba(255,255,255,0.65)");

  // Embossed coin-star medallion above text
  const cx = width / 2;
  const cy = height * 0.37;
  ctx.save();
  ctx.fillStyle = isDark ? "rgba(255,255,255,0.12)" : "rgba(180, 120, 10, 0.24)";
  ctx.beginPath();
  ctx.arc(cx, cy, 17, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = isDark ? "rgba(255,255,255,0.2)" : "#fde047";
  ctx.strokeStyle = isDark ? "rgba(255,255,255,0.4)" : "#ca8a04";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(cx, cy, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // 5-point star inside coin
  ctx.fillStyle = isDark ? "#ffffff" : "#2e1065";
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    const rad = i % 2 === 0 ? 6.5 : 2.8;
    const sx = cx + Math.cos(angle) * rad;
    const sy = cy + Math.sin(angle) * rad;
    if (i === 0) ctx.moveTo(sx, sy);
    else ctx.lineTo(sx, sy);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Bold tracked label
  const label = (coverText || "SCRATCH ME").toUpperCase();
  ctx.fillStyle = isDark ? "rgba(255,255,255,0.92)" : "#2e1065";
  ctx.font = "800 18px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, width / 2, height * 0.62);
}

/**
 * Variant 3 (Reference 3): Warm Amber Notched Ticket with center medallion
 * and minimalist white gift box tied with a golden ribbon.
 */
function paintGiftTicket(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  foilPreset: ScratchCardFoilPreset,
  coverColor?: string
) {
  if (coverColor) {
    ctx.fillStyle = resolveCssColor(coverColor);
    ctx.fillRect(0, 0, width, height);
  } else if (foilPreset === "silver" || foilPreset === "obsidian") {
    paintBaseFoil(ctx, width, height, foilPreset);
  } else {
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#fbbf24");
    grad.addColorStop(1, "#f59e0b");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  }

  const cx = width / 2;
  const cy = height / 2;

  // Center subtle circular medallion
  ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
  ctx.beginPath();
  ctx.arc(cx, cy, Math.min(width, height) * 0.31, 0, Math.PI * 2);
  ctx.fill();

  // Minimalist white gift box with amber ribbon
  const boxW = 54;
  const boxH = 42;
  const lidH = 12;
  const left = cx - boxW / 2;
  const top = cy - boxH / 2 + 4;

  // Soft shadow under box
  ctx.fillStyle = "rgba(0,0,0,0.08)";
  ctx.beginPath();
  ctx.roundRect(left + 2, top + 3, boxW, boxH, 4);
  ctx.fill();

  // Box base
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.roundRect(left, top + lidH + 2, boxW, boxH - lidH - 2, [0, 0, 4, 4]);
  ctx.fill();

  // Box lid
  ctx.beginPath();
  ctx.roundRect(left - 3, top, boxW + 6, lidH, 3);
  ctx.fill();

  // Vertical golden ribbon on gift box
  ctx.fillStyle = "#f59e0b";
  ctx.fillRect(cx - 4, top, 8, boxH);

  // Gift bow loops on top of lid
  ctx.strokeStyle = "#fde68a";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(cx - 8, top - 4, 7, 4.5, -0.35, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(cx + 8, top - 4, 7, 4.5, 0.35, 0, Math.PI * 2);
  ctx.stroke();
}

function paintHolographicFoil(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  coverText?: string
) {
  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, "#22d3ee");
  grad.addColorStop(0.28, "#818cf8");
  grad.addColorStop(0.55, "#f472b6");
  grad.addColorStop(0.8, "#fbbf24");
  grad.addColorStop(1, "#34d399");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  for (let offset = -height; offset < width + height; offset += 24) {
    ctx.fillStyle = "rgba(255,255,255,0.14)";
    ctx.beginPath();
    ctx.moveTo(offset, 0);
    ctx.lineTo(offset + 8, 0);
    ctx.lineTo(offset + height * 0.7 + 8, height);
    ctx.lineTo(offset + height * 0.7, height);
    ctx.closePath();
    ctx.fill();
  }

  drawFourPointStar(ctx, width * 0.16, height * 0.24, 6, "rgba(255,255,255,0.85)");
  drawFourPointStar(ctx, width * 0.82, height * 0.22, 7, "rgba(255,255,255,0.85)");
  drawFourPointStar(ctx, width * 0.24, height * 0.78, 5, "rgba(255,255,255,0.85)");
  drawFourPointStar(ctx, width * 0.78, height * 0.76, 6, "rgba(255,255,255,0.85)");

  if (coverText) {
    ctx.fillStyle = "rgba(255,255,255,0.95)";
    ctx.font = "700 14px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(coverText, width / 2, height / 2);
  }
}

export function paintScratchSurface({
  ctx,
  width,
  height,
  variant,
  foilPreset,
  coverColor,
  coverText,
}: PaintSurfaceOptions) {
  if (variant === "gift-ribbon") {
    paintGiftRibbon(ctx, width, height, foilPreset, coverColor);
    if (coverText && coverText !== "Scratch to reveal") {
      ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
      ctx.font = "600 11px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "left";
      ctx.textBaseline = "bottom";
      ctx.fillText(coverText, Math.round(width * 0.27) + 22, height - 18);
    }
    return;
  }

  if (variant === "lottery-ticket") {
    paintGiftTicket(ctx, width, height, foilPreset, coverColor);
    return;
  }

  if (variant === "holographic") {
    paintHolographicFoil(ctx, width, height, coverText);
    return;
  }

  paintStitchedGoldFoil(ctx, width, height, foilPreset, coverColor, coverText);
}
