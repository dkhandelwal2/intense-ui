"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Code2,
  Copy,
  FileText,
  HeartHandshake,
  Lock,
  Mail,
  Scale,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { EXTERNAL_LINKS } from "@/config/links";
import type { LegalDocumentConfig } from "@/config/legal-docs";
import { RichLegalText } from "./legal/rich-legal-text";
import { LegalCalendarBadge } from "./legal/legal-calendar-badge";
import { LegalToc, useLegalScrollSpy } from "./legal/legal-toc";
import { LegalSectionCard } from "./legal/legal-section-card";
import { ExploreBanner } from "../docs";

export interface LegalDocumentProps {
  doc: LegalDocumentConfig;
}

const PRIVACY_ICONS = [ShieldCheck, Lock, Sparkles] as const;
const TERMS_ICONS = [Scale, Code2, HeartHandshake] as const;

export function LegalDocument({ doc }: LegalDocumentProps) {
  const Icon = doc.type === "privacy" ? ShieldCheck : FileText;
  const highlightIcons = doc.type === "privacy" ? PRIVACY_ICONS : TERMS_ICONS;
  const { activeSectionId, scrollProgress, lockActiveSection } =
    useLegalScrollSpy(doc.sections);
  const [emailCopied, setEmailCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(EXTERNAL_LINKS.EMAIL);
    setEmailCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => {
      setEmailCopied(false);
      copyTimerRef.current = null;
    }, 1800);
  };

  return (
    <div className="relative w-full px-4 sm:px-6 md:px-8 pt-8 sm:pt-14 pb-16 sm:pb-48">
      {/* Subtle top ambient glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[320px] sm:w-[760px] h-[240px] sm:h-[340px] bg-gradient-to-b from-[var(--legal-accent)]/10 via-pink-500/5 to-transparent blur-3xl -z-10" />

      <div className="mx-auto w-full max-w-4xl space-y-10">
        {/* Clean Editorial Header */}
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-5 border-b border-black/[0.07] dark:border-white/[0.08] pb-8"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-3 min-w-0">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono font-semibold tracking-wider uppercase text-[var(--legal-accent)]">
                <Icon className="w-3.5 h-3.5" />
                <span>{doc.badge}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">
                {doc.title}
              </h1>

              <p className="text-sm sm:text-base font-medium text-zinc-700 dark:text-zinc-300">
                {doc.tagline}
              </p>
            </div>

            <LegalCalendarBadge lastUpdated={doc.lastUpdated} />
          </div>

          <p className="max-w-3xl text-sm sm:text-[15px] text-zinc-700 dark:text-zinc-300 leading-7">
            <RichLegalText text={doc.summary} />
          </p>

          {/* Compact 3-Column Trust Strip (no heavy boxes) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-black/[0.05] dark:border-white/[0.06]">
            {doc.highlights.map((item, idx) => {
              const HighlightIcon = highlightIcons[idx % highlightIcons.length];
              return (
                <div key={item.title} className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                    <HighlightIcon className="w-3.5 h-3.5 text-[var(--legal-accent)] shrink-0" />
                    <span>{item.title}</span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    <RichLegalText text={item.description} />
                  </p>
                </div>
              );
            })}
          </div>
        </motion.header>

        {/* Minimal Sticky TOC + Editorial Reading Column */}
        <div className="grid grid-cols-1 lg:grid-cols-[210px_1fr] gap-10 lg:gap-14 items-start">
          <LegalToc
            sections={doc.sections}
            activeSectionId={activeSectionId}
            scrollProgress={scrollProgress}
            onSelectSection={lockActiveSection}
            crossLink={doc.crossLink}
          />

          <div className="min-w-0">
            {doc.sections.map((section, idx) => (
              <LegalSectionCard
                key={section.id}
                section={section}
                index={idx}
                isActive={activeSectionId === section.id}
              />
            ))}

            {/* Interactive Next-Document & Contact Cards */}
            <div className="mt-12 pt-8 border-t border-black/[0.07] dark:border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Direct Contact / Copy Card */}
              <div className="group relative overflow-hidden rounded-2xl p-5 border border-black/[0.08] dark:border-white/[0.09] bg-white/70 dark:bg-zinc-900/50 hover:border-[var(--legal-accent)]/40 hover:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.12)] dark:hover:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.55)] transition-all duration-300 flex flex-col justify-between gap-4">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[var(--legal-accent)]/15 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="relative flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-xl bg-[var(--legal-accent)]/10 border border-[var(--legal-accent)]/20 flex items-center justify-center text-[var(--legal-accent)] shrink-0">
                      <Mail className="w-4 h-4" />
                    </span>
                    <span className="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      Questions or Removal
                    </span>
                  </div>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-mono border border-black/[0.07] dark:border-white/[0.08] bg-zinc-100/80 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300 hover:border-[var(--legal-accent)]/35 hover:text-[var(--legal-accent)] transition-colors cursor-pointer shrink-0"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {emailCopied ? (
                        <motion.span
                          key="copied"
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.85 }}
                          className="inline-flex items-center gap-1 text-emerald-500 font-semibold"
                        >
                          <Check className="w-3 h-3" />
                          <span>Copied</span>
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.85 }}
                          className="inline-flex items-center gap-1"
                        >
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </div>

                <div className="relative space-y-1">
                  <a
                    href={EXTERNAL_LINKS.MAILTO}
                    className="block text-[14.5px] font-semibold text-zinc-900 dark:text-zinc-100 hover:text-[var(--legal-accent)] transition-colors truncate"
                  >
                    {EXTERNAL_LINKS.EMAIL}
                  </a>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    Data removal, licensing, or sponsorship inquiries.
                  </p>
                </div>
              </div>

              {/* Next Document Card */}
              <Link
                href={doc.crossLink.href}
                className="group relative overflow-hidden rounded-2xl p-5 border border-black/[0.08] dark:border-white/[0.09] bg-white/70 dark:bg-zinc-900/50 hover:border-[var(--legal-accent)]/45 hover:bg-[var(--legal-accent)]/[0.03] hover:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.12)] dark:hover:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.55)] transition-all duration-300 flex flex-col justify-between gap-4"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[var(--legal-accent)]/15 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="relative flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-xl bg-[var(--legal-accent)]/10 border border-[var(--legal-accent)]/20 flex items-center justify-center text-[var(--legal-accent)] shrink-0">
                      {doc.crossLink.href === "/privacy" ? (
                        <ShieldCheck className="w-4 h-4" />
                      ) : (
                        <FileText className="w-4 h-4" />
                      )}
                    </span>
                    <span className="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      Continue Reading
                    </span>
                  </div>

                  <span className="w-7 h-7 rounded-full border border-black/[0.08] dark:border-white/[0.09] bg-zinc-100/70 dark:bg-zinc-800/70 flex items-center justify-center text-zinc-500 dark:text-zinc-400 group-hover:border-[var(--legal-accent)]/40 group-hover:bg-[var(--legal-accent)]/10 group-hover:text-[var(--legal-accent)] transition-all shrink-0">
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>

                <div className="relative space-y-1">
                  <span className="block text-[14.5px] font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-[var(--legal-accent)] transition-colors">
                    {doc.crossLink.label}
                  </span>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    {doc.crossLink.href === "/privacy"
                      ? "See how we protect your data with zero telemetry."
                      : "Review MIT licensing, ownership, and usage terms."}
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
        <ExploreBanner accentColor="var(--legal-accent)" />
      </div>
    </div>
  );
}
