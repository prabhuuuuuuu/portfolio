"use client";

import type { ReactNode } from "react";
import { useCallback, useRef } from "react";

export function TrailMark({ camp, elevation }: { camp: string; elevation: string }) {
  return (
    <div className="wrap trail-mark" aria-hidden>
      <span className="trail-mark__line" />
      <span className="trail-mark__badge">
        <svg width="11" height="12" viewBox="0 0 11 12" fill="none">
          <line x1="2" y1="1" x2="2" y2="11" stroke="currentColor" strokeWidth="1.2" />
          <path d="M2.5 1.5 L9.5 3.8 L2.5 6.2 Z" fill="var(--flag)" />
        </svg>
        <span>
          {camp} · <strong>{elevation}</strong>
        </span>
      </span>
      <span className="trail-mark__line trail-mark__line--rev" />
    </div>
  );
}

export function TopoSection({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * 100;
    const my = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--mx", `${mx.toFixed(1)}%`);
    el.style.setProperty("--my", `${my.toFixed(1)}%`);
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      onMouseMove={onMouseMove}
      className={`has-topo ${className}`.trim()}
    >
      <div className="topo-layer" aria-hidden>
        <svg viewBox="0 0 1200 540" preserveAspectRatio="xMidYMid slice" fill="none">
          <g stroke="var(--line)" strokeWidth="1">
            <path d="M-40 420 C 160 360, 290 220, 520 260 C 760 300, 910 140, 1240 210" />
            <path d="M-40 370 C 180 300, 310 175, 540 215 C 770 255, 920 105, 1240 165" />
            <path d="M-40 315 C 200 245, 340 130, 565 170 C 790 210, 940 70, 1240 120" />
            <path d="M-40 475 C 180 420, 330 280, 540 315 C 770 355, 930 210, 1240 270" />
            <ellipse cx="940" cy="195" rx="140" ry="62" />
            <ellipse cx="940" cy="195" rx="95" ry="40" />
            <ellipse cx="940" cy="195" rx="52" ry="20" />
            <ellipse cx="260" cy="310" rx="130" ry="54" />
            <ellipse cx="260" cy="310" rx="74" ry="28" />
          </g>
          <text
            x="924"
            y="198"
            fill="var(--accent)"
            fontSize="10"
            fontFamily="var(--mono)"
            opacity="0.7"
          >
            ▲ 3,520
          </text>
        </svg>
      </div>
      <div className="topo-inner">{children}</div>
    </section>
  );
}

export function SummitRidge() {
  return (
    <div className="ridge" aria-hidden>
      <svg viewBox="0 0 1440 160" preserveAspectRatio="none" fill="none" className="ridge-svg">
        {/* Far ridge */}
        <path
          d="M0 135 L160 92 L310 112 L510 64 L690 98 L875 46 L1045 84 L1235 62 L1440 102 L1440 160 L0 160 Z"
          fill="var(--ridge-far)"
        />
        {/* Mid ridge */}
        <path
          d="M0 146 L210 104 L415 126 L615 76 L795 96 L965 56 L1165 98 L1340 82 L1440 118 L1440 160 L0 160 Z"
          fill="var(--ridge-mid)"
          stroke="var(--ridge-rim)"
          strokeWidth="1"
        />
        {/* Near ridge */}
        <path
          d="M0 156 L190 124 L390 138 L580 108 L760 128 L990 92 L1200 128 L1440 112 L1440 160 L0 160 Z"
          fill="var(--ridge-near)"
        />
        {/* Red summit pennant at 875,46 */}
        <line x1="875" y1="46" x2="875" y2="26" stroke="var(--text)" strokeWidth="1.2" opacity="0.8" />
        <path d="M875.5 26.5 L891 31 L875.5 35.5 Z" fill="var(--flag)" />
      </svg>
      <div className="ridge-mist ridge-mist--1" />
      <div className="ridge-mist ridge-mist--2" />
      <span className="ridge-label">SUMMIT · 3,520 M</span>
    </div>
  );
}
