"use client";

import Link from "next/link";
import { cairnItems, ongoingResearchNote, projectItems, type CairnItem, type ProjectItem } from "@/data/portfolio";
import { TopoSection } from "@/components/portfolio/TrailElements";

/**
 * Bespoke 8:5 interactive SVG artwork for featured projects (01-03),
 * animating smoothly on row hover via CSS custom property `--on: 0 -> 1`.
 */
function ProjectDiagramSvg({ slug }: { slug: ProjectItem["slug"] }) {
  if (slug === "lbyr") {
    return (
      <svg viewBox="0 0 320 200" fill="none" className="work-svg" aria-hidden>
        {/* Grid frame */}
        <rect x="16" y="16" width="288" height="168" rx="10" stroke="var(--line)" strokeDasharray="3 4" />
        {/* 3 pipeline nodes: Qwen2.5-VL -> ESP32-C6 IK -> Moondream2 Critic */}
        <g className="svg-node" style={{ ["--d" as string]: "0ms" }}>
          <rect x="30" y="54" width="76" height="44" rx="7" fill="var(--surface-2)" stroke="var(--accent)" />
          <text x="68" y="73" textAnchor="middle" fill="var(--text)" fontSize="9.5" fontFamily="var(--mono)">
            Qwen2.5-VL
          </text>
          <text x="68" y="87" textAnchor="middle" fill="var(--muted)" fontSize="7.5" fontFamily="var(--mono)">
            PLAN · 3B
          </text>
        </g>

        <path className="svg-flow-line" d="M108 76 H134" stroke="var(--accent)" strokeWidth="1.6" />

        <g className="svg-node" style={{ ["--d" as string]: "70ms" }}>
          <rect x="136" y="54" width="66" height="44" rx="7" fill="var(--surface-2)" stroke="var(--c-green)" />
          <text x="169" y="73" textAnchor="middle" fill="var(--text)" fontSize="9.5" fontFamily="var(--mono)">
            ESP32-C6
          </text>
          <text x="169" y="87" textAnchor="middle" fill="var(--muted)" fontSize="7.5" fontFamily="var(--mono)">
            DET. IK
          </text>
        </g>

        <path className="svg-flow-line" d="M204 76 H224" stroke="var(--c-green)" strokeWidth="1.6" />

        <g className="svg-node" style={{ ["--d" as string]: "140ms" }}>
          <rect x="226" y="54" width="66" height="44" rx="7" fill="var(--surface-2)" stroke="var(--c-violet)" />
          <text x="259" y="73" textAnchor="middle" fill="var(--text)" fontSize="9.5" fontFamily="var(--mono)">
            Critic
          </text>
          <text x="259" y="87" textAnchor="middle" fill="var(--muted)" fontSize="7.5" fontFamily="var(--mono)">
            Moondream2
          </text>
        </g>

        {/* Feedback loop arrow */}
        <path
          className="svg-feedback"
          d="M259 100 V142 H169 V102"
          stroke="var(--brand)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <rect x="166" y="130" width="96" height="22" rx="11" fill="var(--surface)" stroke="var(--brand)" />
        <text x="214" y="144" textAnchor="middle" fill="var(--brand)" fontSize="8" fontFamily="var(--mono)">
          RE-GRASP +15%
        </text>
        <text x="32" y="168" fill="var(--muted)" fontSize="8" fontFamily="var(--mono)">
          JETSON ORIN 16GB · BOUNDED FSM
        </text>
      </svg>
    );
  }

  if (slug === "drywall") {
    return (
      <svg viewBox="0 0 320 200" fill="none" className="work-svg" aria-hidden>
        {/* Prompt bar */}
        <rect x="24" y="24" width="272" height="28" rx="6" fill="var(--surface-2)" stroke="var(--line)" />
        <circle cx="38" cy="38" r="3.5" fill="var(--accent)" />
        <text x="50" y="41" fill="var(--text)" fontSize="8.5" fontFamily="var(--mono)">
          prompt: &quot;segment drywall crack &amp; tape seam&quot;
        </text>

        {/* Drywall panel + detected crack mask */}
        <rect x="24" y="64" width="166" height="108" rx="8" fill="var(--surface-2)" stroke="var(--line)" />
        {/* Tape seam */}
        <rect
          x="100"
          y="72"
          width="18"
          height="92"
          rx="2"
          fill="var(--accent-soft)"
          stroke="var(--accent)"
          strokeDasharray="3 3"
          className="svg-mask-glow"
        />
        {/* Crack path */}
        <path
          d="M46 142 L62 126 L58 112 L74 96 L86 82"
          stroke="var(--brand)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="svg-crack"
        />
        <path
          d="M46 142 L62 126 L58 112 L74 96 L86 82"
          stroke="var(--brand)"
          strokeWidth="9"
          strokeLinecap="round"
          opacity="0.18"
          className="svg-mask-glow"
        />

        {/* Metrics column */}
        <g transform="translate(204, 68)">
          <text x="0" y="12" fill="var(--muted)" fontSize="7.5" fontFamily="var(--mono)">
            TAPE mIoU
          </text>
          <rect x="0" y="18" width="90" height="7" rx="3.5" fill="var(--surface-2)" />
          <rect x="0" y="18" width="66" height="7" rx="3.5" fill="var(--accent)" className="svg-bar" />
          <text x="0" y="44" fill="var(--muted)" fontSize="7.5" fontFamily="var(--mono)">
            CRACK mIoU
          </text>
          <rect x="0" y="50" width="90" height="7" rx="3.5" fill="var(--surface-2)" />
          <rect x="0" y="50" width="56" height="7" rx="3.5" fill="var(--brand)" className="svg-bar" />
          <text x="0" y="84" fill="var(--c-green)" fontSize="9.5" fontFamily="var(--mono)">
            36.2 ms/img
          </text>
          <text x="0" y="98" fill="var(--muted)" fontSize="7.5" fontFamily="var(--mono)">
            CLIPSeg + FiLM
          </text>
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 200" fill="none" className="work-svg" aria-hidden>
      {/* Terminal window */}
      <rect x="22" y="22" width="276" height="156" rx="10" fill="var(--surface-2)" stroke="var(--line)" />
      <circle cx="38" cy="36" r="3" fill="var(--flag)" opacity="0.7" />
      <circle cx="49" cy="36" r="3" fill="var(--c-gold)" opacity="0.7" />
      <circle cx="60" cy="36" r="3" fill="var(--c-green)" opacity="0.7" />
      <text x="76" y="39" fill="var(--muted)" fontSize="8" fontFamily="var(--mono)">
        colddraft · fastapi · cosine_rank()
      </text>
      <line x1="22" y1="48" x2="298" y2="48" stroke="var(--line)" />

      {/* Ranked faculty alignment bars */}
      {[
        { y: 66, label: "Prof. A · Tactile Manipulation", score: "0.94", w: 186, c: "var(--c-green)", d: "0ms" },
        { y: 98, label: "Prof. B · Dexterous RL Control", score: "0.89", w: 168, c: "var(--accent)", d: "70ms" },
        { y: 130, label: "Prof. C · Edge Robot Perception", score: "0.84", w: 148, c: "var(--c-violet)", d: "140ms" },
      ].map((row) => (
        <g key={row.label} className="svg-node" style={{ ["--d" as string]: row.d }}>
          <text x="36" y={row.y} fill="var(--text)" fontSize="8.5" fontFamily="var(--mono)">
            {row.label}
          </text>
          <text x="284" y={row.y} textAnchor="end" fill={row.c} fontSize="8.5" fontFamily="var(--mono)">
            {row.score}
          </text>
          <rect x="36" y={row.y + 7} width="248" height="6" rx="3" fill="var(--bg)" />
          <rect x="36" y={row.y + 7} width={row.w} height="6" rx="3" fill={row.c} className="svg-bar" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Flat SVG stone cairns paired with alpine scenery (pines, prayer flags, glowing tent)
 * matching misaque.dev's "Also built" cairn cards where stones lift sequentially on hover.
 */
function CairnSvg({ variant }: { variant: CairnItem["variant"] }) {
  return (
    <svg viewBox="0 0 220 112" fill="none" className="cairn-svg" aria-hidden>
      {/* Horizon ground */}
      <line x1="10" y1="98" x2="210" y2="98" stroke="var(--line)" strokeWidth="1" />

      {/* Scenery per variant */}
      {variant === "pines" && (
        <g opacity="0.65">
          <path d="M26 98 L36 62 L46 98 Z" fill="var(--ridge-far)" />
          <path d="M44 98 L52 72 L60 98 Z" fill="var(--ridge-mid)" />
          <path d="M168 98 L178 66 L188 98 Z" fill="var(--ridge-far)" />
        </g>
      )}

      {variant === "flags" && (
        <g>
          <line x1="24" y1="98" x2="24" y2="48" stroke="var(--line)" strokeWidth="1.2" />
          <line x1="196" y1="98" x2="196" y2="52" stroke="var(--line)" strokeWidth="1.2" />
          <path d="M24 52 Q110 66 196 55" stroke="var(--line)" strokeWidth="1" />
          <polygon points="40,55 50,56 45,65" fill="var(--accent)" opacity="0.85" />
          <polygon points="62,58 72,59 67,68" fill="var(--c-gold)" opacity="0.85" />
          <polygon points="146,59 156,58 151,68" fill="var(--flag)" opacity="0.85" />
          <polygon points="168,57 178,56 173,65" fill="var(--c-green)" opacity="0.85" />
        </g>
      )}

      {variant === "tent" && (
        <g>
          <circle cx="166" cy="84" r="22" fill="var(--brand)" opacity="0.14" />
          <path d="M144 98 L166 68 L188 98 Z" fill="var(--surface-2)" stroke="var(--brand)" strokeWidth="1.2" />
          <path d="M162 98 L166 78 L172 98 Z" fill="var(--brand)" opacity="0.75" />
        </g>
      )}

      {/* Stacked cairn stones (lift bottom-up on hover) */}
      <rect className="cairn-stone s1" x="78" y="84" width="64" height="14" rx="6" fill="var(--ridge-far)" stroke="var(--line)" />
      <rect className="cairn-stone s2" x="85" y="70" width="50" height="13" rx="6" fill="var(--ridge-mid)" stroke="var(--line)" />
      <rect className="cairn-stone s3" x="92" y="57" width="36" height="12" rx="5.5" fill="var(--surface-2)" stroke="var(--line)" />
      <rect className="cairn-stone s4" x="99" y="46" width="22" height="10" rx="5" fill="var(--accent-soft)" stroke="var(--accent)" />
    </svg>
  );
}

export function Projects() {
  return (
    <TopoSection id="work" className="wrap work-section">
      <div className="section-head">
        <div>
          <h2 className="section-title">Selected work</h2>
          <p className="section-sub">{ongoingResearchNote}</p>
        </div>
        <Link href="/projects" className="section-link">
          All projects →
        </Link>
      </div>

      {/* Featured 01-03 horizontal editorial rows */}
      <div className="index-feat">
        {projectItems.map((project) => (
          <a
            key={project.slug}
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="feat-row"
          >
            <span className="feat-idx">{project.index}</span>

            <div className="feat-thumb">
              <ProjectDiagramSvg slug={project.slug} />
            </div>

            <div className="feat-body">
              <div className="feat-title-row">
                <h3 className="feat-title">{project.title}</h3>
                <span className="feat-badge">{project.badge}</span>
              </div>
              <p className="feat-desc">{project.description}</p>
              <div className="feat-stack">{project.tags.join(" · ")}</div>
            </div>

            <span className="feat-year">{project.year}</span>
          </a>
        ))}
      </div>

      {/* Also Built — 3-Column Cairns Subsection */}
      <div className="also-built">
        <div className="also-built__head">
          <span className="also-built__eyebrow">ALSO BUILT</span>
          <p className="also-built__sub">
            Cairns left along the trail: published vision systems, edge deployments, and tactile hardware.
          </p>
        </div>

        <div className="cairns-grid">
          {cairnItems.map((cairn) => {
            const isExternal = cairn.href.startsWith("http");
            return (
              <a
                key={cairn.index}
                href={cairn.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="cairn-card"
              >
                <CairnSvg variant={cairn.variant} />
                <span className="cairn-idx">{cairn.index}</span>
                <h3 className="cairn-title">{cairn.title}</h3>
                <p className="cairn-desc">{cairn.description}</p>
                <div className="cairn-stack">{cairn.stack}</div>
              </a>
            );
          })}
        </div>

        <div className="all-link-wrap">
          <Link href="/projects" className="all-link">
            Explore full project archive →
          </Link>
        </div>
      </div>
    </TopoSection>
  );
}
