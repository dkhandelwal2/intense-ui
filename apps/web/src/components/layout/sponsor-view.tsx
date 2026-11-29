"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Heart,
  Sparkles,
  ArrowRight,
  Layers,
  Mail,
  Zap,
  Crown,
  Coffee,
} from "lucide-react";
import { GithubIcon } from "@/assets/icons";

interface SponsorTier {
  name: string;
  price: string;
  cadence: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  benefits: string[];
  highlight?: boolean;
}

const SPONSOR_TIERS: SponsorTier[] = [
  {
    name: "Community Backer",
    price: "$5",
    cadence: "per month",
    icon: Coffee,
    description: "Support open-source craft and fluid spring physics research.",
    benefits: [
      "Avatar listed in our Sponsors directory",
      "Public Sponsor badge on GitHub",
      "Our eternal gratitude & community recognition",
    ],
  },
  {
    name: "Pro Builder",
    price: "$29",
    cadence: "per month",
    icon: Zap,
    description: "For active developers & teams shipping with Intense UI.",
    benefits: [
      "Priority component feature & variant requests",
      "Direct Discord / Slack architecture channel access",
      "Name & link featured in the GitHub README",
      "Early preview access to upcoming components",
    ],
    highlight: true,
  },
  {
    name: "Enterprise Patron",
    price: "$250",
    cadence: "per month",
    icon: Crown,
    description: "For companies building mission-critical commercial products.",
    benefits: [
      "Prominent company logo on intense-ui.com homepage & footer",
      "Dedicated 1-on-1 performance profiling support",
      "Custom animation physics tuning guidance",
      "Direct invoice & corporate compliance receipts",
    ],
  },
];

export function SponsorView() {
  return (
    <div className="relative w-full flex flex-col items-center justify-start px-4 sm:px-6 md:px-8 pt-8 sm:pt-12 pb-16 sm:pb-24">
      {/* Ambient background glows */}
      <div className="pointer-events-none absolute top-12 left-1/2 -translate-x-1/2 w-[340px] sm:w-[700px] h-[300px] sm:h-[450px] bg-gradient-to-tr from-[var(--theme-primary)]/15 via-rose-500/10 to-transparent blur-3xl -z-10 rounded-full" />
      <div className="pointer-events-none absolute bottom-12 right-1/4 w-[260px] sm:w-[480px] h-[260px] sm:h-[480px] bg-pink-500/10 blur-3xl -z-10 rounded-full" />

      <div className="relative w-full max-w-5xl mx-auto flex flex-col items-center text-center space-y-8 sm:space-y-10">
        {/* Badge & Icon */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center space-y-3 sm:space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-white/10 shadow-xs text-xs font-mono font-semibold text-zinc-700 dark:text-zinc-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500" />
            </span>
            <span>BACK THE CRAFT • OPEN SOURCE SPONSORSHIP</span>
          </div>

          <div
            style={{
              backgroundColor: "color-mix(in srgb, #FF0084 12%, transparent)",
              color: "#FF0084",
            }}
            className="h-14 w-14 sm:h-18 sm:w-18 rounded-2xl sm:rounded-3xl border border-rose-500/20 flex items-center justify-center shadow-lg shadow-rose-500/10"
          >
            <Heart className="w-7 h-7 sm:w-9 sm:h-9 text-rose-500 fill-rose-500/20" />
          </div>
        </motion.div>

        {/* Header Typography */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4 max-w-2xl"
        >
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-zinc-950 dark:text-white">
            Sponsor Intense UI
          </h1>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-100 dark:bg-zinc-900 text-xs font-mono font-bold uppercase tracking-wider text-[var(--theme-primary)]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Independent Open Source Craft</span>
          </div>

          <p className="text-base sm:text-xl font-medium text-zinc-600 dark:text-zinc-300 leading-relaxed pt-2">
            Help fund fluid spring physics, zero bloat, and enterprise-grade UI craftsmanship.
          </p>

          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-normal leading-relaxed max-w-xl mx-auto">
            Intense UI is 100% open-source under the permissive MIT license. Zero paywalls, zero telemetry, and zero venture backing. Every contribution goes directly toward open-source research, 60+ FPS motion profiling, and new tactile components.
          </p>
        </motion.div>

        {/* Sponsor Tiers Grid */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 text-left"
        >
          {SPONSOR_TIERS.map((tier, idx) => {
            const TierIcon = tier.icon;
            return (
              <div
                key={idx}
                className={`relative p-6 sm:p-7 rounded-3xl bg-white/70 dark:bg-zinc-900/60 backdrop-blur-xl border ${tier.highlight
                    ? "border-[var(--theme-primary)] dark:border-[var(--theme-primary)]/80 ring-2 ring-[var(--theme-primary)]/20 shadow-xl dark:shadow-[0_0_40px_-10px_rgba(255,0,132,0.3)]"
                    : "border-zinc-200/80 dark:border-white/10 shadow-lg dark:shadow-2xl dark:shadow-black/40"
                  } flex flex-col justify-between space-y-6`}
              >
                {tier.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[var(--theme-primary)] text-white text-[10px] font-mono font-bold tracking-wider uppercase shadow-md">
                    Most Popular
                  </div>
                )}

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="h-10 w-10 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-800 dark:text-zinc-200">
                      <TierIcon className="w-5 h-5 text-[var(--theme-primary)]" />
                    </div>
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider font-bold">
                      {tier.name}
                    </span>
                  </div>

                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl sm:text-4xl font-black text-zinc-950 dark:text-white">
                        {tier.price}
                      </span>
                      <span className="text-xs font-mono text-zinc-500">
                        /{tier.cadence}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2 leading-relaxed">
                      {tier.description}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-2 border-t border-zinc-200/60 dark:border-zinc-800/80 text-xs text-zinc-600 dark:text-zinc-300">
                    {tier.benefits.map((benefit, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2">
                        <span className="text-emerald-500 font-bold shrink-0">✓</span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={`https://github.com/sponsors/dkhandelwal2`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold text-center transition-all cursor-pointer inline-flex items-center justify-center gap-2 ${tier.highlight
                      ? "bg-[var(--theme-primary)] hover:opacity-90 text-white shadow-md"
                      : "bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 hover:opacity-90 shadow-xs"
                    }`}
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>Sponsor Tier</span>
                </a>
              </div>
            );
          })}
        </motion.div>

        {/* Secondary Direct Contact Action */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-center gap-3 pt-2"
        >
          <a
            href="https://github.com/sponsors/dkhandelwal2"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 text-xs sm:text-sm font-semibold hover:opacity-90 transition-all shadow-md cursor-pointer group"
          >
            <GithubIcon className="w-4 h-4" />
            <span>GitHub Sponsors</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </a>

          <a
            href="mailto:intenseui.official@gmail.com?subject=Corporate%20Sponsorship%20Inquiry%20-%20Intense%20UI"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-200 hover:text-[var(--theme-primary)] hover:border-[var(--theme-primary)]/50 transition-all shadow-xs cursor-pointer"
          >
            <Mail className="w-4 h-4" />
            <span>Custom / Enterprise Inquiries</span>
          </a>

          <Link
            href="/docs/components"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-200 hover:text-[var(--theme-primary)] hover:border-[var(--theme-primary)]/50 transition-all shadow-xs cursor-pointer"
          >
            <Layers className="w-4 h-4" />
            <span>Browse Components</span>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
