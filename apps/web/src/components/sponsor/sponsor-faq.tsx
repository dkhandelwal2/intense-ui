"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Mail, ArrowUpRight } from "lucide-react";
import { SPONSOR_FAQS } from "@/config/sponsor";
import { EXTERNAL_LINKS } from "@/config/links";

export function SponsorFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-4">
      {/* Left Sticky Editorial Column */}
      <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5 text-left">
        <div className="space-y-3">
          <span className="text-[11px] font-mono font-bold tracking-[0.18em] text-[var(--theme-primary)] uppercase block">
            03 / FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-zinc-950 dark:text-white tracking-tight leading-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Clear answers on Dodo Payments billing, INR/UPI checkout, GST &amp; VAT compliance, and 24-hour logo activation.
          </p>
        </div>

        <div className="p-5 rounded-2xl border border-zinc-200/80 dark:border-white/10 bg-zinc-50/70 dark:bg-zinc-900/40 backdrop-blur-md space-y-3">
          <div className="text-xs font-bold text-zinc-900 dark:text-white">
            Still unsure about placement or tax receipts?
          </div>
          <a
            href={EXTERNAL_LINKS.MAILTO}
            className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[var(--theme-primary)] hover:underline"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>{EXTERNAL_LINKS.EMAIL}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Right Architectural Hairline Accordion */}
      <div className="lg:col-span-7 rounded-3xl border border-zinc-200/80 dark:border-white/10 bg-white/60 dark:bg-zinc-950/70 backdrop-blur-xl divide-y divide-zinc-200/70 dark:divide-white/10 overflow-hidden shadow-xl shadow-black/5 dark:shadow-black/40">
        {SPONSOR_FAQS.map((faq, idx) => {
          const isOpen = openIndex === idx;
          const indexLabel = String(idx + 1).padStart(2, "0");

          return (
            <div key={faq.question} className="group">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggle(idx)}
                className="w-full py-5 px-6 flex items-center justify-between text-left gap-4 cursor-pointer hover:bg-zinc-100/60 dark:hover:bg-white/[0.02] transition-colors select-none"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span
                    className={`text-xs font-mono font-bold tabular-nums shrink-0 transition-colors ${
                      isOpen
                        ? "text-[var(--theme-primary)]"
                        : "text-zinc-400 dark:text-zinc-600"
                    }`}
                  >
                    {indexLabel}
                  </span>
                  <span className="text-sm sm:text-base font-bold text-zinc-900 dark:text-white leading-snug">
                    {faq.question}
                  </span>
                </div>

                <span
                  className={`h-7 w-7 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                    isOpen
                      ? "border-[var(--theme-primary)]/40 bg-[var(--theme-primary)]/10 text-[var(--theme-primary)]"
                      : "border-zinc-200 dark:border-white/10 text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-200"
                  }`}
                >
                  <Plus
                    className={`w-3.5 h-3.5 rotate-0 motion-safe:transition-transform motion-safe:duration-200 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pl-14 sm:pl-15 pr-6 pb-5 pt-0.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
