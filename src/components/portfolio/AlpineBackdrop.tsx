"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/components/ThemeProvider";

/**
 * Full-viewport fixed ambient sky starfield + subtle alpine side-margin
 * silhouettes outside the 1120px .wrap container (campfire, pines, cable-car
 * pylon & gondola) matching misaque.dev's atmospheric trail expedition layer.
 */
export function AlpineBackdrop() {
  const skyRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = skyRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let w = 0;
    let h = 0;

    type Star = { x: number; y: number; r: number; a: number; speed: number; phase: number };
    let stars: Star[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      if (w < 8 || h < 8) return;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(95, Math.floor((w * h) / 17000));
      stars = Array.from({ length: count }, (_, i) => {
        const s = (Math.sin(i * 127.1 + 311.7) * 43758.5453) % 1;
        const s2 = (Math.sin(i * 269.5 + 183.3) * 43758.5453) % 1;
        return {
          x: Math.abs(s) * w,
          y: Math.abs(s2) * h * 0.78,
          r: 0.6 + (i % 3) * 0.45,
          a: 0.14 + (i % 5) * 0.08,
          speed: 0.0007 + (i % 4) * 0.00035,
          phase: i * 1.1,
        };
      });
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = (t: number) => {
      if (w < 8 || h < 8) return;
      ctx.clearRect(0, 0, w, h);

      if (theme === "dark") {
        for (const st of stars) {
          const twinkle = reduced ? 1 : 0.55 + 0.45 * Math.sin(t * st.speed + st.phase);
          ctx.fillStyle = `rgba(218, 228, 242, ${(st.a * twinkle).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!reduced && theme === "dark") {
        raf = window.requestAnimationFrame(draw);
      }
    };

    draw(0);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(raf);
    };
  }, [theme]);

  return (
    <div className="alpine-backdrop" aria-hidden>
      <canvas ref={skyRef} className="alpine-sky" />

      {/* Right-margin subtle cable-car pylon & silhouette */}
      <svg className="alpine-margin-right" viewBox="0 0 180 420" fill="none">
        <path
          d="M180 120 L112 196 L46 270 L0 330 L0 420 L180 420 Z"
          fill="var(--ridge-near)"
          opacity="0.55"
        />
        <line x1="12" y1="226" x2="176" y2="108" stroke="var(--line)" strokeWidth="1" opacity="0.7" />
        <g className="gondola-cab">
          <line x1="94" y1="167" x2="94" y2="180" stroke="var(--line)" strokeWidth="1.2" />
          <rect x="86" y="180" width="16" height="11" rx="2.5" fill="var(--surface-2)" stroke="var(--line)" />
          <rect x="90" y="183" width="8" height="4" rx="1" fill="var(--brand)" opacity="0.85" />
        </g>
        {/* Pylon */}
        <path
          d="M138 148 L152 380 M162 148 L148 380 M134 152 L166 152 M141 210 L159 210 M144 270 L156 270"
          stroke="var(--line)"
          strokeWidth="1.1"
          opacity="0.65"
        />
      </svg>

      {/* Left-margin subtle pine cluster & tiny warm campfire */}
      <svg className="alpine-margin-left" viewBox="0 0 150 280" fill="none">
        <path
          d="M0 160 L44 195 L92 232 L146 280 L0 280 Z"
          fill="var(--ridge-near)"
          opacity="0.5"
        />
        <path d="M24 238 L34 198 L44 238 Z M46 250 L54 216 L62 250 Z" fill="var(--ridge-mid)" opacity="0.8" />
        <circle cx="76" cy="248" r="14" fill="var(--brand)" opacity="0.14" className="campfire-glow" />
        <path d="M73 251 Q76 241 79 251 Z" fill="var(--brand)" opacity="0.85" />
      </svg>
    </div>
  );
}
