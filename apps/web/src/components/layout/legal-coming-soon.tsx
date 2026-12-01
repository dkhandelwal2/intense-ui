"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  FileText,
  ArrowRight,
  Layers,
  BookOpen,
  Mail,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { APP_ROUTES } from "@/config/routes";
import { EXTERNAL_LINKS } from "@/config/links";

export type LegalDocType = "privacy" | "terms";

interface LegalConfig {
  badge: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  tenets: {
    title: string;
    description: string;
  }[];
}

const LEGAL_CONFIGS: Record<LegalDocType, LegalConfig> = {
  privacy: {
    badge: "PRIVACY GOVERNANCE • COMING SOON",
    title: "Privacy Policy",
    subtitle: "Coming Soon",
    tagline: "Zero telemetry. Zero cookies. 100% developer respect.",
    description:
      "We are currently formalizing our comprehensive Privacy Policy to ensure transparent data governance and full GDPR/CCPA compliance. Intense UI is engineered as a client-side component registry that operates entirely within your own code repository.",
    icon: ShieldCheck,
    tenets: [
      {
        title: "Zero Analytics or Tracking",
        description:
          "Our component registry and libraries include zero analytics scripts, beacons, or telemetry probes. Your users' interactions remain strictly between you and your users.",
      },
      {
        title: "Client-Side Spring Execution",
        description:
          "Every component compiles and renders entirely on your clients or server without piping data through third-party intermediaries or proprietary APIs.",
      },
      {
        title: "Developer Data Sovereignty",
        description:
          "Code you copy and paste belongs 100% to you. We do not inspect, log, or track your application builds, deployments, or repository contents.",
      },
    ],
  },
  terms: {
    badge: "LEGAL TERMS & LICENSING • COMING SOON",
    title: "Terms and Conditions",
    subtitle: "Coming Soon",
    tagline: "Permissive MIT License. Unrestricted commercial creation.",
    description:
      "We are finalizing our formal Terms and Conditions. Intense UI is proudly released as an open-source component suite under the MIT License — granting you complete freedom to build, adapt, and distribute software without vendor lock-in.",
    icon: FileText,
    tenets: [
      {
        title: "Permissive MIT License",
        description:
          "Free for personal, enterprise, and commercial projects with zero royalty fees. You have full legal freedom to use every component in client work.",
      },
      {
        title: "Complete Code Ownership",
        description:
          "When you copy or install an Intense UI component into your codebase, it becomes your code. Modify styles, physics models, and DOM structure freely.",
      },
      {
        title: "No Vendor Lock-In",
        description:
          "Zero runtime licensing servers, zero subscription checkpoints, and zero mandatory cloud services required to run your interfaces.",
      },
    ],
  },
};

export interface LegalComingSoonProps {
  type: LegalDocType;
}

export function LegalComingSoon({ type }: LegalComingSoonProps) {
  const config = LEGAL_CONFIGS[type];
  const Icon = config.icon;

  return (
    <div className="relative w-full flex flex-col items-center justify-start px-4 sm:px-6 md:px-8 pt-8 sm:pt-12 pb-16 sm:pb-24">
      {/* Ambient background glows */}
      <div className="pointer-events-none absolute top-12 left-1/2 -translate-x-1/2 w-[340px] sm:w-[700px] h-[300px] sm:h-[450px] bg-gradient-to-tr from-[var(--theme-primary)]/15 via-pink-500/10 to-transparent blur-3xl -z-10 rounded-full" />
      <div className="pointer-events-none absolute bottom-12 right-1/4 w-[260px] sm:w-[480px] h-[260px] sm:h-[480px] bg-purple-500/10 blur-3xl -z-10 rounded-full" />

      <div className="relative w-full max-w-4xl mx-auto flex flex-col items-center text-center space-y-8 sm:space-y-10">
        {/* Animated Badge & Icon */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center space-y-3 sm:space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-white/10 shadow-xs text-xs font-mono font-semibold text-zinc-700 dark:text-zinc-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--theme-primary)] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--theme-primary)]" />
            </span>
            <span>{config.badge}</span>
          </div>

          <div
            style={{
              backgroundColor:
                "color-mix(in srgb, var(--theme-primary) 12%, transparent)",
              color: "var(--theme-primary)",
            }}
            className="h-14 w-14 sm:h-18 sm:w-18 rounded-2xl sm:rounded-3xl border border-[var(--theme-primary)]/20 flex items-center justify-center shadow-lg shadow-[var(--theme-primary)]/10"
          >
            <Icon className="w-7 h-7 sm:w-9 sm:h-9" />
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
            {config.title}
          </h1>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-100 dark:bg-zinc-900 text-xs font-mono font-bold uppercase tracking-wider text-[var(--theme-primary)]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{config.subtitle}</span>
          </div>

          <p className="text-base sm:text-xl font-medium text-zinc-600 dark:text-zinc-300 leading-relaxed pt-2">
            {config.tagline}
          </p>

          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-normal leading-relaxed max-w-xl mx-auto">
            {config.description}
          </p>
        </motion.div>

        {/* Tenets / Key Commitments Card Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 text-left"
        >
          {config.tenets.map((tenet, idx) => (
            <div
              key={idx}
              className="p-5 sm:p-6 rounded-2xl bg-white/70 dark:bg-zinc-900/60 backdrop-blur-xl border border-zinc-200/80 dark:border-white/10 shadow-lg dark:shadow-2xl dark:shadow-black/40 flex flex-col justify-between space-y-3"
            >
              <div className="flex items-center gap-2 text-emerald-500 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span className="text-xs font-mono uppercase tracking-wider font-bold">
                  Core Principle
                </span>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100">
                  {tenet.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-normal">
                  {tenet.description}
                </p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Navigation & Contact Actions */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-center gap-3 pt-4"
        >
          <Link
            href={APP_ROUTES.DOCS}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 text-xs sm:text-sm font-semibold hover:opacity-90 transition-all shadow-md cursor-pointer group"
          >
            <BookOpen className="w-4 h-4" />
            <span>Read Documentation</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>

          <Link
            href={APP_ROUTES.COMPONENTS}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-200 hover:text-[var(--theme-primary)] hover:border-[var(--theme-primary)]/50 transition-all shadow-xs cursor-pointer"
          >
            <Layers className="w-4 h-4" />
            <span>Browse Components</span>
          </Link>

          <a
            href={EXTERNAL_LINKS.MAILTO}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-200 hover:text-[var(--theme-primary)] hover:border-[var(--theme-primary)]/50 transition-all shadow-xs cursor-pointer"
          >
            <Mail className="w-4 h-4" />
            <span>Legal Inquiries</span>
          </a>
        </motion.div>
      </div>
    </div>
  );
}
