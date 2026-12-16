"use client";

import React, { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export type FlagCountryCode = string;

export interface PhoneFlagIconProps {
  readonly code: FlagCountryCode;
  readonly className?: string;
  readonly wave?: boolean;
}

const H_TRICOLORS: Record<string, [string, string, string]> = {
  DE: ["#18181b", "#dc2626", "#facc15"],
  NL: ["#dc2626", "#ffffff", "#1d4ed8"],
  RU: ["#ffffff", "#1d4ed8", "#dc2626"],
  AT: ["#dc2626", "#ffffff", "#dc2626"],
  CO: ["#facc15", "#1d4ed8", "#dc2626"],
  AR: ["#38bdf8", "#ffffff", "#38bdf8"],
  HU: ["#dc2626", "#ffffff", "#16a34a"],
  BG: ["#ffffff", "#16a34a", "#dc2626"],
  EE: ["#0284c7", "#18181b", "#ffffff"],
  LT: ["#facc15", "#16a34a", "#dc2626"],
  LU: ["#dc2626", "#ffffff", "#38bdf8"],
};

const V_TRICOLORS: Record<string, [string, string, string]> = {
  FR: ["#1d4ed8", "#ffffff", "#dc2626"],
  IT: ["#16a34a", "#ffffff", "#dc2626"],
  NG: ["#15803d", "#ffffff", "#15803d"],
  BE: ["#18181b", "#facc15", "#dc2626"],
  IE: ["#16a34a", "#ffffff", "#f97316"],
  RO: ["#1e3a8a", "#facc15", "#dc2626"],
};

function starPoints(cx: number, cy: number, outerR: number, innerR = outerR * 0.4): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i += 1) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(cx + r * Math.cos(angle)).toFixed(2)},${(cy + r * Math.sin(angle)).toFixed(2)}`);
  }
  return pts.join(" ");
}

const NORDIC_CROSS: Record<string, [string, string, string?]> = {
  SE: ["#0284c7", "#facc15"],
  DK: ["#dc2626", "#ffffff"],
  FI: ["#ffffff", "#1d4ed8"],
  NO: ["#dc2626", "#ffffff", "#1d4ed8"],
  IS: ["#0284c7", "#ffffff", "#dc2626"],
};

function toFlagEmoji(code: string): string {
  const upper = code.toUpperCase();
  if (!/^[A-Z]{2}$/.test(upper)) return "🏳️";
  return String.fromCodePoint(
    127397 + upper.charCodeAt(0),
    127397 + upper.charCodeAt(1)
  );
}

function renderFlagArtwork(code: string) {
  const upper = code.toUpperCase();
  const hTri = H_TRICOLORS[upper];
  if (hTri) {
    return (
      <>
        <rect width="36" height="8" fill={hTri[0]} />
        <rect y="8" width="36" height="8" fill={hTri[1]} />
        <rect y="16" width="36" height="8" fill={hTri[2]} />
      </>
    );
  }

  const vTri = V_TRICOLORS[upper];
  if (vTri) {
    return (
      <>
        <rect width="12" height="24" fill={vTri[0]} />
        <rect x="12" width="12" height="24" fill={vTri[1]} />
        <rect x="24" width="12" height="24" fill={vTri[2]} />
      </>
    );
  }

  const nordic = NORDIC_CROSS[upper];
  if (nordic) {
    return (
      <>
        <rect width="36" height="24" fill={nordic[0]} />
        <rect x="10" width="5" height="24" fill={nordic[1]} />
        <rect y="9.5" width="36" height="5" fill={nordic[1]} />
        {nordic[2] && (
          <>
            <rect x="11.2" width="2.6" height="24" fill={nordic[2]} />
            <rect y="10.7" width="36" height="2.6" fill={nordic[2]} />
          </>
        )}
      </>
    );
  }

  switch (upper) {
    case "US":
      return (
        <>
          <rect width="36" height="24" fill="#ffffff" />
          {[0, 4.8, 9.6, 14.4, 19.2].map((y) => (
            <rect key={y} y={y} width="36" height="2.4" fill="#dc2626" />
          ))}
          <rect width="16" height="13" fill="#1d4ed8" />
          {[4, 8, 12].map((x) => (
            <React.Fragment key={x}>
              <circle cx={x} cy="3.5" r="0.85" fill="#fff" />
              <circle cx={x} cy="9.5" r="0.85" fill="#fff" />
            </React.Fragment>
          ))}
          <circle cx="6" cy="6.5" r="0.85" fill="#fff" />
          <circle cx="10" cy="6.5" r="0.85" fill="#fff" />
        </>
      );
    case "IN":
      return (
        <>
          <rect width="36" height="8" fill="#FF9933" />
          <rect y="8" width="36" height="8" fill="#ffffff" />
          <rect y="16" width="36" height="8" fill="#138808" />
          <circle cx="18" cy="12" r="2.8" fill="none" stroke="#000080" strokeWidth="0.7" />
          <circle cx="18" cy="12" r="0.6" fill="#000080" />
          {[0, 30, 60, 90, 120, 150].map((deg) => (
            <line
              key={deg}
              x1="18"
              y1="9.3"
              x2="18"
              y2="14.7"
              stroke="#000080"
              strokeWidth="0.4"
              transform={`rotate(${deg} 18 12)`}
            />
          ))}
        </>
      );
    case "JP":
      return (
        <>
          <rect width="36" height="24" fill="#ffffff" />
          <circle cx="18" cy="12" r="6" fill="#dc2626" />
        </>
      );
    case "BR":
      return (
        <>
          <rect width="36" height="24" fill="#16a34a" />
          <polygon points="18,3 32,12 18,21 4,12" fill="#facc15" />
          <circle cx="18" cy="12" r="4.6" fill="#1d4ed8" />
          <path d="M13.8 11.2c2.5-1 5.8-.7 8.4.8" stroke="#fff" strokeWidth="1" fill="none" />
        </>
      );
    case "GB":
      return (
        <>
          <rect width="36" height="24" fill="#1e3a8a" />
          <path d="M0 0L36 24M36 0L0 24" stroke="#fff" strokeWidth="3.6" />
          <path d="M0 0L36 24M36 0L0 24" stroke="#dc2626" strokeWidth="1.8" />
          <path d="M18 0V24M0 12H36" stroke="#fff" strokeWidth="5.5" />
          <path d="M18 0V24M0 12H36" stroke="#dc2626" strokeWidth="3.2" />
        </>
      );
    case "AU":
      return (
        <>
          <rect width="36" height="24" fill="#012169" />
          <path d="M0 0L18 12M18 0L0 12" stroke="#fff" strokeWidth="2.2" />
          <path d="M0 0L18 12M18 0L0 12" stroke="#dc2626" strokeWidth="1.1" />
          <path d="M9 0V12M0 6H18" stroke="#fff" strokeWidth="3.2" />
          <path d="M9 0V12M0 6H18" stroke="#dc2626" strokeWidth="1.8" />
          <polygon points={starPoints(9, 17.5, 2.6)} fill="#ffffff" />
          <polygon points={starPoints(27, 5, 1.5)} fill="#ffffff" />
          <polygon points={starPoints(23.5, 10.5, 1.5)} fill="#ffffff" />
          <polygon points={starPoints(30.5, 9.5, 1.5)} fill="#ffffff" />
          <polygon points={starPoints(27, 17.5, 1.5)} fill="#ffffff" />
          <polygon points={starPoints(29, 13.5, 1)} fill="#ffffff" />
        </>
      );
    case "NZ":
      return (
        <>
          <rect width="36" height="24" fill="#012169" />
          <path d="M0 0L18 12M18 0L0 12" stroke="#fff" strokeWidth="2.2" />
          <path d="M0 0L18 12M18 0L0 12" stroke="#dc2626" strokeWidth="1.1" />
          <path d="M9 0V12M0 6H18" stroke="#fff" strokeWidth="3.2" />
          <path d="M9 0V12M0 6H18" stroke="#dc2626" strokeWidth="1.8" />
          {[
            [27, 5.5],
            [23, 10.5],
            [31, 9.5],
            [27, 17.5],
          ].map(([cx, cy]) => (
            <polygon
              key={`${cx}-${cy}`}
              points={starPoints(cx, cy, 1.8)}
              fill="#dc2626"
              stroke="#ffffff"
              strokeWidth="0.6"
            />
          ))}
        </>
      );
    case "TH":
      return (
        <>
          <rect width="36" height="4" fill="#dc2626" />
          <rect y="4" width="36" height="4" fill="#ffffff" />
          <rect y="8" width="36" height="8" fill="#1e3a8a" />
          <rect y="16" width="36" height="4" fill="#ffffff" />
          <rect y="20" width="36" height="4" fill="#dc2626" />
        </>
      );
    case "CA":
      return (
        <>
          <rect width="9" height="24" fill="#d80621" />
          <rect x="9" width="18" height="24" fill="#ffffff" />
          <rect x="27" width="9" height="24" fill="#d80621" />
          <path
            d="M18 5.2L16.8 7.5L15.1 7.1L15.7 10.6L13.5 9.6L13.1 10.8L11.2 10.5L11.7 12.6L10.8 13.3L13.6 15.6L13.2 16.9L17.4 16.4V19.2H18.6V16.4L22.8 16.9L22.4 15.6L25.2 13.3L24.3 12.6L24.8 10.5L22.9 10.8L22.5 9.6L20.3 10.6L20.9 7.1L19.2 7.5Z"
            fill="#d80621"
          />
        </>
      );
    case "AE":
      return (
        <>
          <rect x="9" width="27" height="8" fill="#16a34a" />
          <rect x="9" y="8" width="27" height="8" fill="#ffffff" />
          <rect x="9" y="16" width="27" height="8" fill="#18181b" />
          <rect width="9" height="24" fill="#dc2626" />
        </>
      );
    case "SG":
      return (
        <>
          <rect width="36" height="12" fill="#dc2626" />
          <rect y="12" width="36" height="12" fill="#ffffff" />
          <circle cx="8.5" cy="6" r="3.8" fill="#fff" />
          <circle cx="10.2" cy="6" r="3.3" fill="#dc2626" />
          {[
            [11.5, 3.8],
            [13.8, 5.4],
            [13, 8],
            [10, 8],
            [9.2, 5.4],
          ].map(([cx, cy]) => (
            <polygon key={`${cx}-${cy}`} points={starPoints(cx, cy, 0.9)} fill="#ffffff" />
          ))}
        </>
      );
    case "TR":
      return (
        <>
          <rect width="36" height="24" fill="#dc2626" />
          <circle cx="14.5" cy="12" r="5" fill="#fff" />
          <circle cx="16" cy="12" r="4" fill="#dc2626" />
          <polygon points={starPoints(21, 12, 2.2)} fill="#ffffff" />
        </>
      );
    case "CN":
      return (
        <>
          <rect width="36" height="24" fill="#de2910" />
          <polygon points={starPoints(7.5, 6.8, 3.2)} fill="#ffde00" />
          <polygon points={starPoints(12.8, 3.2, 1.1)} fill="#ffde00" />
          <polygon points={starPoints(14.8, 5.6, 1.1)} fill="#ffde00" />
          <polygon points={starPoints(14.8, 8.6, 1.1)} fill="#ffde00" />
          <polygon points={starPoints(12.8, 10.8, 1.1)} fill="#ffde00" />
        </>
      );
    case "CH":
      return (
        <>
          <rect width="36" height="24" fill="#dc2626" />
          <rect x="15.5" y="5.5" width="5" height="13" fill="#ffffff" />
          <rect x="11.5" y="9.5" width="13" height="5" fill="#ffffff" />
        </>
      );
    case "UA":
      return (
        <>
          <rect width="36" height="12" fill="#0284c7" />
          <rect y="12" width="36" height="12" fill="#facc15" />
        </>
      );
    case "PL":
      return (
        <>
          <rect width="36" height="12" fill="#ffffff" />
          <rect y="12" width="36" height="12" fill="#dc2626" />
        </>
      );
    case "ID":
      return (
        <>
          <rect width="36" height="12" fill="#dc2626" />
          <rect y="12" width="36" height="12" fill="#ffffff" />
        </>
      );
    case "PK":
      return (
        <>
          <rect width="9" height="24" fill="#ffffff" />
          <rect x="9" width="27" height="24" fill="#15803d" />
          <circle cx="22" cy="12" r="4.6" fill="#fff" />
          <circle cx="23.5" cy="11" r="3.9" fill="#15803d" />
          <polygon points={starPoints(24.8, 9.6, 1.5)} fill="#ffffff" />
        </>
      );
    case "BD":
      return (
        <>
          <rect width="36" height="24" fill="#15803d" />
          <circle cx="16" cy="12" r="5.5" fill="#dc2626" />
        </>
      );
    case "GR":
      return (
        <>
          <rect width="36" height="24" fill="#0284c7" />
          {[3, 9, 15, 21].map((y) => (
            <rect key={y} y={y} width="36" height="2.6" fill="#ffffff" />
          ))}
          <rect width="14" height="13" fill="#0284c7" />
          <rect x="5.5" width="3" height="13" fill="#ffffff" />
          <rect y="5" width="14" height="3" fill="#ffffff" />
        </>
      );
    case "ZA":
      return (
        <>
          <rect width="36" height="12" fill="#de3831" />
          <rect y="12" width="36" height="12" fill="#002395" />
          <path d="M0 0L16 12L0 24" stroke="#ffffff" strokeWidth="4.4" fill="none" />
          <path d="M16 12H36" stroke="#ffffff" strokeWidth="4.4" />
          <path d="M0 0L16 12L0 24" stroke="#007a4d" strokeWidth="2.8" fill="none" />
          <path d="M16 12H36" stroke="#007a4d" strokeWidth="2.8" />
          <polygon points="0,3 11.5,12 0,21" fill="#ffb612" />
          <polygon points="0,4.8 9.2,12 0,19.2" fill="#18181b" />
        </>
      );
    case "VN":
      return (
        <>
          <rect width="36" height="24" fill="#dc2626" />
          <polygon points={starPoints(18, 12, 5.8)} fill="#facc15" />
        </>
      );
    case "KM":
      return (
        <>
          <rect width="36" height="6" fill="#ffc61e" />
          <rect y="6" width="36" height="6" fill="#ffffff" />
          <rect y="12" width="36" height="6" fill="#ce1126" />
          <rect y="18" width="36" height="6" fill="#3a75c4" />
          <polygon points="0,0 18,12 0,24" fill="#3d8e33" />
          <circle cx="7.2" cy="12" r="4.4" fill="#ffffff" />
          <circle cx="8.9" cy="12" r="3.9" fill="#3d8e33" />
          {[7.8, 10.6, 13.4, 16.2].map((cy) => (
            <polygon
              key={cy}
              points={starPoints(9.6, cy, 0.95)}
              fill="#ffffff"
            />
          ))}
        </>
      );
    case "MT":
      return (
        <>
          <rect width="18" height="24" fill="#ffffff" />
          <rect x="18" width="18" height="24" fill="#cf142b" />
          <path
            d="M4.8 2.6h2.4v1.6h1.6v2.4H7.2v1.6H4.8V6.6H3.2V4.2h1.6Z"
            fill="#d4d4d8"
            stroke="#cf142b"
            strokeWidth="0.45"
            strokeLinejoin="round"
          />
        </>
      );
    case "NA":
      return (
        <>
          <rect width="36" height="24" fill="#003580" />
          <polygon points="36,0 36,24 0,24" fill="#009543" />
          <path d="M-2 25.5L38 -1.5" stroke="#ffffff" strokeWidth="7.4" />
          <path d="M-2 25.5L38 -1.5" stroke="#d21034" strokeWidth="5.2" />
          {[0, 30, 60, 90, 120, 150].map((deg) => (
            <line
              key={deg}
              x1="6.8"
              y1="2.4"
              x2="6.8"
              y2="9.8"
              stroke="#ffce00"
              strokeWidth="0.95"
              transform={`rotate(${deg} 6.8 6.1)`}
            />
          ))}
          <circle cx="6.8" cy="6.1" r="2.2" fill="#003580" />
          <circle cx="6.8" cy="6.1" r="1.7" fill="#ffce00" />
        </>
      );
    case "OM":
      return (
        <>
          <rect x="9" width="27" height="8" fill="#ffffff" />
          <rect x="9" y="8" width="27" height="8" fill="#db161b" />
          <rect x="9" y="16" width="27" height="8" fill="#008000" />
          <rect width="9" height="24" fill="#db161b" />
          <path
            d="M2.6 2.8L6.4 6.6M6.4 2.8L2.6 6.6M4.5 2.1v4.4M3.5 3.6c.4.8 1.6.8 2 0"
            stroke="#ffffff"
            strokeWidth="0.7"
            strokeLinecap="round"
            fill="none"
          />
        </>
      );
    case "RW":
      return (
        <>
          <rect width="36" height="12" fill="#00a1de" />
          <rect y="12" width="36" height="6" fill="#fad201" />
          <rect y="18" width="36" height="6" fill="#20603d" />
          {[0, 30, 60, 90, 120, 150].map((deg) => (
            <line
              key={deg}
              x1="28.5"
              y1="2.2"
              x2="28.5"
              y2="9.4"
              stroke="#e5be01"
              strokeWidth="0.7"
              transform={`rotate(${deg} 28.5 5.8)`}
            />
          ))}
          <circle cx="28.5" cy="5.8" r="1.9" fill="#00a1de" />
          <circle cx="28.5" cy="5.8" r="1.5" fill="#e5be01" />
        </>
      );
    case "KR":
      return (
        <>
          <rect width="36" height="24" fill="#ffffff" />
          <g transform="rotate(-34 18 12)">
            <circle cx="18" cy="12" r="5" fill="#cd2e3a" />
            <path d="M13 12a5 5 0 0 0 10 0z" fill="#0047a0" />
            <circle cx="15.5" cy="12" r="2.5" fill="#cd2e3a" />
            <circle cx="20.5" cy="12" r="2.5" fill="#0047a0" />
          </g>
          {[
            [9, 5.5, -34, [1, 1, 1]],
            [27, 5.5, 34, [0, 1, 0]],
            [9, 18.5, 34, [1, 0, 1]],
            [27, 18.5, -34, [0, 0, 0]],
          ].map(([cx, cy, rot, bars], idx) => (
            <g key={idx} transform={`rotate(${rot} ${cx} ${cy})`}>
              {(bars as number[]).map((solid, bi) => {
                const y = (cy as number) - 1.5 + bi * 1.5;
                const x = cx as number;
                return solid ? (
                  <rect key={bi} x={x - 2.3} y={y - 0.4} width="4.6" height="0.8" fill="#18181b" />
                ) : (
                  <React.Fragment key={bi}>
                    <rect x={x - 2.3} y={y - 0.4} width="2" height="0.8" fill="#18181b" />
                    <rect x={x + 0.3} y={y - 0.4} width="2" height="0.8" fill="#18181b" />
                  </React.Fragment>
                );
              })}
            </g>
          ))}
        </>
      );
    case "TL":
      return (
        <>
          <rect width="36" height="24" fill="#dc241f" />
          <polygon points="0,0 18,12 0,24" fill="#ffc726" />
          <polygon points="0,0 12,12 0,24" fill="#000000" />
          <polygon points={starPoints(4.8, 12, 3)} fill="#ffffff" transform="rotate(-18 4.8 12)" />
        </>
      );
    case "UY":
      return (
        <>
          <rect width="36" height="24" fill="#ffffff" />
          {[2.7, 8, 13.3, 18.7].map((y) => (
            <rect key={y} y={y} width="36" height="2.65" fill="#0038a8" />
          ))}
          <rect width="15" height="13.3" fill="#ffffff" />
          {[0, 45, 90, 135].map((deg) => (
            <line
              key={deg}
              x1="7.5"
              y1="2.4"
              x2="7.5"
              y2="11"
              stroke="#fcd116"
              strokeWidth="0.9"
              transform={`rotate(${deg} 7.5 6.7)`}
            />
          ))}
          <circle cx="7.5" cy="6.7" r="2.5" fill="#fcd116" stroke="#854d0e" strokeWidth="0.4" />
        </>
      );
    case "UZ":
      return (
        <>
          <rect width="36" height="7.5" fill="#0099b5" />
          <rect y="7.5" width="36" height="0.9" fill="#ce1126" />
          <rect y="8.4" width="36" height="7.2" fill="#ffffff" />
          <rect y="15.6" width="36" height="0.9" fill="#ce1126" />
          <rect y="16.5" width="36" height="7.5" fill="#1eb53a" />
          <circle cx="5.2" cy="3.8" r="2.2" fill="#ffffff" />
          <circle cx="6.1" cy="3.8" r="1.9" fill="#0099b5" />
          {[
            [9, 2.2],
            [11.2, 2.2],
            [13.4, 2.2],
            [9, 3.8],
            [11.2, 3.8],
            [13.4, 3.8],
            [9, 5.4],
            [11.2, 5.4],
            [13.4, 5.4],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="0.45" fill="#ffffff" />
          ))}
        </>
      );
    case "VU":
      return (
        <>
          <rect width="36" height="12" fill="#d21034" />
          <rect y="12" width="36" height="12" fill="#009543" />
          <path d="M0 0L16 12L0 24" stroke="#18181b" strokeWidth="4.6" fill="none" />
          <path d="M16 12H36" stroke="#18181b" strokeWidth="4.6" />
          <path d="M0 0L16 12L0 24" stroke="#fdce12" strokeWidth="2.4" fill="none" />
          <path d="M16 12H36" stroke="#fdce12" strokeWidth="2.4" />
          <polygon points="0,2 13,12 0,22" fill="#18181b" />
          <circle cx="5.4" cy="12" r="2.6" fill="none" stroke="#fdce12" strokeWidth="1.1" />
          <path d="M4.2 10.8L6.6 13.2M6.6 10.8L4.2 13.2" stroke="#fdce12" strokeWidth="0.9" strokeLinecap="round" />
        </>
      );
    case "ZM":
      return (
        <>
          <rect width="36" height="24" fill="#198a00" />
          <rect x="24.5" y="9" width="3.5" height="15" fill="#de2010" />
          <rect x="28" y="9" width="3.5" height="15" fill="#18181b" />
          <rect x="31.5" y="9" width="3.5" height="15" fill="#ef7d00" />
          <path
            d="M25.5 4.8c2-.8 4 .2 4.5 1.4.5-1.2 2.5-2.2 4.5-1.4-1.4 1.1-2.5 1.7-4.5 2-2-.3-3.1-.9-4.5-2Z"
            fill="#ef7d00"
          />
        </>
      );
    case "ZW":
      return (
        <>
          {["#319208", "#ffd200", "#de2010", "#18181b", "#de2010", "#ffd200", "#319208"].map(
            (fill, idx) => (
              <rect key={idx} y={idx * (24 / 7)} width="36" height={24 / 7 + 0.1} fill={fill} />
            )
          )}
          <polygon points="0,0 14,12 0,24" fill="#ffffff" stroke="#18181b" strokeWidth="0.9" />
          <polygon points={starPoints(5.2, 12, 3.2)} fill="#de2010" />
          <circle cx="5.2" cy="12" r="1.4" fill="#ffd200" />
        </>
      );
    case "IL":
      return (
        <>
          <rect width="36" height="24" fill="#ffffff" />
          <rect y="3" width="36" height="3.2" fill="#1d4ed8" />
          <rect y="17.8" width="36" height="3.2" fill="#1d4ed8" />
          <polygon points="18,7.5 22,14.5 14,14.5" fill="none" stroke="#1d4ed8" strokeWidth="1.2" />
          <polygon points="18,16.5 22,9.5 14,9.5" fill="none" stroke="#1d4ed8" strokeWidth="1.2" />
        </>
      );
    default:
      return (
        <text
          x="18"
          y="12.5"
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="36"
          transform="translate(18 12) scale(1.38, 1.34) translate(-18 -12)"
          fontFamily="Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif"
        >
          {toFlagEmoji(upper)}
        </text>
      );
  }
}

export function PhoneFlagIcon({
  code,
  className,
  wave = true,
}: PhoneFlagIconProps) {
  const sheenId = useId();
  const clipId = useId();
  const shouldReduceMotion = Boolean(useReducedMotion());
  const shouldWave = wave && !shouldReduceMotion;

  return (
    <motion.span
      animate={
        shouldWave
          ? {
              rotateY: [-6, 6, -6],
              skewY: [-1.4, 1.4, -1.4],
              y: [0, -0.6, 0],
            }
          : undefined
      }
      transition={
        shouldWave
          ? { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
          : undefined
      }
      style={shouldWave ? { transformPerspective: 120 } : undefined}
      className={cn(
        "relative inline-flex items-center justify-center shrink-0 select-none will-change-transform",
        className
      )}
    >
      <svg
        viewBox="0 0 36 24"
        className="w-6 h-4 rounded-[4px] overflow-hidden drop-shadow-[0_3px_5px_rgba(0,0,0,0.18)]"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId}>
            <rect width="36" height="24" rx="4" ry="4" />
          </clipPath>
          <linearGradient id={sheenId} x1="0%" y1="0%" x2="100%" y2="20%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="25%" stopColor="#000000" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.34" />
            <stop offset="75%" stopColor="#000000" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            {shouldWave && (
              <animateTransform
                attributeName="gradientTransform"
                type="translate"
                from="-1 0"
                to="1.2 0"
                dur="2.4s"
                repeatCount="indefinite"
              />
            )}
          </linearGradient>
        </defs>
        <g clipPath={`url(#${clipId})`}>
          {renderFlagArtwork(code)}
          <rect width="36" height="24" fill={`url(#${sheenId})`} />
          <rect
            x="0.35"
            y="0.35"
            width="35.3"
            height="23.3"
            rx="3.7"
            fill="none"
            stroke="#000000"
            strokeOpacity="0.08"
            strokeWidth="0.7"
          />
        </g>
      </svg>
    </motion.span>
  );
}

const FLAG_WAVE_A =
  "M4 15C4 15 5 14 8 14C11 14 13 16 16 16C19 16 20 15 20 15L20 3C20 3 19 4 16 4C13 4 11 2 8 2C5 2 4 3 4 3Z";
const FLAG_WAVE_B =
  "M4 15C4 15 5 16 8 16C11 16 13 14 16 14C19 14 20 15 20 15L20 3C20 3 19 2 16 2C13 2 11 4 8 4C5 4 4 3 4 3Z";

export function WavingFlagOutlineIcon({
  className,
}: {
  readonly className?: string;
}) {
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("w-4.5 h-4.5 shrink-0", className)}
    >
      <motion.path
        d={FLAG_WAVE_A}
        animate={
          shouldReduceMotion
            ? undefined
            : { d: [FLAG_WAVE_A, FLAG_WAVE_B, FLAG_WAVE_A] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 1.33, repeat: Infinity, ease: "easeInOut" }
        }
      />
      <path d="M4 22L4 15" />
    </svg>
  );
}
