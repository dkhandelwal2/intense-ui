"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Mail } from "lucide-react";
import { GithubIcon, XTwitterIcon } from "@/assets/icons";
import { Logo } from "@/components/layout/header-components/logo";
import {
  FOOTER_CONFIG,
  type FooterLink,
  type FooterSocialLink,
} from "@/config/footer";
import { FooterNewsletter } from "./footer-newsletter";
import { InteractiveParticleText } from "./interactive-particle-text";
import { Separator } from "../ui/separator";

function FooterLegalLink({ link }: { readonly link: FooterLink }) {
  const cls =
    "text-sm font-semibold tracking-[-0.03em] text-zinc-900 dark:text-zinc-200 hover:text-[var(--theme-primary)] transition-colors duration-300 whitespace-nowrap";

  if (link.isExternal) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={`${cls} font-mono text-xs`}>
        {link.label}
      </a>
    );
  }

  return (
    <Link href={link.href} className={cls}>
      {link.label}
    </Link>
  );
}

function BulletNavLink({ link }: { readonly link: FooterLink }) {
  const content = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-3.5 -inset-y-1.5 rounded-full bg-[var(--theme-primary)] scale-75 opacity-0 group-hover/nav:scale-100 group-hover/nav:opacity-100 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
      />
      <span
        aria-hidden="true"
        className="relative z-10 h-[7px] w-[7px] rounded-full bg-zinc-900 dark:bg-zinc-200 group-hover/nav:bg-white group-hover/nav:scale-125 transition-all duration-300 shrink-0"
      />
      <span className="relative z-10 overflow-hidden leading-[1.25]">
        <span className="block text-zinc-900 dark:text-zinc-100 group-hover/nav:-translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
          {link.label}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 text-white translate-y-full group-hover/nav:translate-y-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
        >
          {link.label}
        </span>
      </span>
    </>
  );

  const cls =
    "group/nav relative inline-flex items-center gap-2.5 sm:gap-3 w-fit text-lg sm:text-2xl lg:text-[26px] font-semibold tracking-[-0.04em] cursor-pointer";

  if (link.isExternal) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={cls}>
        {content}
      </a>
    );
  }

  return (
    <Link href={link.href} className={cls}>
      {content}
    </Link>
  );
}

function SocialButton({ social }: { readonly social: FooterSocialLink }) {
  const Icon =
    social.type === "x"
      ? XTwitterIcon
      : social.type === "email"
        ? Mail
        : GithubIcon;
  const isMailto = social.href.startsWith("mailto:");
  return (
    <a
      href={social.href}
      target={isMailto ? undefined : "_blank"}
      rel={isMailto ? undefined : "noopener noreferrer"}
      aria-label={social.label}
      title={social.label}
      className="group/soc relative h-11 w-11 rounded-full bg-[#fffffa] dark:bg-zinc-900 border border-zinc-200/70 dark:border-white/10 flex items-center justify-center overflow-hidden transition-transform duration-300 active:scale-95"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-[var(--theme-primary)] scale-0 group-hover/soc:scale-100 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
      />
      <Icon className="relative z-10 w-4 h-4 text-zinc-900 dark:text-zinc-200 group-hover/soc:text-white group-hover/soc:scale-110 transition-all duration-300" />
    </a>
  );
}

