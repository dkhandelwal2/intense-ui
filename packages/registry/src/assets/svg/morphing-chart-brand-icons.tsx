import React from "react";

export type MorphingChartBrandIconKey =
  | "behance"
  | "dribbble"
  | "google"
  | "instagram"
  | "store";

export interface MorphingChartBrandIconProps {
  iconKey: MorphingChartBrandIconKey;
}

export function MorphingChartBrandIcon({ iconKey }: MorphingChartBrandIconProps) {
  switch (iconKey) {
    case "dribbble":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="#EA4C89" strokeWidth="1.8" />
          <path
            d="M8.5 4.2C11.8 8.3 14.3 13.1 15.6 19.6"
            stroke="#EA4C89"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M3.4 10.7C9.4 10.6 14.5 9.2 18.6 6.1"
            stroke="#EA4C89"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M20.7 13.1C15.8 11.9 10.8 13.4 6.1 18.2"
            stroke="#EA4C89"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="ig-morph-grad" x1="3" y1="21" x2="21" y2="3" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F58529" />
              <stop offset="50%" stopColor="#DD2A7B" />
              <stop offset="100%" stopColor="#8134AF" />
            </linearGradient>
          </defs>
          <rect
            x="4"
            y="4"
            width="16"
            height="16"
            rx="4.8"
            stroke="url(#ig-morph-grad)"
            strokeWidth="1.9"
          />
          <circle cx="12" cy="12" r="3.6" stroke="url(#ig-morph-grad)" strokeWidth="1.9" />
          <circle cx="16.8" cy="7.2" r="1.1" fill="#DD2A7B" />
        </svg>
      );
    case "behance":
      return (
        <span
          className="text-[12px] font-extrabold tracking-tight leading-none text-[#1769FF]"
          aria-hidden="true"
        >
          Bē
        </span>
      );
    case "google":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M20.64 12.2c0-.64-.06-1.25-.16-1.84H12v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62Z"
          />
          <path
            fill="#34A853"
            d="M12 21c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.83.86-3.04.86-2.34 0-4.32-1.58-5.03-3.71H3.96v2.33A9 9 0 0 0 12 21Z"
          />
          <path
            fill="#FBBC05"
            d="M6.97 13.71a5.41 5.41 0 0 1 0-3.42V7.96H3.96a9 9 0 0 0 0 8.08l3.01-2.33Z"
          />
          <path
            fill="#EA4335"
            d="M12 6.58c1.32 0 2.51.45 3.44 1.35l2.58-2.58A8.64 8.64 0 0 0 12 3a9 9 0 0 0-8.04 4.96l3.01 2.33c.71-2.13 2.69-3.71 5.03-3.71Z"
          />
        </svg>
      );
    case "store":
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-zinc-800 dark:text-zinc-200" fill="none" aria-hidden="true">
          <path
            d="M6 8h12l-1 11H7L6 8Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M9 8V6.5a3 3 0 0 1 6 0V8"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}
