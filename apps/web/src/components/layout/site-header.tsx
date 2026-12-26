"use client";

import React, { useState, useEffect, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  Logo,
  HeaderNav,
  HeaderActions,
  HeaderSearchDialog,
  HeaderSettingsDialog,
  HeaderMobileMenu,
  useHeaderScroll,
} from "./header-components";

export { Logo, type LogoProps } from "./header-components";

/**
 * SiteHeader: Floating dynamic-island navigation header orchestrator
 */
export function SiteHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const isComponentPage = /^\/docs\/components\/[^/]+/.test(pathname ?? "");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Close settings sheet if user navigates away from component pages
  useEffect(() => {
    if (!isComponentPage && isSettingsOpen) {
      setIsSettingsOpen(false);
    }
  }, [isComponentPage, isSettingsOpen]);

  const {
    isScrolled,
    headerMaxWidth,
    navOpacity,
    navScale,
    navX,
    navPointerEvents,
    desktopHamburgerWidth,
    desktopHamburgerOpacity,
    desktopHamburgerScale,
    desktopHamburgerMarginLeft,
    desktopHamburgerPointerEvents,
  } = useHeaderScroll();

  const handleToggleMenu = useCallback(() => {
    setIsMenuOpen((prev) => !prev);
  }, []);

  const handleCloseMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [isMenuOpen]);

  const handleNavigate = (href: string) => {
    handleCloseMenu();
    setIsSearchOpen(false);
    router.push(href);
  };

  return (
    <>
      {/* ─── 0. EDGE-TO-EDGE TRANSPARENT BLUR AREA BEHIND HEADER ─── */}
      <div
        className="fixed top-0 left-0 right-0 h-20 z-[60] pointer-events-none backdrop-blur-[2px] bg-transparent"
        style={{
          backdropFilter: "blur(2px)",
          WebkitBackdropFilter: "blur(2px)",
        }}
        aria-hidden="true"
      />

      {/* ─── 1. FIXED FLOATING HEADER BAR ─── */}
      <header className="fixed top-0 left-0 right-0 z-[70] pointer-events-none py-3 px-4 sm:px-6 md:px-8 flex justify-center">
        <div className="w-full max-w-7xl relative flex justify-center">
          <motion.div
            initial={false}
            style={{
              maxWidth: isMenuOpen ? 820 : headerMaxWidth,
            }}
            className={cn(
              "w-full h-14 rounded-full flex items-center justify-between px-5 sm:px-6 pointer-events-auto backdrop-blur-xl relative border transition-[background-color,border-color,box-shadow] duration-200 will-change-[max-width] max-lg:!max-w-full",
              isScrolled || isMenuOpen
                ? "bg-white/95 dark:bg-[#121215]/98 border-zinc-200/90 dark:border-white/20 shadow-[0_4px_16px_rgba(0,0,0,0.06),0_12px_36px_-6px_rgba(0,0,0,0.08)] dark:shadow-[0_20px_50px_-10px_rgba(0,0,0,0.95),0_1px_0_0_rgba(255,255,255,0.25)_inset,0_0_30px_0_rgba(255,255,255,0.05)]"
                : "bg-background/80 dark:bg-[#0c0c0e]/80 border-zinc-200/40 dark:border-white/10 lg:border-transparent shadow-none"
            )}
          >
            {/* Left side: Logo */}
            <div className="flex items-center gap-3 shrink-0">
              <Logo onClick={handleCloseMenu} />
            </div>

            {/* Center: Navigation Menu Tabs (Desktop lg:) */}
            <HeaderNav
              isMenuOpen={isMenuOpen}
              navOpacity={navOpacity}
              navScale={navScale}
              navX={navX}
              navPointerEvents={navPointerEvents}
            />

            {/* Right side: Search, GitHub, Theme, and Hamburger buttons */}
            <HeaderActions
              isMenuOpen={isMenuOpen}
              onOpenSearch={() => {
                if (isMenuOpen) handleCloseMenu();
                setIsSearchOpen(true);
              }}
              onOpenSettings={() => {
                if (isMenuOpen) handleCloseMenu();
                setIsSettingsOpen(true);
              }}
              showSettings={isComponentPage}
              onToggleMenu={handleToggleMenu}
              desktopHamburgerWidth={desktopHamburgerWidth}
              desktopHamburgerOpacity={desktopHamburgerOpacity}
              desktopHamburgerScale={desktopHamburgerScale}
              desktopHamburgerMarginLeft={desktopHamburgerMarginLeft}
              desktopHamburgerPointerEvents={desktopHamburgerPointerEvents}
            />
          </motion.div>
        </div>
      </header>

      {/* ─── 2. FULL SCREEN CENTERED MENU OVERLAY ─── */}
      <HeaderMobileMenu isOpen={isMenuOpen} onClose={handleCloseMenu} />

      {/* ─── 3. INTERACTIVE SEARCH COMMAND DIALOG MODAL ─── */}
      <HeaderSearchDialog
        isOpen={isSearchOpen}
        onOpen={() => {
          if (isMenuOpen) handleCloseMenu();
          setIsSearchOpen(true);
        }}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={handleNavigate}
      />

      {/* ─── 4. DISPLAY & WIDGET SETTINGS BOTTOM SHEET (COMPONENT PAGES ONLY) ─── */}
      {isComponentPage && (
        <HeaderSettingsDialog
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
        />
      )}
    </>
  );
}
