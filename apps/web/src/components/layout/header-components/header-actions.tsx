"use client";

import { motion } from "framer-motion";
import { Search, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";
import { GithubIcon, SparkleStarIcon } from "@/assets/icons";
import { siteConfig } from "@/config/site";
import { useGitHubStars } from "@/hooks/use-github-stars";
import { HeaderActionsProps } from "./types";

function HamburgerLines({ isMenuOpen, isDesktop }: { isMenuOpen: boolean; isDesktop?: boolean }) {
  const yOffset = isDesktop ? 4 : 4.5;
  const wClass = isDesktop ? "w-3.5 h-[2px]" : "w-4 h-[2px]";
  return (
    <div className={cn("relative flex items-center justify-center pointer-events-none", isDesktop ? "w-4 h-4" : "w-5 h-5")}>
      <motion.span
        initial={false}
        animate={isMenuOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -yOffset }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className={cn("bg-current rounded-full absolute", wClass)}
      />
      <motion.span
        initial={false}
        animate={isMenuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className={cn("bg-current rounded-full absolute", wClass)}
      />
      <motion.span
        initial={false}
        animate={isMenuOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: yOffset }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className={cn("bg-current rounded-full absolute", wClass)}
      />
    </div>
  );
}

export function HeaderActions({
  isMenuOpen,
  onOpenSearch,
  onOpenSettings,
  showSettings = false,
  onToggleMenu,
  desktopHamburgerWidth,
  desktopHamburgerOpacity,
  desktopHamburgerScale,
  desktopHamburgerMarginLeft,
  desktopHamburgerPointerEvents,
}: HeaderActionsProps) {
  const { starCountText } = useGitHubStars();

  return (
    <div className="flex items-center gap-2 shrink-0">
      {/* 1. Search trigger button */}
      <button
        type="button"
        onClick={onOpenSearch}
        aria-label="Search documentation"
        className={cn(
          "inline-flex items-center justify-center rounded-full bg-zinc-100/80 dark:bg-white/[0.06] border border-black/[0.06] dark:border-white/[0.08] hover:border-[#E10075]/40 dark:hover:border-[#FF2E97]/40 hover:bg-zinc-100 dark:hover:bg-white/[0.09] text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-all cursor-pointer shrink-0 group active:scale-95",
          "h-10 w-10 sm:h-9 sm:w-auto sm:px-3 sm:gap-2"
        )}
        title="Search documentation (⌘K)"
      >
        <Search className="h-4 w-4 text-zinc-500 dark:text-zinc-400 group-hover:text-[#C80067] dark:group-hover:text-[#FF4DA6] transition-colors" />
        <span className="hidden sm:inline text-xs text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors">
          Search
        </span>
        <kbd className="hidden xl:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[10px] font-mono text-zinc-500 dark:text-zinc-400 bg-white/80 dark:bg-white/[0.07]">
          ⌘K
        </kbd>
      </button>

      {/* 2. Desktop GitHub repository button with dynamic star counter */}
      <div className="hidden md:flex items-center gap-2">
        <a
          href={siteConfig.links.github}
          target="_blank"
          rel="noopener noreferrer"
          title="GitHub Repository & Stars"
          className="group inline-flex items-center gap-2 h-8 sm:h-9 px-3 rounded-full bg-black/5 dark:bg-zinc-900/90 border border-black/10 dark:border-white/10 hover:border-amber-500/40 hover:bg-black/10 dark:hover:bg-zinc-800/90 transition-all shrink-0 cursor-pointer select-none active:scale-95 shadow-xs"
        >
          <div className="relative w-4.5 h-4.5 flex items-center justify-center shrink-0">
            <GithubIcon className="w-4 h-4 absolute transition-all duration-300 ease-out transform group-hover:scale-0 group-hover:rotate-45 group-hover:opacity-0 text-zinc-600 dark:text-zinc-400 group-hover:text-foreground" />
            <SparkleStarIcon className="w-4.5 h-4.5 absolute transition-all duration-300 ease-out transform scale-0 -rotate-45 opacity-0 group-hover:scale-100 group-hover:rotate-0 group-hover:opacity-100 drop-shadow-[0_0_6px_rgba(251,191,36,0.6)]" />
          </div>
          <span className="text-xs sm:text-[13px] font-sans font-medium tracking-tight text-zinc-700 dark:text-zinc-200 group-hover:text-amber-500 dark:group-hover:text-amber-300 transition-colors">
            {starCountText || "★"}
          </span>
        </a>

        {/* 3. Theme toggle */}
        <ThemeToggle className="inline-flex items-center justify-center h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 hover:border-[var(--theme-primary)]/40 hover:text-foreground text-muted-foreground transition-all shrink-0 cursor-pointer p-0" />
      </div>

      {/* 3b. Widget & Display Settings button (component pages only) */}
      {showSettings && (
        <button
          type="button"
          onClick={onOpenSettings}
          aria-label="Open display and widget settings"
          title="Display & Widget Settings"
          className="inline-flex items-center justify-center h-10 w-10 sm:h-9 sm:w-9 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 hover:border-[var(--theme-primary)]/40 hover:text-foreground text-muted-foreground transition-all shrink-0 cursor-pointer active:scale-95"
        >
          <Settings className="h-4 w-4 transition-transform duration-300 hover:rotate-45" />
        </button>
      )}

      {/* 4. Tablet & Mobile Hamburger (< lg): Static, immediate CSS rendering without layout shift */}
      <div className="flex lg:hidden items-center justify-center shrink-0">
        <button
          type="button"
          onClick={onToggleMenu}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          title={isMenuOpen ? "Close menu" : "Open menu"}
          className={cn(
            "inline-flex items-center justify-center h-10 w-10 rounded-full border transition-colors cursor-pointer shrink-0 relative overflow-hidden active:scale-95",
            isMenuOpen
              ? "bg-black/10 text-zinc-950 border-black/15 shadow-xs dark:bg-white/15 dark:text-white dark:border-white/20"
              : "bg-black/5 text-zinc-700 hover:text-zinc-950 border-black/10 hover:border-[var(--theme-primary)]/40 dark:bg-white/5 dark:text-zinc-300 dark:hover:text-white dark:border-white/10 dark:hover:border-[var(--theme-primary)]/40"
          )}
        >
          <HamburgerLines isMenuOpen={isMenuOpen} />
        </button>
      </div>

      {/* 5. Desktop Hamburger (≥ lg): Scroll-scrubbed dynamic island morph (NOT shown initially) */}
      <motion.div
        initial={false}
        style={{
          width: isMenuOpen ? 36 : desktopHamburgerWidth,
          opacity: isMenuOpen ? 1 : desktopHamburgerOpacity,
          scale: isMenuOpen ? 1 : desktopHamburgerScale,
          marginLeft: isMenuOpen ? 4 : desktopHamburgerMarginLeft,
          pointerEvents: isMenuOpen ? "auto" : desktopHamburgerPointerEvents,
        }}
        className="hidden lg:flex overflow-hidden items-center justify-center shrink-0 will-change-[width,opacity,transform]"
      >
        <button
          type="button"
          onClick={onToggleMenu}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          title={isMenuOpen ? "Close menu" : "Open menu"}
          className={cn(
            "inline-flex items-center justify-center h-8 w-8 sm:h-9 sm:w-9 rounded-full border transition-colors cursor-pointer shrink-0 relative overflow-hidden active:scale-95",
            isMenuOpen
              ? "bg-black/10 text-zinc-950 border-black/15 shadow-xs dark:bg-white/15 dark:text-white dark:border-white/20"
              : "bg-black/5 text-zinc-700 hover:text-zinc-950 border-black/10 hover:border-[var(--theme-primary)]/40 dark:bg-white/5 dark:text-zinc-300 dark:hover:text-white dark:border-white/10 dark:hover:border-[var(--theme-primary)]/40"
          )}
        >
          <HamburgerLines isMenuOpen={isMenuOpen} isDesktop />
        </button>
      </motion.div>
    </div>
  );
}
