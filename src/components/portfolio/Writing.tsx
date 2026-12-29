"use client";

import Link from "next/link";
import { featuredNotes } from "@/lib/research-notes-data";
import { TopoSection } from "@/components/portfolio/TrailElements";

function cleanTitle(raw: string) {
  return raw.replace(" — ", ": ");
}

export function Writing() {
  const lead = featuredNotes[0]; // pi1
  const secondary = featuredNotes[1]; // tacdiffusion
  const tableNotes = featuredNotes.slice(2, 7);

  return (
    <TopoSection id="writing" className="wrap writing-section">
      <div className="section-head">
        <div>
          <h2 className="section-title">Writing &amp; notes</h2>
          <p className="section-sub">
            Handwritten Samsung Notes breakdowns on VLA architectures, force-domain diffusion,
            tactile scaling, and robot kinematics.
          </p>
        </div>
        <Link href="/notes" className="section-link">
          All notes →
        </Link>
      </div>

      <div className="sub-label sub-label--gold">FEATURED BREAKDOWNS</div>

      {/* Lead 2-column split card (matches misaque.dev Article 05) */}
      <div className="arts-grid">
        <Link href={`/notes?note=${lead.id}`} className="art-lead">
          <div className="art-text">
            <div className="art-meta">
              <span className="art-num">Note 01</span>
              <span>·</span>
              <span>{lead.date}</span>
              <span>·</span>
              <span>{lead.topicLabel}</span>
            </div>

            <h3 className="art-title">{cleanTitle(lead.title)}</h3>
            <p className="art-summary">{lead.summary}</p>

            {/* Series route progress SVG */}
            <div className="art-series">
              <svg width="148" height="34" viewBox="0 0 148 34" fill="none" aria-hidden>
                <path
                  d="M6 26 Q 42 8, 74 18 T 142 8"
                  stroke="var(--line)"
                  strokeWidth="1.4"
                  strokeDasharray="3 4"
                />
                {[
                  { x: 12, y: 24, done: true },
                  { x: 38, y: 16, done: true },
                  { x: 64, y: 17, done: true },
                  { x: 92, y: 16, done: true },
                  { x: 118, y: 12, done: true },
                  { x: 140, y: 9, done: false },
                ].map((pt, i) => (
                  <circle
                    key={i}
                    cx={pt.x}
                    cy={pt.y}
                    r={pt.done ? 3.2 : 2.6}
                    fill={pt.done ? "var(--c-gold)" : "var(--surface-2)"}
                    stroke={pt.done ? "var(--c-gold)" : "var(--muted)"}
                  />
                ))}
              </svg>
              <span>Robot Learning Archive · {featuredNotes.length} handwritten spreads</span>
            </div>

            <span className="art-cta">Inspect handwritten spread →</span>
          </div>

          <div className="art-cover">
            <svg viewBox="0 0 360 280" fill="none" className="art-svg" aria-hidden>
              <rect x="28" y="28" width="304" height="224" rx="12" fill="var(--bg)" stroke="var(--line)" />
              <text x="48" y="54" fill="var(--c-gold)" fontSize="9" fontFamily="var(--mono)">
                ACTION-NATIVE PRE-TRAINING (π₁)
              </text>

              {/* Input modalities */}
              <g className="art-block" style={{ ["--d" as string]: "0ms" }}>
                <rect x="48" y="74" width="76" height="36" rx="6" fill="var(--surface-2)" stroke="var(--accent)" />
                <text x="86" y="96" textAnchor="middle" fill="var(--text)" fontSize="9" fontFamily="var(--mono)">
                  Vision Enc
                </text>
              </g>
              <g className="art-block" style={{ ["--d" as string]: "60ms" }}>
                <rect x="48" y="122" width="76" height="36" rx="6" fill="var(--surface-2)" stroke="var(--c-violet)" />
                <text x="86" y="144" textAnchor="middle" fill="var(--text)" fontSize="9" fontFamily="var(--mono)">
                  Qwen3 8B
                </text>
              </g>
              <g className="art-block" style={{ ["--d" as string]: "120ms" }}>
                <rect x="48" y="170" width="76" height="36" rx="6" fill="var(--surface-2)" stroke="var(--brand)" />
                <text x="86" y="192" textAnchor="middle" fill="var(--text)" fontSize="9" fontFamily="var(--mono)">
                  Robot Data
                </text>
              </g>

              {/* Joint generation expert */}
              <path d="M126 92 H158 M126 140 H158 M126 188 H158" stroke="var(--line)" strokeWidth="1.5" />
              <g className="art-block" style={{ ["--d" as string]: "160ms" }}>
                <rect x="160" y="84" width="92" height="112" rx="9" fill="var(--surface)" stroke="var(--c-gold)" />
                <text x="206" y="128" textAnchor="middle" fill="var(--text)" fontSize="10" fontFamily="var(--mono)">
                  Joint
                </text>
                <text x="206" y="144" textAnchor="middle" fill="var(--c-gold)" fontSize="10" fontFamily="var(--mono)">
                  Action + Vid
                </text>
                <text x="206" y="164" textAnchor="middle" fill="var(--muted)" fontSize="8" fontFamily="var(--mono)">
                  EXPERT
                </text>
              </g>

              {/* Value expert RL loop */}
              <path d="M254 140 H276" stroke="var(--c-green)" strokeWidth="1.5" />
              <g className="art-block" style={{ ["--d" as string]: "220ms" }}>
                <rect x="278" y="106" width="38" height="68" rx="7" fill="var(--surface-2)" stroke="var(--c-green)" />
                <text x="297" y="138" textAnchor="middle" fill="var(--c-green)" fontSize="9" fontFamily="var(--mono)">
                  RL
                </text>
                <text x="297" y="152" textAnchor="middle" fill="var(--muted)" fontSize="7.5" fontFamily="var(--mono)">
                  V(s)
                </text>
              </g>

              <text x="48" y="232" fill="var(--muted)" fontSize="8" fontFamily="var(--mono)">
                ZERO INFERENCE OVERHEAD · VIDEO PREDICTION TRAINING-ONLY
              </text>
            </svg>
          </div>
        </Link>

        {/* Secondary slim card (matches misaque.dev Article 04) */}
        <Link href={`/notes?note=${secondary.id}`} className="art-slim">
          <div className="art-slim__thumb">
            <svg viewBox="0 0 200 130" fill="none" className="art-svg" aria-hidden>
              <rect x="10" y="12" width="180" height="106" rx="8" fill="var(--bg)" stroke="var(--line)" />
              <text x="24" y="34" fill="var(--c-rose)" fontSize="8.5" fontFamily="var(--mono)">
                6D WRENCH DIFFUSION
              </text>
              <path
                d="M28 84 Q 56 44, 88 74 T 146 58 T 174 70"
                stroke="var(--c-rose)"
                strokeWidth="2"
                fill="none"
              />
              <circle cx="88" cy="74" r="3.5" fill="var(--brand)" />
              <circle cx="146" cy="58" r="3.5" fill="var(--accent)" />
              <text x="24" y="104" fill="var(--muted)" fontSize="7.5" fontFamily="var(--mono)">
                Fx Fy Fz · Tx Ty Tz
              </text>
            </svg>
          </div>

          <div className="art-slim__body">
            <div className="art-meta">
              <span className="art-num">Note 02</span>
              <span>·</span>
              <span>{secondary.date}</span>
              <span>·</span>
              <span>{secondary.topicLabel}</span>
            </div>
            <h3 className="art-slim__title">{cleanTitle(secondary.title)}: {secondary.subtitle}</h3>
            <p className="art-slim__summary">{secondary.summary}</p>
          </div>
        </Link>
      </div>

      {/* Notes 3-column editorial hairline table */}
      <div className="notes-block">
        <div className="sub-label sub-label--rose">NOTES</div>
        <div className="posts-table">
          {tableNotes.map((note) => (
            <Link key={note.id} href={`/notes?note=${note.id}`} className="post-row">
              <span className="post-date">{note.date}</span>
              <div className="post-main">
                <h4 className="post-title">{cleanTitle(note.title)}</h4>
                <p className="post-excerpt">{note.summary}</p>
              </div>
              <span className="post-tags">{note.tags.slice(0, 2).join(" · ")}</span>
            </Link>
          ))}
        </div>
      </div>
    </TopoSection>
  );
}
