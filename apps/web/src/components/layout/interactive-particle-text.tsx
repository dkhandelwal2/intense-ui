"use client";

import React, { useRef, useEffect, useCallback } from "react";
import { useTheme } from "next-themes";
import { useScroll, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  activeColor: string;
  revealOffset: number;
}

interface InteractiveParticleTextProps {
  text?: string;
  className?: string;
  height?: number;
}

/**
 * Interactive Particle Text Canvas
 * Replicates the signature ShitUI-style pixel particle wordmark:
 * - Geometric dot-matrix pixel grid rendering
 * - Radial cursor repulsion field on mousemove
 * - Shockwave blast explosion with spring-back recovery on click
 * - Smooth DPR 2x retina rendering
 */
export function InteractiveParticleText({
  text = "INTENSE UI",
  className,
  height = 200,
}: InteractiveParticleTextProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number | null>(null);
  const mouseRef = useRef({ x: -9999, y: -9999, radius: 120 });
  const dprRef = useRef(1);
  const wakeRef = useRef<(() => void) | null>(null);
  const lastWidthRef = useRef(0);
  const lastScrollRef = useRef(-1);
  const [containerHeight, setContainerHeight] = React.useState(height);
  const { resolvedTheme } = useTheme();
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const scrollYProgressRef = useRef(scrollYProgress);
  scrollYProgressRef.current = scrollYProgress;
  const reducedMotionRef = useRef(shouldReduceMotion);
  reducedMotionRef.current = shouldReduceMotion;

  const initParticles = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const width = container.clientWidth;
    if (width === 0) return;

    // Adaptively scale canvas height proportionally to container width so text sits with symmetric vertical space
    const effectiveHeight =
      width < 640
        ? Math.min(height, Math.max(84, Math.floor(width * 0.24)))
        : Math.min(height, Math.max(120, Math.floor(width * 0.18)));

    setContainerHeight(effectiveHeight);

    const dpr = Math.min(window.devicePixelRatio || 1, width < 640 ? 1.5 : 2);
    dprRef.current = dpr;
    canvas.width = width * dpr;
    canvas.height = effectiveHeight * dpr;

    const isDark =
      resolvedTheme === "dark" ||
      document.documentElement.classList.contains("dark");

    const restingColor = isDark ? "rgba(244, 244, 245, 0.95)" : "rgba(24, 24, 27, 0.95)";
    const accentColor = "#FF0084"; // Intense UI signature brand color

    // Offscreen sampling canvas
    const offscreen = document.createElement("canvas");
    offscreen.width = width;
    offscreen.height = effectiveHeight;
    const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
    if (!offCtx) return;

    // Dynamically scale font size with guaranteed bounds
    // In Canvas 2D, "900 ${size}px system-ui, sans-serif" is universally valid across all platforms
    // without triggering vendor-prefix parser drops (e.g., -apple-system in Chrome)
    const fontStack = (size: number) => `900 ${size}px system-ui, sans-serif`;

    const maxAllowedWidth = Math.floor(width * (width < 640 ? 0.94 : 0.98));
    const maxAllowedHeight = Math.floor(effectiveHeight * 0.88);

    // Initial conservative estimate: ~10 chars in bold font
    let fontSize = Math.min(
      Math.floor(maxAllowedWidth / 5.5),
      maxAllowedHeight
    );
    fontSize = Math.max(14, Math.min(fontSize, 240));

    offCtx.font = fontStack(fontSize);
    let measuredWidth = offCtx.measureText(text).width;

    // Scale directly to target width, clamped to vertical bounds
    if (measuredWidth > 0) {
      fontSize = Math.min(
        maxAllowedHeight,
        Math.floor(fontSize * (maxAllowedWidth / measuredWidth))
      );
      offCtx.font = fontStack(fontSize);
      measuredWidth = offCtx.measureText(text).width;
    }

    // Safety clamp: strictly guarantee the rendered text fits within maxAllowedWidth
    while (measuredWidth > maxAllowedWidth && fontSize > 12) {
      fontSize -= 1;
      offCtx.font = fontStack(fontSize);
      measuredWidth = offCtx.measureText(text).width;
    }

    offCtx.clearRect(0, 0, width, effectiveHeight);
    offCtx.font = fontStack(fontSize);
    const alignLeft = width >= 1024;
    offCtx.textAlign = alignLeft ? "left" : "center";
    offCtx.textBaseline = "middle";
    offCtx.fillStyle = "#ffffff";
    offCtx.fillText(text, alignLeft ? 2 : width / 2, effectiveHeight / 2);

    const imgData = offCtx.getImageData(0, 0, width, effectiveHeight);
    const data = imgData.data;

    // Adaptive sampling density: On mobile/responsive screens, use higher particle density (2px grid step)
    // and lower alpha cutoff (40) so scaled-down letterforms (like 'S', 'N', 'U') remain completely solid and never break apart
    const isSmallPhone = width < 440;
    const isMobile = width < 640;
    const step = isSmallPhone ? 2 : isMobile ? 2.5 : 4;
    const particleSize = isSmallPhone ? 1.8 : isMobile ? 2.2 : 3.4;
    const alphaThreshold = isMobile ? 40 : 60;

    const newParticles: Particle[] = [];

    for (let y = 0; y < effectiveHeight; y += step) {
      for (let x = 0; x < width; x += step) {
        const index = Math.floor(y) * width * 4 + Math.floor(x) * 4;
        const alpha = data[index + 3];

        if (alpha > alphaThreshold) {
          const normX = width > 0 ? x / width : 0;
          const jitter = ((Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1 + 1) % 1;
          const revealOffset = Math.min(0.6, normX * 0.42 + jitter * 0.18);

          newParticles.push({
            x,
            y: y + 28,
            originX: x,
            originY: y,
            vx: 0,
            vy: 0,
            size: particleSize,
            color: restingColor,
            activeColor: accentColor,
            revealOffset,
          });
        }
      }
    }

    particlesRef.current = newParticles;
    lastWidthRef.current = width;
    lastScrollRef.current = -1;
    wakeRef.current?.();
  }, [text, height, resolvedTheme]);

  useEffect(() => {
    initParticles();

    const container = containerRef.current;
    if (!container) return;

    let resizeTimer: ReturnType<typeof setTimeout>;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const nextWidth = entry.contentRect.width;
        if (nextWidth > 0 && Math.abs(nextWidth - lastWidthRef.current) > 1) {
          clearTimeout(resizeTimer);
          resizeTimer = setTimeout(() => {
            initParticles();
          }, 80);
        }
      }
    });

    observer.observe(container);

    const handleWindowResize = () => {
      initParticles();
    };

    window.addEventListener("resize", handleWindowResize);
    return () => {
      clearTimeout(resizeTimer);
      observer.disconnect();
      window.removeEventListener("resize", handleWindowResize);
    };
  }, [initParticles]);

  // Main 60+ FPS physics render loop (pauses when offscreen or particles settle)
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let isVisible = true;

    const render = () => {
      animationFrameRef.current = null;
      if (!isVisible) return;

      const dpr = dprRef.current;
      const width = canvas.width / dpr;
      const h = canvas.height / dpr;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, h);

      const particles = particlesRef.current;
      const mouse = mouseRef.current;
      const mouseRadius = mouse.radius;
      const mouseRadiusSq = mouseRadius * mouseRadius;
      const scrollProgress = reducedMotionRef.current
        ? 1
        : scrollYProgressRef.current.get();

      const scrollMoved = Math.abs(scrollProgress - lastScrollRef.current) > 0.001;
      lastScrollRef.current = scrollProgress;
      let needsNextFrame = scrollMoved;

      if (scrollProgress > 0.005) {
        const revealSpan = 0.4;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const raw = Math.min(1, Math.max(0, (scrollProgress - p.revealOffset) / revealSpan));
          const eased = raw * raw * (3 - 2 * raw);

          if (eased <= 0.01) {
            p.x = p.originX;
            p.y = p.originY + 28;
            p.vx = 0;
            p.vy = 0;
            continue;
          }

          // 1. Mouse Repulsion Physics (centered directly on cursor with zero offset)
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const distSq = dx * dx + dy * dy;

          let isExcited = false;

          if (distSq < mouseRadiusSq && distSq > 0) {
            const dist = Math.sqrt(distSq);
            const force = (mouseRadius - dist) / mouseRadius;
            const angle = Math.atan2(dy, dx);
            p.vx -= Math.cos(angle) * force * 6.5;
            p.vy -= Math.sin(angle) * force * 6.5;
            isExcited = true;
          }

          // 2. Scroll-linked target Y + Spring Hooke's Law Return
          const targetY = p.originY + (1 - eased) * 28;
          const springX = (p.originX - p.x) * 0.12;
          const springY = (targetY - p.y) * 0.12;

          p.vx = (p.vx + springX) * 0.78;
          p.vy = (p.vy + springY) * 0.78;

          p.x += p.vx;
          p.y += p.vy;

          // 3. Render pixel square with scroll-driven opacity & scale
          const displacement =
            Math.abs(p.x - p.originX) + Math.abs(p.y - targetY);
          if (
            isExcited ||
            displacement > 0.15 ||
            Math.abs(p.vx) > 0.05 ||
            Math.abs(p.vy) > 0.05
          ) {
            needsNextFrame = true;
          }

          const renderSize = p.size * (0.45 + 0.55 * eased);
          ctx.globalAlpha = eased;
          ctx.fillStyle = isExcited
            ? "#FF0084"
            : displacement > 3
            ? "rgba(255, 0, 132, 0.85)"
            : p.color;
          ctx.fillRect(p.x, p.y, renderSize, renderSize);
        }
      }

      ctx.restore();
      if (needsNextFrame && isVisible) {
        animationFrameRef.current = requestAnimationFrame(render);
      }
    };

    const wake = () => {
      if (isVisible && animationFrameRef.current === null) {
        animationFrameRef.current = requestAnimationFrame(render);
      }
    };
    wakeRef.current = wake;

    const unsubscribeScroll = scrollYProgressRef.current.on("change", wake);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isVisible = entry.isIntersecting;
        if (isVisible) {
          lastScrollRef.current = -1;
          wake();
        }
      },
      { rootMargin: "120px" }
    );
    intersectionObserver.observe(container);

    render();

    return () => {
      wakeRef.current = null;
      unsubscribeScroll();
      intersectionObserver.disconnect();
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
    };
  }, []);

  // Update pointer coordinates with exact logical coordinate mapping
  // Accounts for CSS scaling (footerScale), animated width, and high-DPR displays
  const updatePointerCoords = useCallback((clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dpr = dprRef.current;
    const logicalWidth = canvas.width / dpr;
    const logicalHeight = canvas.height / dpr;

    const scaleX = logicalWidth / rect.width;
    const scaleY = logicalHeight / rect.height;

    mouseRef.current.x = (clientX - rect.left) * scaleX;
    mouseRef.current.y = (clientY - rect.top) * scaleY;
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    updatePointerCoords(e.clientX, e.clientY);
    wakeRef.current?.();
  };

  const handlePointerLeave = () => {
    mouseRef.current.x = -9999;
    mouseRef.current.y = -9999;
  };

  // Click shockwave particle explosion
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dpr = dprRef.current;
    const scaleX = (canvas.width / dpr) / rect.width;
    const scaleY = (canvas.height / dpr) / rect.height;

    const clickX = (e.clientX - rect.left) * scaleX;
    const clickY = (e.clientY - rect.top) * scaleY;

    const particles = particlesRef.current;
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const dx = p.x - clickX;
      const dy = p.y - clickY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      const angle = Math.atan2(dy, dx);
      // Falloff shockwave: closer particles get blasted harder
      const shockForce = Math.max(0, 18 - dist * 0.04) + Math.random() * 8;

      p.vx += Math.cos(angle) * shockForce + (Math.random() - 0.5) * 6;
      p.vy += Math.sin(angle) * shockForce - Math.random() * 8; // upward bias
    }
    wakeRef.current?.();
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      className={cn(
        "relative w-full max-w-full overflow-hidden select-none cursor-pointer flex justify-center items-center pointer-events-auto",
        className
      )}
      style={{ height: containerHeight }}
    >
      <canvas
        ref={canvasRef}
        className="block w-full min-w-0 max-w-full h-full pointer-events-none"
        style={{
          height: containerHeight,
        }}
      />
      {/* Subtle bottom gradual fade overlay (matches ShitUI style) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 sm:h-12 bg-gradient-to-t from-background via-background/40 to-transparent" />
    </div>
  );
}
