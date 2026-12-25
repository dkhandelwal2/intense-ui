"use client";

import React, { useEffect, useRef } from "react";
import type { HeroMagneticGridProps } from "./types";

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

function accumulateRippleForce(
  ox: number,
  oy: number,
  ripples: readonly Ripple[]
): { dx: number; dy: number; glow: number } {
  let dx = 0;
  let dy = 0;
  let glow = 0;
  for (let r = 0; r < ripples.length; r += 1) {
    const ripple = ripples[r];
    const rx = ox - ripple.x;
    const ry = oy - ripple.y;
    const dist = Math.hypot(rx, ry);
    const wave = Math.abs(dist - ripple.radius);
    if (wave < 42 && dist > 0.01) {
      const strength = (1 - wave / 42) * ripple.alpha;
      dx += (rx / dist) * strength * 12;
      dy += (ry / dist) * strength * 12;
      glow = Math.max(glow, strength);
    }
  }
  return { dx, dy, glow };
}

/**
 * High-FPS interactive magnetic dot field canvas.
 * - Dots gently pull toward the cursor and glow with the active accent color.
 * - Clicking anywhere sends a radial shockwave ripple across the first fold.
 */
export function HeroMagneticGrid({ accentColor }: HeroMagneticGridProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const accentRef = useRef(accentColor);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });
  const ripplesRef = useRef<Ripple[]>([]);

  useEffect(() => {
    accentRef.current = accentColor;
  }, [accentColor]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const spacing = 36;
    let cols = 0;
    let rows = 0;

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / spacing) + 1;
      rows = Math.ceil(height / spacing) + 1;
    };

    const handleMove = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      if (!inside) {
        pointerRef.current.active = false;
        return;
      }
      pointerRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        active: true,
      };
    };

    const handleLeave = () => {
      pointerRef.current.active = false;
    };

    const handleDown = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      if (!inside) return;
      ripplesRef.current.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 0,
        alpha: 0.75,
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains("dark");
      const baseColor = isDark
        ? "rgba(255, 255, 255, 0.14)"
        : "rgba(24, 24, 27, 0.13)";
      const pointer = pointerRef.current;
      const ripples = ripplesRef.current;
      const accent = accentRef.current;

      // Update ripples
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const ripple = ripples[i];
        ripple.radius += 7;
        ripple.alpha *= 0.965;
        if (ripple.alpha < 0.03) {
          ripples.splice(i, 1);
        }
      }

      const total = cols * rows;
      for (let idx = 0; idx < total; idx += 1) {
        const col = idx % cols;
        const row = (idx - col) / cols;
        const ox = col * spacing;
        const oy = row * spacing;
        let dx = 0;
        let dy = 0;
        let glow = 0;

        if (pointer.active) {
          const px = pointer.x - ox;
          const py = pointer.y - oy;
          const dist = Math.hypot(px, py);
          const influence = 180;
          if (dist < influence && dist > 0.01) {
            const strength = 1 - dist / influence;
            const eased = strength * strength;
            dx += (px / dist) * eased * 14;
            dy += (py / dist) * eased * 14;
            glow = Math.max(glow, eased);
          }
        }

        const rippleForce = accumulateRippleForce(ox, oy, ripples);
        dx += rippleForce.dx;
        dy += rippleForce.dy;
        glow = Math.max(glow, rippleForce.glow);

        const size = 1.4 + glow * 2.8;
        ctx.beginPath();
        ctx.arc(ox + dx, oy + dy, size, 0, Math.PI * 2);
        if (glow > 0.08) {
          ctx.fillStyle = accent;
          ctx.globalAlpha = Math.min(1, 0.25 + glow * 0.75);
        } else {
          ctx.fillStyle = baseColor;
          ctx.globalAlpha = 1;
        }
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      if (isFinePointer) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const handleResize = () => {
      resize();
      if (!isFinePointer) {
        draw();
      }
    };

    resize();
    draw();

    const observer = new ResizeObserver(handleResize);
    observer.observe(parent);
    if (isFinePointer) {
      window.addEventListener("pointermove", handleMove, { passive: true });
      document.addEventListener("pointerleave", handleLeave);
      window.addEventListener("pointerdown", handleDown, { passive: true });
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      if (isFinePointer) {
        window.removeEventListener("pointermove", handleMove);
        document.removeEventListener("pointerleave", handleLeave);
        window.removeEventListener("pointerdown", handleDown);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full [mask-image:radial-gradient(ellipse_85%_80%_at_50%_45%,#000_55%,transparent_100%)]"
    />
  );
}
