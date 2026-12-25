"use client";

import React, { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy, Terminal } from "lucide-react";
import { APP_ROUTES } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { HOME_INSTALL_TABS } from "./constants";
import type { HomeInstallTabId } from "./types";

export function HomeCta() {
  const [activeTab, setActiveTab] = useState<HomeInstallTabId>("npm");
  const [copied, setCopied] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentTab =
    HOME_INSTALL_TABS.find((tab) => tab.id === activeTab) ??
    HOME_INSTALL_TABS[0];

  const handleMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const node = containerRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    node.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }, []);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(currentTab.command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }, [currentTab.command]);

  return (
    <section className="mx-auto w-full max-w-[1320px] px-4 pb-20 pt-8 sm:px-6 md:pb-28">
      <div
        ref={containerRef}
        onPointerMove={handleMove}
        className="group/cta relative overflow-hidden rounded-[32px] bg-[#141318] p-7 text-white sm:p-12 lg:p-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300 opacity-80 group-hover/cta:opacity-100"
          style={{
            background:
              "radial-gradient(560px circle at var(--mx, 70%) var(--my, 30%), rgba(255, 0, 132, 0.28), transparent 60%)",
          }}
        />

        <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--theme-primary)]">
              Get Started
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold leading-[1.06] tracking-[-0.04em] sm:text-5xl">
              Copy and paste into your apps. Free forever.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
              Accessible. Customizable. Open Source. Install directly into your
              codebase via CLI or copy the source files.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={APP_ROUTES.INSTALLATION}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[var(--theme-primary)] px-7 text-sm font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Read Installation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={APP_ROUTES.MCP}
                className="inline-flex h-12 items-center rounded-full border border-white/20 bg-white/10 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                MCP Guide
              </Link>
              <Link
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center rounded-full px-3 text-sm font-semibold text-white/80 hover:text-white"
              >
                GitHub
              </Link>
            </div>
          </div>

          <div className="w-full max-w-md rounded-2xl border border-white/15 bg-black/45 p-5 backdrop-blur-xl">
            <div className="flex items-center justify-between gap-2">
              <div
                role="tablist"
                aria-label="Package manager"
                className="flex flex-wrap gap-1.5"
              >
                {HOME_INSTALL_TABS.map((tab) => {
                  const isActive = tab.id === activeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveTab(tab.id);
                        setCopied(false);
                      }}
                      className={cn(
                        "cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors",
                        isActive
                          ? "bg-white text-[#141318]"
                          : "bg-white/10 text-white/75 hover:bg-white/20 hover:text-white"
                      )}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
              <Terminal className="h-4 w-4 text-white/50" />
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-white/12 bg-white/[0.06] px-3.5 py-2.5">
              <code className="truncate font-mono text-xs text-white sm:text-[13px]">
                {currentTab.command}
              </code>
              <button
                type="button"
                onClick={handleCopy}
                aria-label={copied ? "Command copied" : "Copy install command"}
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[var(--theme-primary)] text-white transition-transform hover:scale-105"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
