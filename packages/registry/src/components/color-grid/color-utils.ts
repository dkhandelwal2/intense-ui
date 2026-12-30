import { HslColor, RadialSwatch } from "./types";
import { DEFAULT_COLORS } from "./constants";

const HEX_SHORT_RE = /^#?([0-9a-f]{3})$/i;
const HEX_FULL_RE = /^#?([0-9a-f]{6})$/i;
const NON_HEX_RE = /[^0-9a-f]/gi;

export function sanitizeHexDraft(raw: string): string {
  const digits = raw.replace(NON_HEX_RE, "").slice(0, 6).toUpperCase();
  return `#${digits}`;
}

export const BLOOMING_OUTER_COLORS = [
  "#F7C13F", // yellow
  "#F59E0B", // amber-orange
  "#F97316", // orange
  "#FB6F54", // coral
  "#EF4444", // red-orange
  "#DC2645", // crimson
  "#FF0084", // magenta-pink
  "#C026D3", // purple-magenta
  "#8B5CF6", // violet
  "#3B82F6", // royal blue
  "#14B8A6", // teal
  "#22C55E", // green
];

export const BLOOMING_INNER_COLORS = [
  "#FEF3C7", // pale cream-yellow
  "#FED7AA", // pale peach
  "#FBCFE8", // blush pink
  "#E9D5FF", // pale lilac
  "#C7D2FE", // light periwinkle
  "#BBF7D0", // pale mint
];

export function normalizeHex(raw: string): string | null {
  const trimmed = raw.trim();
  const shortMatch = HEX_SHORT_RE.exec(trimmed);
  if (shortMatch) {
    const [r, g, b] = shortMatch[1].split("");
    return `#${r}${r}${g}${g}${b}${b}`.toUpperCase();
  }
  const fullMatch = HEX_FULL_RE.exec(trimmed);
  if (fullMatch) {
    return `#${fullMatch[1]}`.toUpperCase();
  }
  return null;
}

export function hexToHsl(hex: string): HslColor {
  const clean = normalizeHex(hex) ?? "#FF0084";
  const r = parseInt(clean.slice(1, 3), 16) / 255;
  const g = parseInt(clean.slice(3, 5), 16) / 255;
  const b = parseInt(clean.slice(5, 7), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  const l = (max + min) / 2;

  let h = 0;
  let s = 0;

  if (delta !== 0) {
    s = delta / (1 - Math.abs(2 * l - 1));
    if (max === r) {
      h = ((g - b) / delta) % 6;
    } else if (max === g) {
      h = (b - r) / delta + 2;
    } else {
      h = (r - g) / delta + 4;
    }
    h *= 60;
    if (h < 0) h += 360;
  }

  return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
}

export function hslToHex(h: number, s: number, l: number): string {
  const hue = ((h % 360) + 360) % 360;
  const sat = Math.max(0, Math.min(100, s)) / 100;
  const lig = Math.max(0, Math.min(100, l)) / 100;

  const c = (1 - Math.abs(2 * lig - 1)) * sat;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = lig - c / 2;

  let r = 0;
  let g = 0;
  let b = 0;

  if (hue < 60) [r, g, b] = [c, x, 0];
  else if (hue < 120) [r, g, b] = [x, c, 0];
  else if (hue < 180) [r, g, b] = [0, c, x];
  else if (hue < 240) [r, g, b] = [0, x, c];
  else if (hue < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];

  const toHex = (v: number) =>
    Math.round((v + m) * 255)
      .toString(16)
      .padStart(2, "0");

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

export function adjustHexLightness(hex: string, deltaL: number): string {
  if (deltaL === 0) return hex;
  const clean = normalizeHex(hex);
  if (!clean) return hex;
  const { h, s, l } = hexToHsl(clean);
  const nextL = Math.max(4, Math.min(96, l + deltaL));
  return hslToHex(h, s, nextL);
}

export function isLightColor(hex: string): boolean {
  const clean = normalizeHex(hex);
  if (!clean) return false;
  const r = parseInt(clean.slice(1, 3), 16);
  const g = parseInt(clean.slice(3, 5), 16);
  const b = parseInt(clean.slice(5, 7), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 165;
}

export function buildRadialRings(colors?: string[]): RadialSwatch[] {
  const isDefault =
    !colors ||
    (colors.length === DEFAULT_COLORS.length &&
      colors.every((c, i) => c === DEFAULT_COLORS[i]));

  if (isDefault) {
    const outer: RadialSwatch[] = BLOOMING_OUTER_COLORS.map((color, idx) => ({
      color,
      angleDeg: idx * 30 - 90,
      ring: "outer",
    }));
    const inner: RadialSwatch[] = BLOOMING_INNER_COLORS.map((color, idx) => ({
      color,
      angleDeg: idx * 60 - 75,
      ring: "inner",
    }));
    return [...outer, ...inner];
  }

  return colors.map((color, idx) => ({
    color,
    angleDeg: (idx / Math.max(colors.length, 1)) * 360 - 90,
    ring: "outer",
  }));
}
