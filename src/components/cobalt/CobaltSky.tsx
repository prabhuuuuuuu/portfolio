"use client";

import React, { useEffect, useRef } from "react";

type Props = {
  isSheetOpen: boolean;
};

type CrossStar = {
  x: number;
  y: number;
  arm: number;
  dur: number;
  delay: number;
};

const CROSS_STARS: CrossStar[] = [
  { x: 720, y: 129, arm: 9.5, dur: 3.8, delay: 0.2 },
  { x: 310, y: 79, arm: 7.5, dur: 4.6, delay: 1.4 },
  { x: 880, y: 75, arm: 7.5, dur: 4.1, delay: 0.8 },
  { x: 165, y: 158, arm: 6.0, dur: 5.0, delay: 2.1 },
];

type BgStar = {
  nx: number;
  ny: number;
  r: number;
  phase: number;
  speed: number;
  hasFlare: boolean;
};

const BG_STARS: BgStar[] = [
  { nx: 0.06, ny: 0.08, r: 2.1, phase: 0.3, speed: 1.5, hasFlare: true },
  { nx: 0.14, ny: 0.16, r: 1.5, phase: 1.8, speed: 1.9, hasFlare: false },
  { nx: 0.21, ny: 0.06, r: 1.7, phase: 3.1, speed: 1.3, hasFlare: false },
  { nx: 0.27, ny: 0.22, r: 1.4, phase: 4.2, speed: 2.1, hasFlare: false },
  { nx: 0.35, ny: 0.05, r: 2.0, phase: 0.9, speed: 1.4, hasFlare: true },
  { nx: 0.43, ny: 0.14, r: 1.6, phase: 2.5, speed: 1.8, hasFlare: false },
  { nx: 0.51, ny: 0.09, r: 2.4, phase: 5.1, speed: 1.2, hasFlare: true },
  { nx: 0.56, ny: 0.25, r: 1.8, phase: 1.2, speed: 1.7, hasFlare: false },
  { nx: 0.62, ny: 0.12, r: 2.7, phase: 3.8, speed: 1.35, hasFlare: true },
  { nx: 0.67, ny: 0.28, r: 1.5, phase: 0.6, speed: 2.0, hasFlare: false },
  { nx: 0.74, ny: 0.07, r: 1.7, phase: 2.9, speed: 1.6, hasFlare: false },
  { nx: 0.79, ny: 0.18, r: 1.9, phase: 4.7, speed: 1.45, hasFlare: true },
  { nx: 0.84, ny: 0.31, r: 1.5, phase: 1.5, speed: 1.85, hasFlare: false },
  { nx: 0.92, ny: 0.24, r: 2.3, phase: 3.3, speed: 1.3, hasFlare: true },
  { nx: 0.95, ny: 0.14, r: 1.6, phase: 5.6, speed: 1.75, hasFlare: false },
  { nx: 0.09, ny: 0.32, r: 1.4, phase: 2.1, speed: 1.9, hasFlare: false },
  { nx: 0.39, ny: 0.29, r: 1.5, phase: 4.9, speed: 1.6, hasFlare: false },
  { nx: 0.48, ny: 0.38, r: 1.4, phase: 0.4, speed: 2.05, hasFlare: false },
  { nx: 0.60, ny: 0.42, r: 1.6, phase: 2.7, speed: 1.55, hasFlare: false },
  { nx: 0.77, ny: 0.37, r: 1.5, phase: 5.4, speed: 1.8, hasFlare: false },
  { nx: 0.90, ny: 0.41, r: 1.6, phase: 1.1, speed: 1.65, hasFlare: false },
  { nx: 0.31, ny: 0.13, r: 1.3, phase: 3.9, speed: 2.2, hasFlare: false },
  { nx: 0.69, ny: 0.04, r: 1.5, phase: 0.8, speed: 1.5, hasFlare: false },
  { nx: 0.86, ny: 0.06, r: 1.7, phase: 4.1, speed: 1.4, hasFlare: false },
];

