"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { educationItems, experienceItems } from "@/data/portfolio";

// Deterministic robotics/engineering shipping heatmap (28 cols x 5 rows)
const HEAT_CELLS = Array.from({ length: 140 }, (_, i) => {
  const v = Math.abs(Math.sin(i * 12.9898 + 78.233) * 43758.5453) % 1;
  if (v < 0.28) return 0;
  if (v < 0.52) return 1;
  if (v < 0.74) return 2;
  if (v < 0.9) return 3;
  return 4;
});

const WEEK_BARS = [48, 66, 84, 72, 100, 78, 54];

export function BentoAndActivity() {
  return (
    <>
      {/* At a Glance 3-column asymmetric bento row (1.5fr 1fr 1fr) */}
      <section className="wrap bento" aria-label="At a glance">
        <a
          href="https://sentrixrobotics.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="tile"
        >
          <span className="tile-eyebrow tile-eyebrow--green">CURRENTLY BUILDING</span>
          <h3 className="tile-title">Sentrix Robotics · Tactile UMI</h3>
          <div className="tile-bar" aria-hidden>
            <span style={{ width: "68%" }} />
          </div>
          <div className="tile-stat">
            <strong>2026</strong>
            <span>Co-Founder &amp; CTO · tactile gloves &amp; dexterous data</span>
          </div>
        </a>

        <a
          href="https://dl.acm.org/doi/10.1145/3774521.3774545"
          target="_blank"
          rel="noopener noreferrer"
          className="tile"
        >
          <span className="tile-eyebrow tile-eyebrow--rose">PUBLISHED PAPER</span>
          <h3 className="tile-title">TongueSight (ICVGIP 2025)</h3>
          <p className="tile-sub">92.0% accuracy · YOLOv8 + Mask2Former · ACM DL ↗</p>
        </a>

        <Link href="/notes" className="tile">
          <span className="tile-eyebrow tile-eyebrow--violet">LAB NOTEBOOK</span>
          <h3 className="tile-title">Samsung Notes, live ↗</h3>
          <p className="tile-sub">
            Handwritten breakdowns on π₁, TacDiffusion, TouchScale, ACT &amp; MIT 6.S184.
          </p>
        </Link>
      </section>

      {/* Experience & Engineering Log Card (.shiplog style) */}
      <section id="experience" className="wrap shiplog-wrap">
        <div className="shiplog">
          <div className="sl-head">
            <div>
              <span className="sl-eyebrow">EXPERIENCE &amp; HARDWARE LOG</span>
              <span className="sl-range">Apr 2025 – Present · Robotics, Vision &amp; Systems</span>
            </div>
            <a
              href="https://github.com/prabhuuuuuuu"
              target="_blank"
              rel="noopener noreferrer"
              className="sl-gh"
            >
              @prabhuuuuuuu on GitHub <ArrowUpRight size={13} />
            </a>
          </div>

          <div className="sl-main">
            <div className="sl-hero-metric">
              <strong>5</strong>
              <span>robotics &amp; AI roles across startups and labs</span>
            </div>

            <div className="sl-heatmap-wrap" aria-hidden>
              <div className="sl-heatmap">
                {HEAT_CELLS.map((lvl, idx) => (
                  <span key={idx} className={`sl-cell sl-g${lvl}`} />
                ))}
              </div>
              <div className="sl-legend">
                <span>Less</span>
                {[0, 1, 2, 3, 4].map((lvl) => (
                  <span key={lvl} className={`sl-cell sl-g${lvl}`} />
                ))}
                <span>More</span>
              </div>
            </div>
          </div>

          {/* 5-Cell Hairline Metric Strip */}
          <div className="sl-stats">
            <div className="sl-stat-cell">
              <span className="sl-stat-label">Current Role</span>
              <strong className="sl-stat-val">
                <span className="live-dot" aria-hidden />
                CTO · Sentrix
              </strong>
            </div>
            <div className="sl-stat-cell">
              <span className="sl-stat-label">TongueSight</span>
              <strong className="sl-stat-val">92.0% acc</strong>
            </div>
            <div className="sl-stat-cell">
              <span className="sl-stat-label">MemryX Edge</span>
              <strong className="sl-stat-val">45 FPS · 22ms</strong>
            </div>
            <div className="sl-stat-cell">
              <span className="sl-stat-label">CLIPSeg mIoU</span>
              <strong className="sl-stat-val">0.605</strong>
            </div>
            <div className="sl-stat-cell sl-stat-cell--bars">
              <div>
                <span className="sl-stat-label">VIT Chennai</span>
                <strong className="sl-stat-val">8.27 / 10</strong>
              </div>
              <div className="sl-week-bars" aria-hidden>
                {WEEK_BARS.map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${h}%` }}
                    className={i === 4 ? "is-peak" : ""}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Clean Flat Editorial Experience & Education Table inside Shiplog */}
          <div className="sl-timeline">
            {experienceItems.map((item) => (
              <div key={item.id} className="sl-exp-row">
                <div className="sl-exp-period">
                  {item.current && <span className="live-dot" aria-hidden />}
                  <span>{item.period}</span>
                </div>
                <div className="sl-exp-body">
                  <div className="sl-exp-title">
                    <strong>{item.role}</strong>
                    <span className="sl-exp-org">
                      {" "}
                      at{" "}
                      {item.href ? (
                        <a href={item.href} target="_blank" rel="noopener noreferrer">
                          {item.organization} ↗
                        </a>
                      ) : (
                        item.organization
                      )}
                      {item.location ? ` · ${item.location}` : ""}
                    </span>
                  </div>
                  <p className="sl-exp-desc">{item.bullets.join(" ")}</p>
                </div>
              </div>
            ))}

            <div className="sl-edu-strip">
              {educationItems.map((edu) => (
                <div key={edu.degree} className="sl-edu-item">
                  <span className="sl-edu-period">{edu.period}</span>
                  <strong>{edu.degree}</strong>
                  <span className="sl-edu-inst">
                    {edu.institution} · <em>{edu.gpa}</em>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
