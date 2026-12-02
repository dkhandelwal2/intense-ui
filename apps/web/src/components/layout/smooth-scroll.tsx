"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const WHEEL_MULTIPLIER = 0.72;
const DAMPING_SPEED = 8.5;
const STOP_THRESHOLD_PX = 0.35;

/**
 * Checks whether an element (or any ancestor before <html>) has its own
 * vertical scroll container that can consume the wheel delta.
 */
function hasScrollableAncestor(
  target: EventTarget | null,
  deltaY: number
): boolean {
  let el = target instanceof HTMLElement ? target : null;
  while (el && el !== document.documentElement && el !== document.body) {
    if (el.hasAttribute("data-smooth-scroll-ignore")) return true;

    const style = window.getComputedStyle(el);
    const overflowY = style.overflowY;
    const isScrollable = overflowY === "auto" || overflowY === "scroll";

    if (isScrollable && el.scrollHeight > el.clientHeight + 1) {
      const canScrollDown =
        deltaY > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1;
      const canScrollUp = deltaY < 0 && el.scrollTop > 1;
      if (canScrollDown || canScrollUp) return true;
    }

    el = el.parentElement;
  }
  return false;
}

/**
 * Provides Framer/Lenis-style weighted smooth wheel inertia on desktop
 * without hijacking native iOS/mobile touch momentum or inner scroll containers.
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (prefersReduced || !isFinePointer) return;

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId: number | null = null;
    let lastTime = 0;
    let isTicking = false;

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const clampTarget = (val: number) =>
      Math.max(0, Math.min(getMaxScroll(), val));

    const tick = (now: number) => {
      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
      lastTime = now;

      const diff = targetY - currentY;
      if (Math.abs(diff) <= STOP_THRESHOLD_PX) {
        currentY = targetY;
        window.scrollTo({ top: currentY, behavior: "instant" as ScrollBehavior });
        rafId = null;
        isTicking = false;
        lastTime = 0;
        return;
      }

      const factor = 1 - Math.exp(-DAMPING_SPEED * dt);
      currentY += diff * factor;
      window.scrollTo({ top: currentY, behavior: "instant" as ScrollBehavior });

      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (isTicking) return;
      isTicking = true;
      lastTime = 0;
      rafId = requestAnimationFrame(tick);
    };

    const handleWheel = (e: WheelEvent) => {
      // Allow browser zoom (Ctrl/Cmd + wheel) and horizontal-dominant gestures
      if (e.ctrlKey || e.metaKey) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      let deltaY = e.deltaY;
      if (e.deltaMode === 1) deltaY *= 16;
      else if (e.deltaMode === 2) deltaY *= window.innerHeight;

      if (deltaY === 0) return;
      if (hasScrollableAncestor(e.target, deltaY)) return;

      e.preventDefault();

      if (!isTicking) {
        currentY = window.scrollY;
        targetY = currentY;
      }

      targetY = clampTarget(targetY + deltaY * WHEEL_MULTIPLIER);
      startLoop();
    };

    const handleNativeScroll = () => {
      if (!isTicking) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    const handleResize = () => {
      targetY = clampTarget(targetY);
      currentY = clampTarget(currentY);
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("scroll", handleNativeScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("scroll", handleNativeScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [pathname]);

  return null;
}
