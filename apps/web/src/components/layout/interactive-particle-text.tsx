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
  mass: number;
  friction: number;
  springStrength: number;
  splashAbility: number;
  randomOffset: number;
  revealOffset: number;
}

interface RippleWave {
  x: number;
  y: number;
  startTime: number;
  duration: number;
  maxRadius: number;
}

interface InteractiveParticleTextProps {
  text?: string;
  className?: string;
  height?: number;
}

function lerpChannel(a: number, b: number, t: number): number {
  return Math.round(a + (b - a) * t);
}

function lerpRgb(
  c1: readonly [number, number, number],
  c2: readonly [number, number, number],
  t: number
): string {
  const clamped = Math.max(0, Math.min(1, t));
  return `rgb(${lerpChannel(c1[0], c2[0], clamped)}, ${lerpChannel(
    c1[1],
    c2[1],
    clamped
  )}, ${lerpChannel(c1[2], c2[2], clamped)})`;
}

/**
 * Interactive Particle Text Canvas
 * - Geometric pixel-grid wordmark with crisp device-pixel squares
 * - Per-particle randomized spring return (bouncy elastic overshoot)
 * - Repulsive cursor field with wake drag, alternating swirl & fast-swipe splash
 * - Expanding Gaussian-windowed click ripple shockwaves
 * - Energy-interpolated brand colors & subtle idle diagonal sparkle
 */
