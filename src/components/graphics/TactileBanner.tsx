"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/components/ThemeProvider";

export function TactileBanner() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  const seedRef = useRef(1.37);
  const [readout, setReadout] = useState<{ active: boolean; nx: number; ny: number; force: number }>({
    active: false,
    nx: 0,
    ny: 0,
    force: 0,
  });

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let rafId = 0;

    const target = { x: -999, y: -999, pressure: 0 };
    const current = { x: -999, y: -999, pressure: 0 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
        target.pressure = 0;
        setReadout((r) => (r.active ? { active: false, nx: 0, ny: 0, force: 0 } : r));
        return;
      }
      target.x = x;
      target.y = y;
      target.pressure = 1;
      const nx = Math.max(0, Math.min(1, x / rect.width));
      const ny = Math.max(0, Math.min(1, y / rect.height));
      const force = 1.4 + Math.sin(nx * Math.PI) * Math.sin(ny * Math.PI) * 2.8;
      setReadout({ active: true, nx, ny, force });
    };

    const onLeave = () => {
      target.pressure = 0;
      setReadout({ active: false, nx: 0, ny: 0, force: 0 });
    };

    const onClick = () => {
      seedRef.current = (seedRef.current * 1.618 + 0.73) % 10;
    };

    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerdown", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("click", onClick);

    const start = performance.now();

    const draw = (now: number) => {
      if (width < 8 || height < 8) {
        if (!reducedMotion) rafId = window.requestAnimationFrame(draw);
        return;
      }

      const t = (now - start) * 0.001;
      const isDark = themeRef.current === "dark";
      const seed = seedRef.current;

      if (target.x > -500) {
        if (current.x < -500) {
          current.x = target.x;
          current.y = target.y;
        } else {
          current.x += (target.x - current.x) * 0.15;
          current.y += (target.y - current.y) * 0.15;
        }
      }
      current.pressure += (target.pressure - current.pressure) * 0.12;

      ctx.clearRect(0, 0, width, height);

      // Layered topographic tactile contour lines
      const lines = 9;
      const accentRGB = isDark ? "108, 196, 220" : "43, 100, 80";
      const warmRGB = isDark ? "232, 149, 90" : "169, 79, 36";
      const inkRGB = isDark ? "232, 236, 241" : "24, 24, 22";

      for (let i = 0; i < lines; i++) {
        const ratio = i / (lines - 1);
        const baseY = 20 + ratio * (height - 34);
        const isHeroContour = i === 3 || i === 6;

        ctx.beginPath();
        const steps = 64;
        for (let s = 0; s <= steps; s++) {
          const x = (s / steps) * width;
          const phase = x * 0.0085 + i * 0.55 + seed;
          const drift = reducedMotion ? 0 : t * (0.28 + i * 0.03);
          let y =
            baseY +
            Math.sin(phase + drift) * (9 + i * 1.1) +
            Math.cos(phase * 1.9 - drift * 0.6) * 5;

          if (current.pressure > 0.01) {
            const dx = x - current.x;
            const dy = y - current.y;
            const dist = Math.hypot(dx, dy);
            const R = 110;
            if (dist < R) {
              const g = Math.pow(1 - dist / R, 2) * current.pressure;
              y += (dy >= 0 ? 1 : -1) * g * 18;
            }
          }

          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle = isHeroContour
          ? `rgba(${warmRGB}, ${isDark ? 0.36 : 0.3})`
          : `rgba(${accentRGB}, ${isDark ? 0.14 + ratio * 0.12 : 0.11 + ratio * 0.1})`;
        ctx.lineWidth = isHeroContour ? 1.35 : 1;
        ctx.stroke();
      }

      // Sparse tactile sensor taxel grid
      const spacing = 26;
      for (let y = 18; y < height - 12; y += spacing) {
        for (let x = 22; x < width - 16; x += spacing) {
          let heat = 0;
          if (current.pressure > 0.01) {
            const d = Math.hypot(x - current.x, y - current.y);
            if (d < 92) heat = Math.pow(1 - d / 92, 2) * current.pressure;
          }
          const r = 1 + heat * 1.7;
          ctx.fillStyle =
            heat > 0.15
              ? `rgba(${warmRGB}, ${(0.25 + heat * 0.65).toFixed(2)})`
              : `rgba(${inkRGB}, ${isDark ? 0.14 : 0.13})`;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Concentric contact pressure rings under cursor
      if (current.pressure > 0.03) {
        for (let ring = 1; ring <= 2; ring++) {
          const rad = Math.max(4, ring * 24 * current.pressure);
          ctx.strokeStyle = `rgba(${warmRGB}, ${(0.34 / ring) * current.pressure})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(current.x, current.y, rad, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw(performance.now());
    if (!reducedMotion) rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <div className="hero-banner" title="Hover to press tactile field · Click to regenerate contours">
      <canvas ref={canvasRef} className="hero-banner__canvas" aria-hidden />
      <div className="hero-banner__meta">
        <span className="live-dot" aria-hidden />
        <span>
          {readout.active
            ? `taxel (${readout.nx.toFixed(2)}, ${readout.ny.toFixed(2)}) · ${readout.force.toFixed(1)} N`
            : "Tactile Field · Physical AI Lab"}
        </span>
      </div>
      <span className="hero-banner__hint">
        {readout.active ? "contact active · click to shift contour" : "hover to press · click to regenerate"}
      </span>
    </div>
  );
}
