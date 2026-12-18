import * as React from "react";
import {
  H_BICOLORS,
  H_TRICOLORS,
  NORDIC_CROSS,
  V_TRICOLORS,
  starPoints,
  toFlagEmoji,
} from "./phone-flag-data";

function UnionJackCanton() {
  return (
    <>
      <path d="M0 0L18 12M18 0L0 12" stroke="#ffffff" strokeWidth="2.4" />
      <path d="M0 0L18 12M18 0L0 12" stroke="#dc2626" strokeWidth="1.2" />
      <path d="M9 0V12M0 6H18" stroke="#ffffff" strokeWidth="3.6" />
      <path d="M9 0V12M0 6H18" stroke="#dc2626" strokeWidth="2" />
    </>
  );
}

function SunRays({
  cx,
  cy,
  y1,
  y2,
  color,
  strokeWidth,
  angles,
}: {
  readonly cx: number;
  readonly cy: number;
  readonly y1: number;
  readonly y2: number;
  readonly color: string;
  readonly strokeWidth: number;
  readonly angles: readonly number[];
}) {
  return (
    <>
      {angles.map((deg) => (
        <line
          key={deg}
          x1={cx}
          y1={y1}
          x2={cx}
          y2={y2}
          stroke={color}
          strokeWidth={strokeWidth}
          transform={`rotate(${deg} ${cx} ${cy})`}
        />
      ))}
    </>
  );
}

function YChevron({
  outerColor,
  innerColor,
  outerWidth,
  innerWidth,
}: {
  readonly outerColor: string;
  readonly innerColor: string;
  readonly outerWidth: number;
  readonly innerWidth: number;
}) {
  return (
    <>
      <path d="M0 0L16 12L0 24" stroke={outerColor} strokeWidth={outerWidth} fill="none" />
      <path d="M16 12H36" stroke={outerColor} strokeWidth={outerWidth} />
      <path d="M0 0L16 12L0 24" stroke={innerColor} strokeWidth={innerWidth} fill="none" />
      <path d="M16 12H36" stroke={innerColor} strokeWidth={innerWidth} />
    </>
  );
}