export function InteractiveParticleText({
  text = "INTENSE UI",
  className,
  height = 200,
}: InteractiveParticleTextProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const ripplesRef = useRef<RippleWave[]>([]);
  const animationFrameRef = useRef<number | null>(null);
  const mouseRef = useRef({
    x: -9999,
    y: -9999,
    prevX: -9999,
    prevY: -9999,
    vx: 0,
    vy: 0,
    radius: 130,
  });
  const dprRef = useRef(1);
  const bleedYRef = useRef(0);
  const wakeRef = useRef<(() => void) | null>(null);
  const lastWidthRef = useRef(0);
  const lastScrollRef = useRef(-1);
  const isDarkRef = useRef(true);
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

    const effectiveHeight =
      width < 640
        ? Math.min(height, Math.max(84, Math.floor(width * 0.24)))
        : Math.min(height, Math.max(140, Math.floor(width * 0.17)));

    setContainerHeight(effectiveHeight);

    const dpr = Math.min(window.devicePixelRatio || 1, width < 640 ? 1.5 : 2);
    const bleedY = width < 640 ? 56 : 110;
    dprRef.current = dpr;
    bleedYRef.current = bleedY;
    canvas.width = width * dpr;
    canvas.height = (effectiveHeight + bleedY * 2) * dpr;

    isDarkRef.current =
      resolvedTheme === "dark" ||
      document.documentElement.classList.contains("dark");

    const offscreen = document.createElement("canvas");
    offscreen.width = width;
    offscreen.height = effectiveHeight;
    const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
    if (!offCtx) return;

    const fontStack = (size: number) => `900 ${size}px system-ui, sans-serif`;
    const maxAllowedWidth = Math.floor(width * (width < 640 ? 0.94 : 0.98));
    const maxAllowedHeight = Math.floor(effectiveHeight * 0.88);

    let fontSize = Math.min(
      Math.floor(maxAllowedWidth / 5.5),
      maxAllowedHeight
    );
    fontSize = Math.max(14, Math.min(fontSize, 240));

    offCtx.font = fontStack(fontSize);
    let measuredWidth = offCtx.measureText(text).width;

    if (measuredWidth > 0) {
      fontSize = Math.min(
        maxAllowedHeight,
        Math.floor(fontSize * (maxAllowedWidth / measuredWidth))
      );
      offCtx.font = fontStack(fontSize);
      measuredWidth = offCtx.measureText(text).width;
    }

    while (measuredWidth > maxAllowedWidth && fontSize > 12) {
      fontSize -= 1;
      offCtx.font = fontStack(fontSize);
      measuredWidth = offCtx.measureText(text).width;
    }

    offCtx.clearRect(0, 0, width, effectiveHeight);
    offCtx.font = fontStack(fontSize);
    offCtx.textAlign = "center";
    offCtx.textBaseline = "middle";
    offCtx.fillStyle = "#ffffff";
    offCtx.fillText(text, width / 2, effectiveHeight / 2);

    const imgData = offCtx.getImageData(0, 0, width, effectiveHeight);
    const data = imgData.data;

    const isSmallPhone = width < 440;
    const isMobile = width < 640;
    const step = isSmallPhone ? 2 : isMobile ? 2.5 : 3.2;
    const particleSize = isSmallPhone ? 1.8 : isMobile ? 2.2 : 3;
    const alphaThreshold = isMobile ? 45 : 95;

    const newParticles: Particle[] = [];
    const cols = Math.ceil(width / step);
    const rows = Math.ceil(effectiveHeight / step);
    const totalSamples = rows * cols;

    for (let sampleIdx = 0; sampleIdx < totalSamples; sampleIdx++) {
      const y = Math.floor(sampleIdx / cols) * step;
      const x = (sampleIdx % cols) * step;
      const index = Math.floor(y) * width * 4 + Math.floor(x) * 4;
      const alpha = data[index + 3];

      if (alpha > alphaThreshold) {
        const normX = width > 0 ? x / width : 0;
        const jitter =
          ((Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1 + 1) % 1;
        const revealOffset = Math.min(0.6, normX * 0.42 + jitter * 0.18);

        newParticles.push({
          x,
          y: y + bleedY + 28,
          originX: x,
          originY: y + bleedY,
          vx: 0,
          vy: 0,
          size: particleSize,
          mass: 0.82 + Math.random() * 0.42,
          friction: 0.915 + Math.random() * 0.03,
          springStrength: 0.045 + Math.random() * 0.02,
          splashAbility: Math.random() < 0.16 ? 1.6 : 1,
          randomOffset: Math.random() * Math.PI * 2,
          revealOffset,
        });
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

  // Main 60+ FPS spring & ripple render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let isVisible = true;

    const render = () => {
      animationFrameRef.current = null;
      if (!isVisible) return;

      const dpr = dprRef.current;
      const width = canvas.width / dpr;
      const h = canvas.height / dpr;
      const now = performance.now();
      const timeSec = now * 0.001;

      ctx.save();
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const particles = particlesRef.current;
      const mouse = mouseRef.current;
      const mouseRadius = mouse.radius;
      const mouseRadiusSq = mouseRadius * mouseRadius;
      const mouseSpeed = Math.hypot(mouse.vx, mouse.vy);
      // Decay mouse velocity each frame so cursor wake settles smoothly
      mouse.vx *= 0.65;
      mouse.vy *= 0.65;

      // Filter active click ripples
      const ripples = ripplesRef.current.filter(
        (r) => now - r.startTime < r.duration
      );
      ripplesRef.current = ripples;

      const scrollProgress = reducedMotionRef.current
        ? 1
        : scrollYProgressRef.current.get();

      const scrollMoved =
        Math.abs(scrollProgress - lastScrollRef.current) > 0.001;
      lastScrollRef.current = scrollProgress;

      const isDark = isDarkRef.current;
      const primaryRgb: readonly [number, number, number] = isDark
        ? [244, 244, 245]
        : [24, 24, 27];
      const secondaryRgb: readonly [number, number, number] = [255, 0, 132];
      const highlightRgb: readonly [number, number, number] = [255, 133, 196];

      let needsNextFrame =
        scrollMoved || ripples.length > 0 || mouseSpeed > 0.25;

      const applyRippleForces = (p: Particle) => {
        for (let rIdx = 0; rIdx < ripples.length; rIdx++) {
          const r = ripples[rIdx];
          const progress = (now - r.startTime) / r.duration;
          const ringR = progress * r.maxRadius;
          const band = 32 + (1 - progress) * 20;
          const rdx = p.x - r.x;
          const rdy = p.y - r.y;
          const rDist = Math.hypot(rdx, rdy);
          const diff = Math.abs(rDist - ringR);

          if (diff < band && rDist > 0.01) {
            const wave =
              Math.exp(-Math.pow(diff / (0.5 * band), 2)) *
              Math.sin(progress * Math.PI) *
              (11 / p.mass);
            p.vx += (rdx / rDist) * wave;
            p.vy += (rdy / rDist) * wave;
          }
        }
      };

      if (scrollProgress > 0.005) {
        const revealSpan = 0.4;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const raw = Math.min(
            1,
            Math.max(0, (scrollProgress - p.revealOffset) / revealSpan)
          );
          const eased = raw * raw * (3 - 2 * raw);

          if (eased <= 0.01) {
            p.x = p.originX;
            p.y = p.originY + 28;
            p.vx = 0;
            p.vy = 0;
            continue;
          }

          // 1. Repulsive Cursor Field + Wake Drag + Swirl + Fast-Swipe Splash
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < mouseRadiusSq && distSq > 0.0001) {
            const d = Math.sqrt(distSq);
            const falloff = Math.pow(1 - d / mouseRadius, 1.45);
            const nx = dx / d;
            const ny = dy / d;

            const pushForce = (13 / p.mass) * falloff;
            p.vx += nx * pushForce;
            p.vy += ny * pushForce;

            if (mouseSpeed > 0.3) {
              p.vx += (0.36 / p.mass) * falloff * mouse.vx;
              p.vy += (0.36 / p.mass) * falloff * mouse.vy;
            }

            const swirlDir = i % 2 === 0 ? 1 : -1;
            const swirlForce = (0.15 * mouseSpeed + 1.2) * falloff * 0.45 * swirlDir;
            p.vx += -ny * swirlForce;
            p.vy += nx * swirlForce;

            if (mouseSpeed > 5.5 && p.splashAbility > 1) {
              p.vy -= (0.35 * mouseSpeed + 2.5) * falloff;
              p.vx += 4 * Math.sin(p.randomOffset) * falloff;
            }
          }

          // 2. Expanding Gaussian Click Ripple Waves
          if (ripples.length > 0) applyRippleForces(p);

          // 3. Per-Particle Bouncy Spring Return
          const targetY = p.originY + (1 - eased) * 28;
          p.vx += (p.originX - p.x) * p.springStrength;
          p.vy += (targetY - p.y) * p.springStrength;

          p.vx *= p.friction;
          p.vy *= p.friction;

          p.x += p.vx;
          p.y += p.vy;

          const distFromHome = Math.hypot(p.x - p.originX, p.y - targetY);
          const speed = Math.hypot(p.vx, p.vy);

          if (distFromHome > 0.12 || speed > 0.04) {
            needsNextFrame = true;
          }

          // 4. Energy-based RGB blending + subtle idle sparkle
          const energy = Math.min(
            1,
            Math.max(0, (distFromHome / 22) * 0.72 + (speed / 3.2) * 0.55)
          );

          let fillColor: string;
          if (energy > 0.75 && distFromHome > 25) {
            const highlightT = Math.min(1, (distFromHome - 25) / 25);
            fillColor = lerpRgb(secondaryRgb, highlightRgb, highlightT);
          } else if (energy > 0.02) {
            fillColor = lerpRgb(primaryRgb, secondaryRgb, energy);
          } else if (!reducedMotionRef.current) {
            const sparkle = Math.sin(
              0.03 * p.originX + 0.03 * p.originY + 1.5 * timeSec + p.randomOffset
            );
            if (sparkle > 0.92) {
              fillColor = lerpRgb(
                primaryRgb,
                highlightRgb,
                (sparkle - 0.92) * 2.2
              );
            } else {
              fillColor = lerpRgb(primaryRgb, secondaryRgb, 0);
            }
          } else {
            fillColor = lerpRgb(primaryRgb, secondaryRgb, 0);
          }

          // Crisp device-pixel square with subtle 0.4px grid gap
          const scaledPixel = p.size * (0.45 + 0.55 * eased) * dpr;
          const rectSize = Math.max(1, scaledPixel - 0.4);
          ctx.globalAlpha = eased;
          ctx.fillStyle = fillColor;
          ctx.fillRect(
            Math.round(p.x * dpr - 0.5 * scaledPixel),
            Math.round(p.y * dpr - 0.5 * scaledPixel),
            rectSize,
            rectSize
          );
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

  const updatePointerCoords = useCallback((clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dpr = dprRef.current;
    const scaleX = canvas.width / dpr / rect.width;
    const scaleY = canvas.height / dpr / rect.height;

    const nextX = (clientX - rect.left) * scaleX;
    const nextY = (clientY - rect.top) * scaleY;

    const m = mouseRef.current;
    if (m.x > -9000) {
      m.vx = nextX - m.x;
      m.vy = nextY - m.y;
    } else {
      m.vx = 0;
      m.vy = 0;
    }
    m.prevX = m.x;
    m.prevY = m.y;
    m.x = nextX;
    m.y = nextY;
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    updatePointerCoords(e.clientX, e.clientY);
    wakeRef.current?.();
  };

  const handlePointerLeave = () => {
    mouseRef.current.x = -9999;
    mouseRef.current.y = -9999;
    mouseRef.current.vx = 0;
    mouseRef.current.vy = 0;
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dpr = dprRef.current;
    const scaleX = canvas.width / dpr / rect.width;
    const scaleY = canvas.height / dpr / rect.height;

    const clickX = (e.clientX - rect.left) * scaleX;
    const clickY = (e.clientY - rect.top) * scaleY;

    ripplesRef.current = [
      ...ripplesRef.current.slice(-5),
      {
        x: clickX,
        y: clickY,
        startTime: performance.now(),
        duration: 900,
        maxRadius: 420,
      },
    ];
    wakeRef.current?.();
  };

  const bleedY = bleedYRef.current;

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      className={cn(
        "relative w-full max-w-full overflow-visible select-none cursor-pointer flex justify-center items-center pointer-events-auto",
        className
      )}
      style={{ height: containerHeight }}
    >
      <canvas
        ref={canvasRef}
        className="block w-full min-w-0 max-w-full pointer-events-none absolute inset-x-0"
        style={{
          top: -bleedY,
          height: containerHeight + bleedY * 2,
          imageRendering: "pixelated",
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 sm:h-12" />
    </div>
  );
}
