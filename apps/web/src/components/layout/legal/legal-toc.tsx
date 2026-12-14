"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import type { LegalSection } from "@/config/legal-docs";

export function useLegalScrollSpy(sections: readonly LegalSection[]) {
  const [activeSectionId, setActiveSectionId] = useState<string>(
    sections[0]?.id ?? ""
  );
  const [scrollProgress, setScrollProgress] = useState(0);
  const clickLockUntilRef = useRef<number>(0);

  useEffect(() => {
    const ids = sections.map((s) => s.id);
    if (ids.length === 0) return;

    let rafId: number | null = null;

    const updateActive = () => {
      rafId = null;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0
          ? Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100)))
          : 100;
      setScrollProgress(progress);

      if (performance.now() < clickLockUntilRef.current) return;

      const lastId = ids[ids.length - 1];
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (atBottom) {
        setActiveSectionId((prev) => (prev === lastId ? prev : lastId));
        return;
      }

      const thresholdY = Math.min(220, window.innerHeight * 0.35);
      let currentId = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= thresholdY) {
          currentId = id;
        } else {
          break;
        }
      }

      setActiveSectionId((prev) => (prev === currentId ? prev : currentId));
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [sections]);

  const lockActiveSection = useCallback((id: string) => {
    clickLockUntilRef.current = performance.now() + 650;
    setActiveSectionId(id);
  }, []);

  return { activeSectionId, scrollProgress, lockActiveSection };
}

export interface LegalTocProps {
  sections: readonly LegalSection[];
  activeSectionId: string;
  scrollProgress: number;
  onSelectSection: (id: string) => void;
  crossLink: { label: string; href: string };
}

export const LegalToc = React.memo(function LegalToc({
  sections,
  activeSectionId,
  scrollProgress,
  onSelectSection,
  crossLink,
}: LegalTocProps) {
  return (
    <aside className="hidden lg:block sticky top-24 space-y-4">
      <div className="pl-3 space-y-2">
        <div className="flex items-center justify-between text-[10.5px] font-mono font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
          <span>On this page</span>
          <span className="tabular-nums text-[var(--theme-primary)]">
            {scrollProgress}%
          </span>
        </div>
        <div className="h-0.5 w-full rounded-full bg-black/[0.06] dark:bg-white/[0.08] overflow-hidden">
          <div
            className="h-full bg-[var(--theme-primary)] transition-[width] duration-150 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </div>
      <nav
        className="relative flex flex-col border-l border-black/[0.08] dark:border-white/[0.08]"
        aria-label="Sections"
      >
        {sections.map((section, idx) => {
          const isActive = activeSectionId === section.id;
          const cleanTitle = section.title.replace(/^\d+\.\s*/, "");
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={() => onSelectSection(section.id)}
              aria-current={isActive ? "location" : undefined}
              className={cn(
                "relative flex items-center gap-2 pl-3 pr-2 py-1.5 text-xs transition-colors",
                isActive
                  ? "text-[var(--theme-primary)] font-semibold"
                  : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="legal-toc-active"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute -left-px top-1 bottom-1 w-0.5 rounded-full bg-[var(--theme-primary)]"
                />
              )}
              <span className="font-mono text-[10px] opacity-55 tabular-nums">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="truncate">{cleanTitle}</span>
            </a>
          );
        })}
      </nav>
      <div className="pt-3 pl-3 flex items-center justify-between gap-2">
        <Link
          href={crossLink.href}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--theme-primary)] hover:underline"
        >
          <span>{crossLink.label}</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
        {scrollProgress > 15 && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer"
          >
            <ArrowUp className="w-3 h-3" />
            <span>Top</span>
          </button>
        )}
      </div>
    </aside>
  );
});