export function renderFlagArtwork(code: string): React.ReactNode {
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

  const hBi = H_BICOLORS[upper];
  if (hBi) {
    return (
      <>
        <rect width="36" height="12" fill={hBi[0]} />
        <rect y="12" width="36" height="12" fill={hBi[1]} />
      </>
    );
  }

  const nordic = NORDIC_CROSS[upper];
  if (nordic) {
    return (
      <>
        <rect width="36" height="24" fill={nordic[0]} />
        <rect x="10" width="4.5" height="24" fill={nordic[1]} />
        <rect y="9.75" width="36" height="4.5" fill={nordic[1]} />
        {nordic[2] && (
          <>
            <rect x="11.1" width="2.3" height="24" fill={nordic[2]} />
            <rect y="10.85" width="36" height="2.3" fill={nordic[2]} />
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
          {[0, 4, 8, 12, 16, 20].map((y) => (
            <rect key={y} y={y} width="36" height="2" fill="#dc2626" />
          ))}
          <rect width="16" height="13" fill="#1e3a8a" />
          {[3, 6.5, 10].map((cy) =>
            [3.5, 8, 12.5].map((cx) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="0.7" fill="#ffffff" />
            ))
          )}
        </>
      );
    case "IN":
      return (
        <>
          <rect width="36" height="8" fill="#f97316" />
          <rect y="8" width="36" height="8" fill="#ffffff" />
          <rect y="16" width="36" height="8" fill="#15803d" />
          <circle cx="18" cy="12" r="2.8" fill="none" stroke="#1d4ed8" strokeWidth="0.9" />
          <circle cx="18" cy="12" r="0.7" fill="#1d4ed8" />
        </>
      );
    case "JP":
      return (
        <>
          <rect width="36" height="24" fill="#ffffff" />
          <circle cx="18" cy="12" r="5.5" fill="#dc2626" />
        </>
      );
    case "BR":
      return (
        <>
          <rect width="36" height="24" fill="#15803d" />
          <polygon points="18,3 31.5,12 18,21 4.5,12" fill="#facc15" />
          <circle cx="18" cy="12" r="4.6" fill="#1e3a8a" />
          <path d="M13.5 11.5c3-.8 6-.4 9 1" stroke="#ffffff" strokeWidth="0.9" fill="none" />
        </>
      );
    case "GB":
      return (
        <>
          <rect width="36" height="24" fill="#1e3a8a" />
          <path d="M0 0L36 24M36 0L0 24" stroke="#ffffff" strokeWidth="4.2" />
          <path d="M0 0L36 24M36 0L0 24" stroke="#dc2626" strokeWidth="2" />
          <path d="M18 0V24M0 12H36" stroke="#ffffff" strokeWidth="6.4" />
          <path d="M18 0V24M0 12H36" stroke="#dc2626" strokeWidth="3.6" />
        </>
      );
    case "AU":
      return (
        <>
          <rect width="36" height="24" fill="#1e3a8a" />
          <UnionJackCanton />
          {[
            [9, 18, 2.2],
            [27, 6, 1.3],
            [23, 11.5, 1.3],
            [31, 10.5, 1.3],
            [27, 18, 1.4],
          ].map(([cx, cy, r]) => (
            <polygon key={`${cx}-${cy}`} points={starPoints(cx, cy, r)} fill="#ffffff" />
          ))}
        </>
      );
    case "NZ":
      return (
        <>
          <rect width="36" height="24" fill="#1e3a8a" />
          <UnionJackCanton />
          {[
            [27, 5.5],
            [22.5, 10.5],
            [31.5, 9.5],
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
          <circle cx="8.5" cy="6" r="3.8" fill="#ffffff" />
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
          <circle cx="14.5" cy="12" r="5" fill="#ffffff" />
          <circle cx="16" cy="12" r="4" fill="#dc2626" />
          <polygon points={starPoints(21, 12, 2.2)} fill="#ffffff" />
        </>
      );
    case "CN":
      return (
        <>
          <rect width="36" height="24" fill="#de2910" />
          <polygon points={starPoints(7.5, 6.8, 3.2)} fill="#ffde00" />
          {[
            [12.8, 3.2],
            [14.8, 5.6],
            [14.8, 8.6],
            [12.8, 10.8],
          ].map(([cx, cy]) => (
            <polygon key={`${cx}-${cy}`} points={starPoints(cx, cy, 1.1)} fill="#ffde00" />
          ))}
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
    case "PK":
      return (
        <>
          <rect width="9" height="24" fill="#ffffff" />
          <rect x="9" width="27" height="24" fill="#15803d" />
          <circle cx="22" cy="12" r="4.6" fill="#ffffff" />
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
          <YChevron outerColor="#ffffff" innerColor="#007a4d" outerWidth={4.4} innerWidth={2.8} />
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
            <polygon key={cy} points={starPoints(9.6, cy, 0.95)} fill="#ffffff" />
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
          <SunRays
            cx={6.8}
            cy={6.1}
            y1={2.4}
            y2={9.8}
            color="#ffce00"
            strokeWidth={0.95}
            angles={[0, 30, 60, 90, 120, 150]}
          />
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
          <SunRays
            cx={28.5}
            cy={5.8}
            y1={2.2}
            y2={9.4}
            color="#e5be01"
            strokeWidth={0.7}
            angles={[0, 30, 60, 90, 120, 150]}
          />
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
          {(
            [
              [9, 5.5, -34, [1, 1, 1]],
              [27, 5.5, 34, [0, 1, 0]],
              [9, 18.5, 34, [1, 0, 1]],
              [27, 18.5, -34, [0, 0, 0]],
            ] as const
          ).map(([cx, cy, rot, bars], idx) => (
            <g key={idx} transform={`rotate(${rot} ${cx} ${cy})`}>
              {bars.map((solid, bi) => {
                const y = cy - 1.5 + bi * 1.5;
                return solid ? (
                  <rect key={bi} x={cx - 2.3} y={y - 0.4} width="4.6" height="0.8" fill="#18181b" />
                ) : (
                  <React.Fragment key={bi}>
                    <rect x={cx - 2.3} y={y - 0.4} width="2" height="0.8" fill="#18181b" />
                    <rect x={cx + 0.3} y={y - 0.4} width="2" height="0.8" fill="#18181b" />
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
          <SunRays
            cx={7.5}
            cy={6.7}
            y1={2.4}
            y2={11}
            color="#fcd116"
            strokeWidth={0.9}
            angles={[0, 45, 90, 135]}
          />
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
          {[2.2, 3.8, 5.4].map((cy) =>
            [9, 11.2, 13.4].map((cx) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="0.45" fill="#ffffff" />
            ))
          )}
        </>
      );
    case "VU":
      return (
        <>
          <rect width="36" height="12" fill="#d21034" />
          <rect y="12" width="36" height="12" fill="#009543" />
          <YChevron outerColor="#18181b" innerColor="#fdce12" outerWidth={4.6} innerWidth={2.4} />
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
