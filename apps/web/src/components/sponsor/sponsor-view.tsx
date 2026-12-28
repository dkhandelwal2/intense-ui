"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight, ShieldCheck, Copy, Check } from "lucide-react";
import { GithubIcon, XTwitterIcon } from "@/assets/icons";
import { Currency, BillingCycle } from "@/components/sponsor/sponsor-types";
import { SPONSOR_TIERS, DEFAULT_CURRENCY } from "@/config/sponsor";
import { EXTERNAL_LINKS } from "@/config/links";
import { SponsorHeader } from "@/components/sponsor/sponsor-header";
import { SponsorControls } from "@/components/sponsor/sponsor-controls";
import { SponsorTierCard } from "@/components/sponsor/sponsor-tier-card";
import { SponsorFaq } from "@/components/sponsor/sponsor-faq";
import { useExchangeRates } from "@/hooks/use-exchange-rates";

export function SponsorView() {
  const [currency, setCurrency] = useState<Currency>(DEFAULT_CURRENCY);
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");
  const [previewBrand, setPreviewBrand] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);
  const { rates, isLive } = useExchangeRates();
  const tiersRef = useRef<HTMLElement>(null);

  const handleScrollToTiers = () => {
    tiersRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EXTERNAL_LINKS.EMAIL);
      setCopiedEmail(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => {
        setCopiedEmail(false);
        copyTimerRef.current = null;
      }, 2000);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <div className="relative w-full flex flex-col items-center justify-start px-4 sm:px-6 md:px-8 pt-6 sm:pt-10 pb-20 sm:pb-28">
      {/* Subtle Top Radial Atmosphere */}
      <div className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[520px] sm:w-[920px] h-[340px] bg-gradient-to-b from-[var(--theme-primary)]/[0.06] to-transparent blur-3xl -z-10" />

      <div className="relative w-full max-w-6xl mx-auto flex flex-col items-center space-y-20 sm:space-y-24">
        {/* 1. Architectural Crosshair Hero + Integrated Telemetry */}
        <SponsorHeader onBecomeSponsor={handleScrollToTiers} />

        {/* 2. Unified 3D Olympic Podium Tiers (Left: 2 Silver $199 | Center: 1 Gold $299 Active | Right: 3 Bronze $99) */}
        <section
          id="tiers"
          ref={tiersRef}
          className="w-full space-y-8 scroll-mt-24"
        >
          {/* Editorial Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-200/80 dark:border-white/[0.08] pb-6">
            <div className="space-y-2 max-w-xl">
              <span className="text-[11px] font-mono font-bold tracking-[0.18em] text-[var(--theme-primary)] uppercase block">
                02 / SPONSORSHIP PODIUM
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-zinc-950 dark:text-white tracking-[-0.03em]">
                One podium. Three ways to lead.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-sm leading-relaxed">
              Second Silver on the left, first Gold center stage with Maximum Visibility, and third Bronze on the right.
            </p>
          </div>

          {/* Unified Command Dock (Billing + Brand Preview + Currency) */}
          <SponsorControls
            billingCycle={billingCycle}
            onBillingCycleChange={setBillingCycle}
            currency={currency}
            onCurrencyChange={setCurrency}
            previewBrand={previewBrand}
            onPreviewBrandChange={setPreviewBrand}
            rates={rates}
            isRatesLive={isLive}
          />

          {/* 3D Stepped Olympic Podium Grid */}
          <div className="relative pt-2 sm:pt-4">
            <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-5 text-left items-end">
              {SPONSOR_TIERS.map((tier) => (
                <SponsorTierCard
                  key={tier.id}
                  tier={tier}
                  currency={currency}
                  billingCycle={billingCycle}
                  previewBrand={previewBrand}
                  rates={rates}
                />
              ))}
            </div>

            {/* Architectural Stage Horizon Floor */}
            <div
              aria-hidden="true"
              className="hidden lg:block w-full h-px bg-gradient-to-r from-transparent via-zinc-300 dark:via-white/20 to-transparent"
            />
          </div>

          {/* Single-Line Merchant of Record Note */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400 text-center">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            <span>
              Cards, UPI, Apple Pay &amp; GST/VAT invoices via Dodo Payments (Merchant of Record). Cancel anytime in 1 click.
            </span>
          </div>
        </section>

        {/* 3. Split Editorial Hairline FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="w-full"
        >
          <SponsorFaq />
        </motion.div>

        {/* 4. Architectural Custom Partnerships Strip */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="relative w-full rounded-[28px] border border-zinc-200 dark:border-white/[0.1] bg-white/85 dark:bg-zinc-950/90 px-6 sm:px-12 py-10 sm:py-12 shadow-xl shadow-black/[0.04] dark:shadow-black/50 flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left"
        >
          <div className="space-y-2 max-w-xl">
            <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-[var(--theme-primary)] uppercase block">
              04 / CUSTOM PARTNERSHIPS
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-zinc-950 dark:text-white tracking-tight">
              Need a bespoke sponsorship package?
            </h3>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Let&apos;s design a tailored integration for your developer tool, design system team, or quarterly launch.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2.5 shrink-0">
            <a
              href={EXTERNAL_LINKS.MAILTO}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 text-xs sm:text-sm font-bold hover:opacity-90 transition-opacity shadow-md cursor-pointer group"
            >
              <Mail className="w-4 h-4" />
              <span>Email us</span>
              <ArrowRight className="w-3.5 h-3.5 translate-x-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy sponsor contact email"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 text-xs sm:text-sm font-mono font-semibold text-zinc-700 dark:text-zinc-300 hover:text-[var(--theme-primary)] hover:border-[var(--theme-primary)]/50 transition-colors cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy email</span>
                </>
              )}
            </button>

            <a
              href="https://github.com/sponsors/dkhandelwal2"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-200 hover:text-[var(--theme-primary)] hover:border-[var(--theme-primary)]/50 transition-colors cursor-pointer"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub Sponsors</span>
            </a>

            <a
              href={EXTERNAL_LINKS.X}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-200 hover:text-[var(--theme-primary)] hover:border-[var(--theme-primary)]/50 transition-colors cursor-pointer"
            >
              <XTwitterIcon className="w-3.5 h-3.5" />
              <span>DM on X</span>
            </a>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
