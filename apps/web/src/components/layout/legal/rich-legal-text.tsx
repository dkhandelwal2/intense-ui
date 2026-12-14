"use client";

import React from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

const CLICKABLE_INTERNAL_ROUTES = new Set(["/sponsor", "/privacy", "/terms"]);

const RICH_TOKEN_REGEX =
  /(https?:\/\/[^\s),]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}|@(?:intense-ui)\/[a-zA-Z0-9_-]+|\/(?:api|registry|sponsor|privacy|terms)(?:\/[a-zA-Z0-9_[\]-]+)*|\b(?:localStorage|api\.github\.com|github-contributions-api\.jogruber\.de|api\.open-meteo\.com|api\.bigdatacloud\.net)\b)/g;

export function parseCalendarDate(dateStr: string): { day: string; monthYear: string } {
  const match = dateStr.trim().match(/^([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})$/);
  if (!match) {
    return { day: "14", monthYear: dateStr };
  }
  const [, month, day, year] = match;
  return {
    day: day.padStart(2, "0"),
    monthYear: `${month.slice(0, 3)} ${year}`,
  };
}

export const RichLegalText = React.memo(function RichLegalText({ text }: { text: string }) {
  const parts = text.split(RICH_TOKEN_REGEX);

  return (
    <>
      {parts.map((part, index) => {
        if (!part) return null;

        if (part.startsWith("http://") || part.startsWith("https://")) {
          return (
            <a
              key={index}
              href={part}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[12.5px] font-medium text-[var(--theme-primary)] underline decoration-[var(--theme-primary)]/40 underline-offset-4 hover:decoration-[var(--theme-primary)] transition-colors break-all"
            >
              <span>{part}</span>
              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
            </a>
          );
        }

        if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(part)) {
          return (
            <a
              key={index}
              href={`mailto:${part}`}
              className="inline-flex items-center font-mono text-[12.5px] font-medium text-[var(--theme-primary)] underline decoration-[var(--theme-primary)]/40 underline-offset-4 hover:decoration-[var(--theme-primary)] transition-colors"
            >
              {part}
            </a>
          );
        }

        if (CLICKABLE_INTERNAL_ROUTES.has(part)) {
          return (
            <Link
              key={index}
              href={part}
              className="inline-flex items-center font-mono text-[12.5px] font-semibold text-[var(--theme-primary)] underline decoration-[var(--theme-primary)]/40 underline-offset-4 hover:decoration-[var(--theme-primary)] transition-colors"
            >
              {part}
            </Link>
          );
        }

        if (
          part.startsWith("/") ||
          part.startsWith("@intense-ui/") ||
          part === "localStorage" ||
          part.includes(".github.com") ||
          part.includes(".jogruber.de") ||
          part.includes(".open-meteo.com") ||
          part.includes(".bigdatacloud.net")
        ) {
          return (
            <code
              key={index}
              className="font-mono text-[12.5px] font-medium text-[var(--theme-primary)]"
            >
              {part}
            </code>
          );
        }

        return <React.Fragment key={index}>{part}</React.Fragment>;
      })}
    </>
  );
});
