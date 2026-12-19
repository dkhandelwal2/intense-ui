"use client";

import React, { useId } from "react";

interface ScreensaverWeatherArtworkProps {
  code: number | null;
  isDay: boolean;
  className?: string;
}

/**
 * Luminous layered SVG weather illustration tailored to WMO weather code and day/night state.
 */
export function ScreensaverWeatherArtwork({
  code,
  isDay,
  className,
}: ScreensaverWeatherArtworkProps) {
  const uid = useId().replace(/:/g, "");
  const sunId = `${uid}-sun`;
  const moonId = `${uid}-moon`;
  const cloudId = `${uid}-cloud`;
  const boltId = `${uid}-bolt`;

  const isStorm = code !== null && code >= 95;
  const isSnow = code !== null && code >= 71 && code <= 77;
  const isRain = code !== null && code >= 51 && code <= 65;
  const isFog = code === 45 || code === 48;
  const isCloudy = code !== null && code >= 1 && code <= 3;

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id={sunId} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="55%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#F97316" />
        </radialGradient>
        <linearGradient id={moonId} x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="55%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
        <linearGradient id={cloudId} x1="25%" y1="10%" x2="75%" y2="95%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
        <linearGradient id={boltId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      {isStorm ? (
        <>
          <path
            d="M46 38H18.5C13.8 38 10 34.2 10 29.5C10 25.1 13.3 21.5 17.6 21C19.3 15.2 24.7 11 31 11C38.7 11 45 17.3 45 25C45 25.4 45 25.7 44.9 26.1C48.9 26.7 52 30.1 52 34.2C52 36.3 49.3 38 46 38Z"
            fill={`url(#${cloudId})`}
          />
          <path
            d="M34 39L26 50H32L29 59L40 46H33.5L34 39Z"
            fill={`url(#${boltId})`}
          />
        </>
      ) : isSnow ? (
        <>
          <path
            d="M46 37H18.5C13.8 37 10 33.2 10 28.5C10 24.1 13.3 20.5 17.6 20C19.3 14.2 24.7 10 31 10C38.7 10 45 16.3 45 24C45 24.4 45 24.7 44.9 25.1C48.9 25.7 52 29.1 52 33.2C52 35.3 49.3 37 46 37Z"
            fill={`url(#${cloudId})`}
          />
          <circle cx="22" cy="46" r="2.2" fill="#E0F2FE" />
          <circle cx="32" cy="51" r="2.2" fill="#FFFFFF" />
          <circle cx="41" cy="45" r="2.2" fill="#BAE6FD" />
        </>
      ) : isRain ? (
        <>
          <path
            d="M46 37H18.5C13.8 37 10 33.2 10 28.5C10 24.1 13.3 20.5 17.6 20C19.3 14.2 24.7 10 31 10C38.7 10 45 16.3 45 24C45 24.4 45 24.7 44.9 25.1C48.9 25.7 52 29.1 52 33.2C52 35.3 49.3 37 46 37Z"
            fill={`url(#${cloudId})`}
          />
          <path
            d="M23 43L20 51M33 43L30 53M42 43L39 50"
            stroke="#38BDF8"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </>
      ) : isFog ? (
        <>
          <path
            d="M46 34H18.5C14.4 34 11 30.6 11 26.5C11 22.7 13.9 19.6 17.6 19.1C19.2 14.4 23.7 11 29 11C35.6 11 41 16.4 41 23C41 23.3 41 23.6 40.9 23.9C44.9 24.4 48 27.8 48 31.9C48 33.1 47.1 34 46 34Z"
            fill={`url(#${cloudId})`}
            opacity="0.9"
          />
          <path
            d="M15 41H49M19 48H45"
            stroke="#CBD5E1"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.7"
          />
        </>
      ) : isCloudy ? (
        <>
          {isDay ? (
            <circle cx="42" cy="22" r="11" fill={`url(#${sunId})`} />
          ) : (
            <path
              d="M44 13C38.6 13.7 35 18.8 36.2 24.2C37.2 28.8 41.2 32 45.8 32C47.7 32 49.5 31.4 51 30.4C46.8 30.6 42.9 27.5 42 23.2C41.2 19.4 42.1 15.6 44 13Z"
              fill={`url(#${moonId})`}
            />
          )}
          <path
            d="M44 46H17.5C12.8 46 9 42.2 9 37.5C9 33.1 12.3 29.5 16.6 29C18.3 23.2 23.7 19 30 19C37.7 19 44 25.3 44 33C44 33.4 44 33.7 43.9 34.1C47.9 34.7 51 38.1 51 42.2C51 44.3 48.3 46 44 46Z"
            fill={`url(#${cloudId})`}
          />
        </>
      ) : isDay ? (
        <>
          <circle cx="32" cy="32" r="22" fill={`url(#${sunId})`} opacity="0.22" />
          <circle cx="32" cy="32" r="15" fill={`url(#${sunId})`} />
        </>
      ) : (
        <>
          <path
            d="M37.5 14C28.7 15.1 22.8 23.4 24.8 32.3C26.5 39.8 33.1 45 40.6 45C43.7 45 46.6 44 49 42.3C42.2 42.7 35.8 37.6 34.3 30.6C33 24.4 34.4 18.2 37.5 14Z"
            fill={`url(#${moonId})`}
          />
          <circle cx="47" cy="20" r="1.8" fill="#E2E8F0" opacity="0.85" />
          <circle cx="19" cy="23" r="1.3" fill="#CBD5E1" opacity="0.65" />
        </>
      )}
    </svg>
  );
}
