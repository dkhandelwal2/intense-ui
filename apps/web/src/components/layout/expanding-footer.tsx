"use client";

import Link from "next/link";
import { GithubIcon, XTwitterIcon } from "@/assets/icons";
import { Logo } from "@/components/layout/header-components/logo";
import { FOOTER_CONFIG, type FooterLink } from "@/config/footer";
import { InteractiveParticleText } from "./interactive-particle-text";

function FooterNavLink({
  link,
  className = "",
}: {
  readonly link: FooterLink;
  readonly className?: string;
}) {
  const baseClass = `hover:text-zinc-950 dark:hover:text-white transition-colors ${className}`;

  if (link.isExternal) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClass}
      >
        {link.label}
      </a>
    );
  }

  return (
    <Link href={link.href} className={baseClass}>
      {link.label}
    </Link>
  );
}

export function ExpandingFooter() {

  return (
    <footer className="relative w-full border-t border-zinc-200/80 dark:border-white/10 bg-background text-foreground overflow-hidden select-none">
      {/* Subtle ambient brand glow for spatial depth */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-gradient-to-b from-[var(--theme-primary)]/10 to-transparent blur-3xl -z-10" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-20 sm:pt-20 lg:pt-16 pb-4">
        {/* Row 1: Brand details (left) & Navigation links (right) */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-8 sm:gap-10 lg:gap-16 pb-8 sm:pb-10 border-b border-black/5 dark:border-white/10">
          {/* Left Column: Brand Identity, Origin & Socials */}
          <div className="max-w-sm lg:max-w-xs xl:max-w-sm space-y-4">
            <div className="flex items-center gap-3">
              <Logo className="h-8 sm:h-9" />
            </div>

            <p className="text-sm text-zinc-600 dark:text-zinc-400 font-medium leading-relaxed">
              {FOOTER_CONFIG.brand.description}
            </p>

            <div className="flex items-center gap-4 pt-1 text-zinc-500 dark:text-zinc-400">
              {FOOTER_CONFIG.socials.map((social) => {
                const Icon = social.type === "x" ? XTwitterIcon : GithubIcon;
                return (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-zinc-950 dark:hover:text-white transition-colors flex items-center gap-2"
                    aria-label={social.label}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>

            <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400 text-center sm:text-left">
              {FOOTER_CONFIG.brand.origin.prefix}{" "}
              <span className="text-red-500 animate-pulse">
                {FOOTER_CONFIG.brand.origin.highlight}
              </span>{" "}
              {FOOTER_CONFIG.brand.origin.suffix}
            </div>
          </div>

          {/* Right Column: Navigation Links mapped from config */}
          <nav className="grid grid-cols-3 gap-8 sm:gap-10 lg:gap-12 xl:gap-16 pt-1">
            {FOOTER_CONFIG.navigation.map((section) => (
              <div key={section.title} className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 font-mono">
                  {section.title}
                </div>
                <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <FooterNavLink link={link} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Row 2: Copyright (left) & Resource Links (right, single line) */}
        <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 pt-6 text-xs text-zinc-500 dark:text-zinc-400">
          <div>{FOOTER_CONFIG.copyright}</div>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-5 gap-y-2">
            {FOOTER_CONFIG.resources.map((link) => (
              <FooterNavLink
                key={link.href}
                link={link}
                className="whitespace-nowrap"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Hero: Particle Canvas Wordmark */}
      <div className="relative w-full overflow-hidden flex justify-center items-end sm:py-8"
        style={{ maskImage: 'linear-gradient(rgb(0, 0, 0) 60%, rgba(0, 0, 0, 0))' }}
      >
        <InteractiveParticleText
          text={FOOTER_CONFIG.wordmark.text}
          height={FOOTER_CONFIG.wordmark.height}
        />
      </div>
    </footer >
  );
}