export function ExpandingFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isBlurActive, setIsBlurActive] = useState(false);

  useEffect(() => {
    const syncScroll = () => {
      const scrolled = window.scrollY > 24;
      setHasScrolled(scrolled);
      if (!scrolled) setIsBlurActive(false);
    };
    syncScroll();
    window.addEventListener("scroll", syncScroll, { passive: true });
    return () => window.removeEventListener("scroll", syncScroll);
  }, [pathname]);

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next = latest > 0.08 && window.scrollY > 24;
    setIsBlurActive((prev) => (prev === next ? prev : next));
  });

  const circleScale = useTransform(scrollYProgress, [0, 1], [0.5, 5.5]);
  const cardScale = useTransform(scrollYProgress, [0, 1], [0.85, 1]);
  const watermarkOpacity = useTransform(scrollYProgress, [0.15, 0.85], [0, 1]);
  const watermarkScale = useTransform(scrollYProgress, [0.15, 0.9], [0.75, 1]);
  const watermarkRotate = useTransform(scrollYProgress, [0.15, 0.9], [-24, -12]);
  const watermarkY = useTransform(scrollYProgress, [0.15, 0.9], [28, 0]);

  const primaryNavLinks = FOOTER_CONFIG.navigation
    .filter((section) => section.title !== "Legal")
    .flatMap((section) => section.links);
  const legalLinks =
    FOOTER_CONFIG.navigation.find((section) => section.title === "Legal")?.links ?? [];

  const [leadSentence, ...restSentences] =
    FOOTER_CONFIG.brand.description.split(". ");
  const firstPart = leadSentence ? `${leadSentence}.` : FOOTER_CONFIG.brand.description;
  const secondPart = restSentences.join(". ");

  return (
    <footer
      ref={footerRef}
      className="relative z-10 w-full p-2.5 sm:p-5 overflow-visible select-none"
    >
      {/* Subtle depth-of-field blur over <main> only once footer scrolls into view */}
      {!shouldReduceMotion && hasScrolled && (
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed inset-0 -z-20 transform-gpu bg-background/70 transition-opacity duration-300 ${isBlurActive ? "opacity-100" : "opacity-0"
            }`}
        />
      )}

      {/* Expanding Theme Circle Backdrop (scroll reveal) */}
      <motion.div
        aria-hidden="true"
        style={{ scale: shouldReduceMotion ? 5.5 : circleScale }}
        className="pointer-events-none absolute top-[calc(50%-250px)] left-[calc(50%-250px)] w-[500px] h-[500px] rounded-full bg-[var(--theme-primary)] will-change-transform"
      />

      {/* Rounded Outer Card Container */}
      <motion.div
        style={{ scale: shouldReduceMotion ? 1 : cardScale }}
        className="relative z-10 w-full rounded-[28px] sm:rounded-[40px] bg-[#f7f7ed] dark:bg-[#0c0c0e] text-zinc-900 dark:text-zinc-100 border border-black/5 dark:border-white/10 pt-10 pb-8 sm:pt-14 sm:pb-12 lg:pt-16 lg:pb-14 overflow-hidden will-change-transform"
      >
        {/* Top-right logo icon watermark (scroll reveal) */}
        <motion.div
          aria-hidden="true"
          style={
            shouldReduceMotion
              ? { opacity: 1, rotate: -12 }
              : {
                opacity: watermarkOpacity,
                scale: watermarkScale,
                rotate: watermarkRotate,
                y: watermarkY,
              }
          }
          className="pointer-events-none absolute -top-10 -right-10 sm:-top-16 sm:-right-16 h-48 w-48 sm:h-72 sm:w-72 lg:h-88 lg:w-88 select-none"
        >
          <Image
            src="/logo-icon.png"
            alt="IntenseUI Logo"
            width={360}
            height={360}
            unoptimized
            className="h-full w-full object-contain opacity-[0.045] dark:opacity-[0.06]"
          />
        </motion.div>

        <div className="relative z-10 max-w-[1600px] mx-auto px-5 sm:px-10 flex flex-col gap-6 sm:gap-8 lg:gap-10">
          {/* 1. Top Section: Brand Identity (Left) + Editorial Statement & CLI Copy (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: Logo + Origin + Newsletter */}
            <div className="lg:col-span-6 space-y-7">
              <div className="space-y-3">
                <Logo imageClassName="h-9 w-[126px] sm:h-11 sm:w-[154px]" />
              </div>
              <p className="text-xl sm:text-2xl lg:text-[28px] font-semibold tracking-[-0.04em] leading-[1.3] max-w-[600px]">
                <span className="text-zinc-500 dark:text-zinc-400">{firstPart} </span>
                {secondPart && (
                  <span className="text-zinc-900 dark:text-white">{secondPart}</span>
                )}
              </p>
              <p className="text-xs font-mono font-semibold tracking-[-0.025em] text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-[240px]">
                {FOOTER_CONFIG.brand.origin.prefix}{" "}
                <span className="text-red-500 animate-pulse">
                  {FOOTER_CONFIG.brand.origin.highlight}
                </span>{" "}
                {FOOTER_CONFIG.brand.origin.suffix}
              </p>
            </div>

            {/* Right: Two-Tone Editorial Statement + Quick CLI Copy Control */}
            <div className="lg:col-span-6 space-y-8 h-full flex flex-col justify-end">
              <FooterNewsletter />
            </div>
          </div>

          {/* 2. Middle Section: Socials/Legal/Resources (Left on lg, below Nav on mobile) + 3x2 Bullet Navigation (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col gap-8 sm:gap-6">
              {/* Socials */}
              <div className="space-y-3">
                <div className="text-xs font-semibold tracking-[-0.025em] text-zinc-500 dark:text-zinc-400">
                  Let's connect
                </div>
                <div className="flex items-center gap-2.5">
                  {FOOTER_CONFIG.socials.map((social) => (
                    <SocialButton key={social.href} social={social} />
                  ))}
                </div>
              </div>

              {/* Legal */}
              <div className="space-y-3">
                <div className="text-xs font-semibold tracking-[-0.025em] text-zinc-500 dark:text-zinc-400">
                  Legal
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  {legalLinks.map((link) => (
                    <FooterLegalLink key={link.href} link={link} />
                  ))}
                </div>
              </div>

              {/* Indexing */}
              {/* <div className="space-y-3">
                <div className="text-xs font-semibold tracking-[-0.025em] text-zinc-500 dark:text-zinc-400">
                  Indexing
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  {FOOTER_CONFIG.resources.map((link) => (
                    <FooterLegalLink key={link.href} link={link} />
                  ))}
                </div>
              </div> */}
            </div>

            {/* Right: Navigation Links */}
            <nav
              aria-label="Footer navigation"
              className="lg:col-span-6 order-1 lg:order-2 space-y-5"
            >
              <div className="text-xs font-semibold tracking-[-0.025em] text-zinc-500 dark:text-zinc-400">
                Navigation
              </div>
              <ul className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-x-4 sm:gap-x-10 gap-y-3 sm:gap-y-4">
                {primaryNavLinks.map((link) => (
                  <li key={link.href}>
                    <BulletNavLink link={link} />
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* 3. Bottom Section: Full-Width Interactive Particle Wordmark + Copyright at Bottom */}
          <div className="flex flex-col items-center gap-4 sm:gap-6 w-full">
            <div className="w-full overflow-visible">
              <InteractiveParticleText
                text={FOOTER_CONFIG.wordmark.text}
                height={240}
              />
            </div>

            <Separator />

            <div className="w-full pt-4 sm:pt-5 flex sm:justify-between sm:flex-row flex-col-reverse items-center justify-between sm:gap-0 gap-4">
              <p className="text-xs font-mono font-semibold tracking-[-0.025em] text-zinc-500 dark:text-zinc-400 text-center">
                {FOOTER_CONFIG.copyright}
              </p>
              <div className="flex flex-wrap justify-center items-center gap-x-5 gap-y-2">
                {FOOTER_CONFIG.resources.map((link) => (
                  <FooterLegalLink key={link.href} link={link} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
