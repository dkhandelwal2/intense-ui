"use client";

import React, { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { APP_ROUTES } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { getShadcnInitCommand } from "@/config/registry";
import { CodeBlock, type PackageManager } from "@/components/docs";
import { HomeCtaMarquee } from "./home-cta-marquee";

export function HomeCta() {
  const [packageManager, setPackageManager] = useState<PackageManager>("npm");
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const node = containerRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    node.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }, []);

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

          <div className="flex w-full min-w-0 flex-1 flex-col gap-5 lg:max-w-[520px] lg:items-end">
            <HomeCtaMarquee />
            <CodeBlock
              code={getShadcnInitCommand(packageManager)}
              language="bash"
              packageManager={packageManager}
              onPackageManagerChange={setPackageManager}
              className="w-full max-w-md border-white/15 bg-black/55"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