type Meteor = {
  x0: number;
  y0: number;
  vx: number;
  vy: number;
  len: number;
  age: number;
  life: number;
  sparks: { offset: number; spread: number; size: number }[];
};

export function CobaltSky({ isSheetOpen }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sheetOpenRef = useRef(isSheetOpen);

  useEffect(() => {
    sheetOpenRef.current = isSheetOpen;
  }, [isSheetOpen]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const speedScale = reducedMotion ? 0.55 : 1;

    let width = 1;
    let height = 1;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener("resize", resize);

    const meteors: Meteor[] = [];

    const spawnMeteor = (isTwin = false) => {
      const fromRight = Math.random() < 0.72;
      const x0 = fromRight
        ? width * (0.48 + Math.random() * 0.44)
        : width * (0.08 + Math.random() * 0.36);
      const y0 = height * (0.04 + Math.random() * 0.24);
      const angleDeg = fromRight
        ? 144 + Math.random() * 20
        : 18 + Math.random() * 20;
      const rad = (angleDeg * Math.PI) / 180;
      const speed = (340 + Math.random() * 190) * speedScale;
      const life = 1.05 + Math.random() * 0.45;

      const makeOne = (dx: number, dy: number, mult: number): Meteor => ({
        x0: x0 + dx,
        y0: y0 + dy,
        vx: Math.cos(rad) * speed * mult,
        vy: Math.sin(rad) * speed * mult,
        len: 135 + Math.random() * 85,
        age: 0,
        life,
        sparks: [
          { offset: 0.18, spread: (Math.random() - 0.5) * 9, size: 1.9 },
          { offset: 0.36, spread: (Math.random() - 0.5) * 12, size: 1.6 },
          { offset: 0.56, spread: (Math.random() - 0.5) * 14, size: 1.4 },
          { offset: 0.78, spread: (Math.random() - 0.5) * 16, size: 1.1 },
        ],
      });

      meteors.push(makeOne(0, 0, 1));
      if (isTwin) {
        meteors.push(makeOne(26, -22, 0.9));
      }
    };

    // First shooting star shortly after load, then rare cadence (6–13s)
    let nextMeteorIn = 2.0;

    const startTime = performance.now();
    let last = startTime;
    let raf = 0;

    // Gentle counter-clockwise cosmic rotation matching the planet
    const starPos = (s: BgStar, elapsedSec: number): [number, number] => {
      const pivotX = width * 0.72;
      const pivotY = height * 1.48;
      const baseX = s.nx * width;
      const baseY = s.ny * height;
      const dx = baseX - pivotX;
      const dy = baseY - pivotY;
      const angRad = ((-0.42 * elapsedSec * speedScale) * Math.PI) / 180;
      const cos = Math.cos(angRad);
      const sin = Math.sin(angRad);
      const rx = pivotX + dx * cos - dy * sin;
      const ry = pivotY + dx * sin + dy * cos;
      const wrapW = width + 60;
      const wrapH = height * 0.72 + 40;
      const x = (((rx + 30) % wrapW) + wrapW) % wrapW - 30;
      const y = (((ry + 20) % wrapH) + wrapH) % wrapH - 20;
      return [x, y];
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const elapsed = (now - startTime) / 1000;

      if (sheetOpenRef.current) return;

      nextMeteorIn -= dt;
      if (nextMeteorIn <= 0) {
        spawnMeteor(Math.random() < 0.18);
        nextMeteorIn = 6.0 + Math.random() * 7.0;
      }

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // 1. Gently rotating, twinkling cosmic starfield
      for (let i = 0; i < BG_STARS.length; i++) {
        const s = BG_STARS[i];
        const [sx, sy] = starPos(s, elapsed);
        const wave = 0.5 + 0.5 * Math.sin(elapsed * s.speed * speedScale + s.phase);
        const alpha = 0.22 + wave * 0.78;
        const r = s.r * (0.82 + wave * 0.32);

        if (s.hasFlare && wave > 0.62) {
          const flare = (wave - 0.62) / 0.38;
          const arm = (5 + s.r * 2.4) * flare;
          ctx.strokeStyle = `rgba(254, 254, 254, ${(flare * 0.72).toFixed(3)})`;
          ctx.lineWidth = 1.4;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(sx - arm, sy);
          ctx.lineTo(sx + arm, sy);
          ctx.moveTo(sx, sy - arm);
          ctx.lineTo(sx, sy + arm);
          ctx.stroke();
        }

        ctx.fillStyle = `rgba(254, 254, 254, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Rare shooting stars
      for (let i = meteors.length - 1; i >= 0; i--) {
        const ev = meteors[i];
        ev.age += dt;
        if (ev.age >= ev.life) {
          meteors.splice(i, 1);
          continue;
        }
        const t = ev.age / ev.life;
        const x = ev.x0 + ev.vx * ev.age;
        const y = ev.y0 + ev.vy * ev.age;
        const speedMag = Math.hypot(ev.vx, ev.vy) || 1;
        const ux = ev.vx / speedMag;
        const uy = ev.vy / speedMag;
        const alpha =
          t < 0.15
            ? t / 0.15
            : Math.pow(1 - (t - 0.15) / 0.85, 1.2);
        const curLen = ev.len * (0.45 + Math.sin(t * Math.PI) * 0.75);
        const tx = x - ux * curLen;
        const ty = y - uy * curLen;

        const headGlow = ctx.createRadialGradient(x, y, 0, x, y, 16);
        headGlow.addColorStop(0, `rgba(254, 254, 254, ${(0.75 * alpha).toFixed(3)})`);
        headGlow.addColorStop(1, "rgba(254, 254, 254, 0)");
        ctx.fillStyle = headGlow;
        ctx.beginPath();
        ctx.arc(x, y, 16, 0, Math.PI * 2);
        ctx.fill();

        const grad = ctx.createLinearGradient(x, y, tx, ty);
        grad.addColorStop(0, `rgba(254, 254, 254, ${(1.0 * alpha).toFixed(3)})`);
        grad.addColorStop(0.4, `rgba(254, 254, 254, ${(0.58 * alpha).toFixed(3)})`);
        grad.addColorStop(1, "rgba(254, 254, 254, 0)");

        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.8;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(tx, ty);
        ctx.stroke();

        ctx.fillStyle = `rgba(254, 254, 254, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, 3.0, 0, Math.PI * 2);
        ctx.fill();

        const px = -uy;
        const py = ux;
        for (const sp of ev.sparks) {
          const sx = x - ux * curLen * sp.offset + px * sp.spread;
          const sy = y - uy * curLen * sp.offset + py * sp.spread;
          ctx.fillStyle = `rgba(254, 254, 254, ${(alpha * 0.72).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, sp.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="sky" aria-hidden="true">
      {/* Moon */}
      <svg className="moon" viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r="40"
          fill="#fefefe"
          filter="url(#rough-fine)"
        />
      </svg>

      {/* Hand-etched sparkling cross-stars */}
      <svg
        className="stars"
        viewBox="0 0 1000 600"
        preserveAspectRatio="xMidYMid slice"
      >
        <g
          stroke="#fefefe"
          strokeWidth="2.5"
          strokeLinecap="round"
          filter="url(#rough-fine)"
        >
          {CROSS_STARS.map((c, idx) => (
            <path
              key={`cross-${idx}`}
              className="star-cross"
              d={`M${c.x} ${c.y - c.arm} v${c.arm * 2} M${c.x - c.arm} ${c.y} h${c.arm * 2}`}
              style={
                {
                  "--tw-dur": `${c.dur}s`,
                  "--tw-delay": `${c.delay}s`,
                } as React.CSSProperties
              }
            />
          ))}
        </g>
      </svg>

      {/* Live rotating starfield + rare shooting stars */}
      <canvas ref={canvasRef} className="sky-fx" />
    </div>
  );
}
