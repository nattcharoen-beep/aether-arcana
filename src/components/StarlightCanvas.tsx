"use client";

import { useEffect, useRef } from "react";

interface StarParticle {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  alpha: number;
  twinklePhase: number;
  twinkleSpeed: number;
  isParchment: boolean;
}

const STAR_COUNT = 48;

export function StarlightCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let rafId: number | null = null;

    const stars: StarParticle[] = Array.from({ length: STAR_COUNT }, (_, idx) => ({
      x: Math.random(),
      y: Math.random(),
      radius: 0.7 + Math.random() * 1.4,
      vx: (Math.random() - 0.5) * 0.00018,
      vy: -0.00008 - Math.random() * 0.00016,
      alpha: 0.2 + Math.random() * 0.45,
      twinklePhase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.008 + Math.random() * 0.015,
      isParchment: idx % 3 !== 0,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      for (const star of stars) {
        if (animate) {
          star.x += star.vx;
          star.y += star.vy;
          star.twinklePhase += star.twinkleSpeed;

          if (star.x < -0.02) star.x = 1.02;
          if (star.x > 1.02) star.x = -0.02;
          if (star.y < -0.02) star.y = 1.02;
          if (star.y > 1.02) star.y = -0.02;
        }

        const twinkle = animate
          ? 0.65 + 0.35 * Math.sin(star.twinklePhase)
          : 0.85;
        const opacity = Math.min(0.8, star.alpha * twinkle);
        const px = star.x * width;
        const py = star.y * height;

        ctx.beginPath();
        ctx.arc(px, py, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = star.isParchment
          ? `rgba(247, 220, 184, ${opacity.toFixed(3)})`
          : `rgba(196, 202, 210, ${opacity.toFixed(3)})`;
        ctx.fill();
      }
    };

    const stopAnimation = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const startLoop = () => {
      stopAnimation();
      if (motionQuery.matches) {
        drawFrame(false);
        return;
      }

      const tick = () => {
        drawFrame(true);
        rafId = window.requestAnimationFrame(tick);
      };
      rafId = window.requestAnimationFrame(tick);
    };

    const handleMotionChange = () => {
      startLoop();
    };

    const handleResize = () => {
      resize();
      if (motionQuery.matches) {
        drawFrame(false);
      }
    };

    resize();
    startLoop();

    window.addEventListener("resize", handleResize);
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      stopAnimation();
      window.removeEventListener("resize", handleResize);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full"
    />
  );
}
