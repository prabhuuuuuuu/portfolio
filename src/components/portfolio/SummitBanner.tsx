"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTheme } from "@/components/ThemeProvider";

function seeded(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Full-width 350px generative alpine mountain panorama canvas matching misaque.dev:
 * starry sky + moon + snowy peak + red SUMMIT 3,520 M flag + dotted glowing trail
 * + pine treeline in dark mode; warm parchment ridges + terracotta sun in light mode.
 * Clicking generates a new trail seed.
 */
export function SummitBanner() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const [seed, setSeed] = useState(42);

  const drawPanorama = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const w = Math.floor(rect.width);
    const h = Math.floor(rect.height);
    if (w < 8 || h < 8) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const rand = seeded(seed * 97 + 13);
    const isLight = theme === "light";

    // 1. Sky gradient
    const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
    if (isLight) {
      skyGrad.addColorStop(0, "#ece9df");
      skyGrad.addColorStop(0.6, "#f3f1e9");
      skyGrad.addColorStop(1, "#f7f6f2");
    } else {
      skyGrad.addColorStop(0, "#0b0e13");
      skyGrad.addColorStop(0.55, "#11161d");
      skyGrad.addColorStop(1, "#0d1014");
    }
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, h);

    // 2. Stars (dark mode only)
    if (!isLight) {
      const starCount = Math.min(180, Math.floor(w / 7));
      for (let i = 0; i < starCount; i++) {
        const sx = rand() * w;
        const sy = rand() * h * 0.72;
        const sr = 0.4 + rand() * 1.1;
        const alpha = 0.14 + rand() * 0.52;
        ctx.fillStyle = `rgba(225, 234, 245, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 3. Moon (dark) or soft terracotta Sun disc (light)
    const orbX = w * (0.74 + (rand() - 0.5) * 0.08);
    const orbY = h * (0.28 + (rand() - 0.5) * 0.06);
    const orbR = Math.min(28, Math.max(20, w * 0.02));

    const halo = ctx.createRadialGradient(orbX, orbY, orbR * 0.5, orbX, orbY, orbR * 3.8);
    if (isLight) {
      halo.addColorStop(0, "rgba(169, 80, 31, 0.24)");
      halo.addColorStop(1, "rgba(169, 80, 31, 0)");
    } else {
      halo.addColorStop(0, "rgba(218, 228, 242, 0.18)");
      halo.addColorStop(1, "rgba(218, 228, 242, 0)");
    }
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(orbX, orbY, orbR * 3.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = isLight ? "#c6774d" : "#cfd6df";
    ctx.beginPath();
    ctx.arc(orbX, orbY, orbR, 0, Math.PI * 2);
    ctx.fill();

    if (!isLight) {
      // Subtle lunar maria craters
      ctx.fillStyle = "rgba(110, 122, 138, 0.24)";
      ctx.beginPath();
      ctx.arc(orbX - orbR * 0.25, orbY - orbR * 0.12, orbR * 0.28, 0, Math.PI * 2);
      ctx.arc(orbX + orbR * 0.26, orbY + orbR * 0.18, orbR * 0.22, 0, Math.PI * 2);
      ctx.arc(orbX + orbR * 0.05, orbY - orbR * 0.34, orbR * 0.14, 0, Math.PI * 2);
      ctx.fill();
    }

    // 4. Distant mountain range
    const drawRidge = (
      baseY: number,
      amp: number,
      peakX: number,
      peakBoost: number,
      fill: string,
      rimColor?: string,
    ) => {
      const pts: { x: number; y: number }[] = [];
      const steps = 42;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const x = t * w;
        const dist = Math.abs(t - peakX);
        const peak = Math.max(0, 1 - dist * 5.2);
        const jag = (rand() - 0.5) * amp * 0.45 + Math.sin(t * 14 + seed) * amp * 0.25;
        const y = baseY - peak * peakBoost + jag;
        pts.push({ x, y });
      }
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (const p of pts) ctx.lineTo(p.x, p.y);
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();

      if (rimColor) {
        ctx.beginPath();
        pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        ctx.strokeStyle = rimColor;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      return pts;
    };

    const summitNorm = 0.21 + (rand() - 0.5) * 0.04;
    drawRidge(
      h * 0.64,
      26,
      0.62,
      54,
      isLight ? "#dfddd3" : "#1a1f26",
      isLight ? "rgba(169,80,31,0.1)" : "rgba(218,226,236,0.08)",
    );

    const midPts = drawRidge(
      h * 0.72,
      24,
      summitNorm,
      h * 0.44,
      isLight ? "#cfcdc2" : "#22272f",
      isLight ? "rgba(95,94,89,0.22)" : "rgba(218,226,236,0.18)",
    );

    // Find true summit apex on midPts
    let apex = midPts[0];
    for (const p of midPts) {
      if (p.y < apex.y) apex = p;
    }

    // Snowcap sheen on summit peak
    ctx.beginPath();
    ctx.moveTo(apex.x, apex.y);
    ctx.lineTo(apex.x - 38, apex.y + 42);
    ctx.lineTo(apex.x - 12, apex.y + 30);
    ctx.lineTo(apex.x + 8, apex.y + 40);
    ctx.lineTo(apex.x + 34, apex.y + 34);
    ctx.closePath();
    ctx.fillStyle = isLight ? "rgba(255,253,247,0.62)" : "rgba(220,230,242,0.16)";
    ctx.fill();

    // Red Summit Flag + monospace elevation label
    const flagColor = isLight ? "#c4302b" : "#e5484d";
    ctx.strokeStyle = isLight ? "#4b4a46" : "#cdd6e0";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(apex.x, apex.y);
    ctx.lineTo(apex.x, apex.y - 20);
    ctx.stroke();

    ctx.fillStyle = flagColor;
    ctx.beginPath();
    ctx.moveTo(apex.x, apex.y - 20);
    ctx.lineTo(apex.x + 15, apex.y - 15.5);
    ctx.lineTo(apex.x, apex.y - 11);
    ctx.closePath();
    ctx.fill();

    ctx.font = '500 10px "IBM Plex Mono", ui-monospace, monospace';
    ctx.fillStyle = isLight ? "rgba(29,29,27,0.7)" : "rgba(210,220,234,0.72)";
    ctx.fillText("SUMMIT · 3,520 M", apex.x + 22, apex.y - 12);

    // 5. Dotted climbing trail from lower-right trailhead up to summit apex
    const startX = w * (0.76 + (rand() - 0.5) * 0.06);
    const startY = h * 0.88;
    const ctrl1X = w * 0.56;
    const ctrl1Y = h * (0.76 + (rand() - 0.5) * 0.08);
    const ctrl2X = w * 0.36;
    const ctrl2Y = h * (0.52 + (rand() - 0.5) * 0.08);

    ctx.save();
    ctx.setLineDash([3, 6]);
    ctx.strokeStyle = isLight ? "rgba(169, 80, 31, 0.45)" : "rgba(205, 218, 232, 0.34)";
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.bezierCurveTo(ctrl1X, ctrl1Y, ctrl2X, ctrl2Y, apex.x, apex.y + 4);
    ctx.stroke();
    ctx.restore();

    // Glowing lantern camp waypoints along the bezier curve
    const evalBezier = (t: number) => {
      const mt = 1 - t;
      const x =
        mt * mt * mt * startX +
        3 * mt * mt * t * ctrl1X +
        3 * mt * t * t * ctrl2X +
        t * t * t * apex.x;
      const y =
        mt * mt * mt * startY +
        3 * mt * mt * t * ctrl1Y +
        3 * mt * t * t * ctrl2Y +
        t * t * t * (apex.y + 4);
      return { x, y };
    };

    for (const wt of [0.22, 0.52, 0.78]) {
      const pt = evalBezier(wt);
      const glow = ctx.createRadialGradient(pt.x, pt.y, 1, pt.x, pt.y, 14);
      glow.addColorStop(0, isLight ? "rgba(169,80,31,0.7)" : "rgba(232,149,90,0.85)");
      glow.addColorStop(1, "rgba(232,149,90,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 14, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = isLight ? "#a9501f" : "#f4bd7a";
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 2.3, 0, Math.PI * 2);
      ctx.fill();
    }

    // 6. Foreground dark ridge + pine treeline silhouette
    drawRidge(
      h * 0.84,
      16,
      0.86,
      36,
      isLight ? "#c2c0b5" : "#12161c",
    );

    ctx.fillStyle = isLight ? "#b1afa4" : "#0b0e12";
    const treeStep = 14;
    for (let tx = 0; tx < w; tx += treeStep) {
      const th = 14 + rand() * 22;
      const ty = h * 0.88 + Math.sin(tx * 0.012 + seed) * 10;
      ctx.beginPath();
      ctx.moveTo(tx, ty - th);
      ctx.lineTo(tx - 6.5, ty + 18);
      ctx.lineTo(tx + 6.5, ty + 18);
      ctx.closePath();
      ctx.fill();
    }
  }, [seed, theme]);

  useEffect(() => {
    drawPanorama();
    window.addEventListener("resize", drawPanorama);
    return () => window.removeEventListener("resize", drawPanorama);
  }, [drawPanorama]);

  return (
    <button
      type="button"
      className="summit-banner"
      onClick={() => setSeed((s) => s + 1)}
      aria-label="Generative alpine summit route banner. Click to draw a new route."
    >
      <canvas ref={canvasRef} className="summit-banner__canvas" />
      <span className="summit-banner__tag">
        The route from the trailhead to the summit, drawn by code. Press to generate a new one.
      </span>
    </button>
  );
}
