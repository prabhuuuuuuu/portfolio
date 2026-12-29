"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/components/ThemeProvider";

export type ContactPoint = {
  active: boolean;
  nx: number;
  ny: number;
};

type Props = {
  onContactChange?: (point: ContactPoint) => void;
};

/**
 * Feather-light 2D tactile membrane canvas.
 * Renders a fine architectural dot array and delicate contour ripples that
 * gently indent when hovered or touched — a calm visual nod to Pranav's
 * tactile sensing research.
 */
export function TactileContourCanvas({ onContactChange }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  const callbackRef = useRef(onContactChange);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    callbackRef.current = onContactChange;
  }, [onContactChange]);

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
    let active = false;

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

    const handleMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
        if (active) {
          active = false;
          target.pressure = 0;
          callbackRef.current?.({ active: false, nx: 0, ny: 0 });
        }
        return;
      }
      target.x = x;
      target.y = y;
      target.pressure = 1;
      active = true;
      callbackRef.current?.({
        active: true,
        nx: Math.max(0, Math.min(1, x / rect.width)),
        ny: Math.max(0, Math.min(1, y / rect.height)),
      });
    };

    const handleLeave = () => {
      active = false;
      target.pressure = 0;
      callbackRef.current?.({ active: false, nx: 0, ny: 0 });
    };

    canvas.addEventListener("pointermove", handleMove);
    canvas.addEventListener("pointerdown", handleMove);
    canvas.addEventListener("pointerleave", handleLeave);

    const startTime = performance.now();

    const draw = (now: number) => {
      if (width < 8 || height < 8) {
        if (!reducedMotion) {
          rafId = window.requestAnimationFrame(draw);
        }
        return;
      }

      const t = (now - startTime) * 0.001;
      const isDark = themeRef.current === "dark";

      // Smooth spring-like interpolation
      if (target.x > -500) {
        if (current.x < -500) {
          current.x = target.x;
          current.y = target.y;
        } else {
          current.x += (target.x - current.x) * 0.14;
          current.y += (target.y - current.y) * 0.14;
        }
      }
      current.pressure += (target.pressure - current.pressure) * 0.1;

      ctx.clearRect(0, 0, width, height);

      // Soft ambient contour halos around upper center (behind portrait head)
      const cx = width * 0.5;
      const cy = height * 0.44;
      const haloStroke = isDark ? "rgba(115, 194, 166, 0.085)" : "rgba(44, 94, 79, 0.075)";
      ctx.strokeStyle = haloStroke;
      ctx.lineWidth = 1;
      for (let i = 0; i < 3; i++) {
        const baseR = Math.min(width, height) * (0.24 + i * 0.11);
        const breathe = reducedMotion ? 0 : Math.sin(t * 0.7 + i * 1.1) * 3.5;
        const rx = Math.max(1, baseR + breathe);
        const ry = Math.max(1, rx * 0.94);
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Interactive tactile pressure rings at cursor
      if (current.pressure > 0.02) {
        const ringAccent = isDark ? "115, 194, 166" : "44, 94, 79";
        for (let r = 1; r <= 3; r++) {
          const radius = r * 26 * current.pressure + (reducedMotion ? 0 : Math.sin(t * 2.5 - r) * 2.5);
          ctx.strokeStyle = `rgba(${ringAccent}, ${(0.24 / r) * current.pressure})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(current.x, current.y, Math.max(4, radius), 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Architectural tactile dot lattice
      const spacing = 22;
      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);
      const offsetX = (width - (cols - 1) * spacing) * 0.5;
      const offsetY = (height - (rows - 1) * spacing) * 0.5;
      const radiusInfluence = 105;

      const baseInk = isDark ? [241, 239, 234] : [23, 22, 20];
      const accentInk = isDark ? [115, 194, 166] : [44, 94, 79];

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const bx = offsetX + col * spacing;
          const by = offsetY + row * spacing;

          // Gentle edge fade so dots dissolve cleanly into the frame margins
          const edgeX = Math.min(bx, width - bx) / (width * 0.18);
          const edgeY = Math.min(by, height - by) / (height * 0.18);
          const edgeAlpha = Math.max(0, Math.min(1, Math.min(edgeX, edgeY)));
          if (edgeAlpha <= 0.02) continue;

          // Subtle ambient wave
          const wave = reducedMotion
            ? 0
            : Math.sin(bx * 0.025 + t * 0.9) * Math.cos(by * 0.025 - t * 0.7) * 1.4;

          let dx = 0;
          let dy = 0;
          let heat = 0;

          if (current.pressure > 0.01) {
            const vx = bx - current.x;
            const vy = by - current.y;
            const dist = Math.hypot(vx, vy);
            if (dist < radiusInfluence && dist > 0.001) {
              const norm = 1 - dist / radiusInfluence;
              const gaussian = norm * norm * current.pressure;
              const push = gaussian * 12;
              dx = (vx / dist) * push;
              dy = (vy / dist) * push;
              heat = gaussian;
            }
          }

          const px = bx + dx;
          const py = by + dy + wave;
          const dotRadius = 1.05 + heat * 1.65;

          const r = Math.round(baseInk[0] + (accentInk[0] - baseInk[0]) * heat);
          const g = Math.round(baseInk[1] + (accentInk[1] - baseInk[1]) * heat);
          const b = Math.round(baseInk[2] + (accentInk[2] - baseInk[2]) * heat);
          const alpha = (0.14 + heat * 0.62) * edgeAlpha;

          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, dotRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw(performance.now());
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(draw);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener("pointermove", handleMove);
      canvas.removeEventListener("pointerdown", handleMove);
      canvas.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="portrait-stage__canvas" aria-hidden />;
}
