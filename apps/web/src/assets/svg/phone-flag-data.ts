export const H_TRICOLORS: Readonly<Record<string, readonly [string, string, string]>> = {
  DE: ["#18181b", "#dc2626", "#facc15"],
  NL: ["#dc2626", "#ffffff", "#1d4ed8"],
  RU: ["#ffffff", "#1d4ed8", "#dc2626"],
  ES: ["#dc2626", "#facc15", "#dc2626"],
  AT: ["#dc2626", "#ffffff", "#dc2626"],
  HU: ["#dc2626", "#ffffff", "#15803d"],
  EG: ["#dc2626", "#ffffff", "#18181b"],
  CO: ["#facc15", "#1d4ed8", "#dc2626"],
  LT: ["#fdb913", "#006a44", "#c1272d"],
  LU: ["#ea2839", "#ffffff", "#00a1de"],
};

export const V_TRICOLORS: Readonly<Record<string, readonly [string, string, string]>> = {
  FR: ["#1d4ed8", "#ffffff", "#dc2626"],
  IT: ["#16a34a", "#ffffff", "#dc2626"],
  IE: ["#16a34a", "#ffffff", "#f97316"],
  BE: ["#18181b", "#facc15", "#dc2626"],
  MX: ["#15803d", "#ffffff", "#dc2626"],
  NG: ["#15803d", "#ffffff", "#15803d"],
  RO: ["#1d4ed8", "#facc15", "#dc2626"],
  PE: ["#dc2626", "#ffffff", "#dc2626"],
};

export const H_BICOLORS: Readonly<Record<string, readonly [string, string]>> = {
  UA: ["#0284c7", "#facc15"],
  PL: ["#ffffff", "#dc2626"],
  ID: ["#dc2626", "#ffffff"],
};

export const NORDIC_CROSS: Readonly<Record<string, readonly [string, string, string?]>> = {
  SE: ["#0284c7", "#facc15"],
  NO: ["#dc2626", "#ffffff", "#1e3a8a"],
  DK: ["#dc2626", "#ffffff"],
  FI: ["#ffffff", "#1d4ed8"],
  IS: ["#02529c", "#ffffff", "#dc1e35"],
};

/** 5-pointed star polygon points string centered at (cx, cy). */
export function starPoints(cx: number, cy: number, outerR: number, innerR = outerR * 0.4): string {
  return Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    return `${(cx + r * Math.cos(angle)).toFixed(2)},${(cy + r * Math.sin(angle)).toFixed(2)}`;
  }).join(" ");
}

/** Converts an ISO 3166-1 alpha-2 code to its regional-indicator emoji fallback. */
export function toFlagEmoji(code: string): string {
  return code
    .toUpperCase()
    .replace(/[A-Z]/g, (ch) => String.fromCodePoint(127397 + ch.charCodeAt(0)));
}
