"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Link2 } from "lucide-react";
import type { LegalSection } from "@/config/legal-docs";
import { cn } from "@/lib/utils";
import { RichLegalText } from "./rich-legal-text";

export interface LegalSectionCardProps {
  section: LegalSection;
  index: number;
  isActive: boolean;
}

export const LegalSectionCard = React.memo(function LegalSectionCard({
  section,
  index,
  isActive,
}: LegalSectionCardProps) {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);
  const numLabel = String(index + 1).padStart(2, "0");
  const cleanTitle = section.title.replace(/^\d+\.\s*/, "");

  const handleCopyAnchor = () => {
    const url = `${window.location.origin}${window.location.pathname}#${section.id}`;
    navigator.clipboard?.writeText(url);
    window.history.replaceState(null, "", `#${section.id}`);
    setCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => {
      setCopied(false);
      copyTimerRef.current = null;
    }, 1600);
  };

  return (
    <section
      id={section.id}
      className={cn(
        "group scroll-mt-24 mt-4 py-6 px-4 -mx-4 rounded-2xl border-b border-black/[0.06] dark:border-white/[0.06] last:border-b-0 space-y-3.5 transition-colors duration-200 ",
        isActive && "bg-black/[0.02] dark:bg-white/[0.03]"
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-baseline gap-3">
          <span
            className={cn(
              "font-mono text-xs font-bold tabular-nums transition-colors",
              isActive
                ? "text-[var(--legal-accent)]"
                : "text-zinc-400 dark:text-zinc-500"
            )}
          >
            {numLabel}.
          </span>
          <h2 className="text-lg sm:text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
            {cleanTitle}
          </h2>
        </div>

        <button
          type="button"
          onClick={handleCopyAnchor}
          aria-label={`Copy link to ${cleanTitle}`}
          className={cn(
            "inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10.5px] font-mono transition-all cursor-pointer shrink-0",
            copied
              ? "opacity-100 bg-emerald-500/12 text-emerald-500"
              : "opacity-0 group-hover:opacity-100 focus-visible:opacity-100 text-zinc-400 hover:text-[var(--legal-accent)] hover:bg-[var(--legal-accent)]/10"
          )}
        >
          {copied ? (
            <>
              <Check className="w-3 h-3" />
              <span>Copied</span>
            </>
          ) : (
            <Link2 className="w-3.5 h-3.5" />
          )}
        </button>
      </div>

      <div className="pl-0 sm:pl-7 space-y-3 text-sm sm:text-[15px] text-zinc-700 dark:text-zinc-300 leading-7">
        {section.paragraphs.map((paragraph, idx) => (
          <p key={idx}>
            <RichLegalText text={paragraph} />
          </p>
        ))}

        {section.bullets && section.bullets.length > 0 && (
          <ul className="space-y-2.5 pt-1.5">
            {section.bullets.map((bullet, idx) => {
              const colonIdx = bullet.indexOf(":");
              const hasPrefix = colonIdx > 0 && colonIdx < 42;
              return (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm sm:text-[15px] text-zinc-700 dark:text-zinc-300 leading-7"
                >
                  <span
                    aria-hidden="true"
                    className="mt-3 h-1.5 w-1.5 rounded-full bg-[var(--legal-accent)] shrink-0"
                  />
                  <span>
                    {hasPrefix ? (
                      <>
                        <strong className="font-semibold text-zinc-950 dark:text-white">
                          {bullet.slice(0, colonIdx + 1)}
                        </strong>
                        <RichLegalText text={bullet.slice(colonIdx + 1)} />
                      </>
                    ) : (
                      <RichLegalText text={bullet} />
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
});
