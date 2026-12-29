"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  MENU_ITEMS,
  OWNER,
  WRITING_ENTRIES,
} from "@/data/cobalt-portfolio";
import { applyProceduralGrain } from "./grain";
import { CobaltIcon, MiniArmMark, SectionSpotArt } from "./CobaltArt";
import { NoteReaderView } from "./NoteReaderView";

export function CobaltNotesPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeSlug = searchParams.get("note") ?? undefined;

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    applyProceduralGrain();
  }, []);

  const activeNote = useMemo(
    () => (activeSlug ? WRITING_ENTRIES.find((n) => n.slug === activeSlug) : undefined),
    [activeSlug],
  );

  const selectNote = (slug: string | null) => {
    if (slug) {
      router.push(`/notes?note=${encodeURIComponent(slug)}`, { scroll: true });
    } else {
      router.push("/notes", { scroll: true });
    }
  };

  const filteredNotes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return WRITING_ENTRIES.filter((entry) => {
      if (filter === "pdf" && !entry.pdfPath) return false;
      if (filter === "sentrix" && !entry.folder.toLowerCase().includes("sentrix")) return false;
      if (
        filter !== "all" &&
        filter !== "pdf" &&
        filter !== "sentrix" &&
        entry.topic !== filter
      ) {
        return false;
      }
      if (!q) return true;
      const hay = `${entry.title} ${entry.subtitle} ${entry.folder} ${entry.summary} ${entry.tags.join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query, filter]);

  const totalPdfCount = useMemo(
    () => WRITING_ENTRIES.filter((w) => w.pdfPath).length,
    [],
  );
  const totalPagesCount = useMemo(
    () =>
      WRITING_ENTRIES.reduce(
        (acc, w) => acc + (w.pdfPages > 0 ? w.pdfPages : w.notePages),
        0,
      ),
    [],
  );

  return (
    <div className="cobalt-page">
      {/* Global SVG Roughness & Stipple Filters */}
      <svg className="defs" aria-hidden="true" width="0" height="0">
        <defs>
          <filter id="rough" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.035"
              numOctaves={2}
              seed={4}
              result="n"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="n"
              scale={7}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
          <filter id="rough-fine" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.09"
              numOctaves={2}
              seed={9}
              result="n"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="n"
              scale={4}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
          <filter id="stipple" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves={1}
              seed={2}
              result="n"
            />
            <feColorMatrix
              in="n"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.6 1.5"
              result="dots"
            />
            <feComposite in="SourceGraphic" in2="dots" operator="in" />
          </filter>
        </defs>
      </svg>

      <div className="sheet__grain" aria-hidden="true" />

      {/* Cohesive Cobalt Paper Top Navigation Bar */}
      <header className="sheet__bar">
        <Link className="sheet__home" href="/">
          <MiniArmMark />
          <span>{OWNER.name}</span>
        </Link>

        <nav className="tabs" aria-label="Portfolio sections">
          {MENU_ITEMS.map((item) => (
            <Link key={item.id} href={`/#${item.id}`} className="tab">
              <span className="tab__pool" aria-hidden="true">
                <svg viewBox="0 0 120 44" preserveAspectRatio="none">
                  <path
                    d="M10 22 C 8 8, 30 3, 60 3 C 92 3, 114 8, 112 22 C 110 36, 90 41, 60 41 C 30 41, 12 36, 10 22 Z"
                    filter="url(#rough)"
                  />
                </svg>
              </span>
              <span className="tab__label">{item.label}</span>
            </Link>
          ))}
          <Link href="/notes" className="tab is-on">
            <span className="tab__pool" aria-hidden="true">
              <svg viewBox="0 0 120 44" preserveAspectRatio="none">
                <path
                  d="M10 22 C 8 8, 30 3, 60 3 C 92 3, 114 8, 112 22 C 110 36, 90 41, 60 41 C 30 41, 12 36, 10 22 Z"
                  filter="url(#rough)"
                />
              </svg>
            </span>
            <span className="tab__label">notes archive</span>
          </Link>
        </nav>

        <Link className="sheet__close" href="/" aria-label="Back to robotic arm">
          <CobaltIcon name="x" />
        </Link>
      </header>

      <main className="sheet__body">
        {activeNote ? (
          (() => {
            const idx = WRITING_ENTRIES.findIndex((w) => w.slug === activeNote.slug);
            const newer = idx > 0 ? WRITING_ENTRIES[idx - 1] : null;
            const older =
              idx >= 0 && idx < WRITING_ENTRIES.length - 1
                ? WRITING_ENTRIES[idx + 1]
                : null;
            return (
              <NoteReaderView
                key={activeNote.slug}
                note={activeNote}
                older={older}
                newer={newer}
                backLabel="all research notes"
                backHref="/notes"
                onBack={() => selectNote(null)}
                onSelectSlug={(s) => selectNote(s)}
                getHrefForSlug={(s) => `/notes?note=${encodeURIComponent(s)}`}
              />
            );
          })()
        ) : (
          <>
            <header className="sec-head">
              <div>
                <h1 className="sec-title">research notes</h1>
                <p className="sec-lede">
                  {WRITING_ENTRIES.length} notes · {totalPdfCount} full
                  multi-page PDFs · {totalPagesCount}+ pages pulled directly
                  from my Samsung Notes <em>Sentrix / Research</em>,{" "}
                  <em>FastUMI</em>, and <em>Robotics</em> folders. Click any
                  card to read the full PDF and handwritten diagrams.
                </p>
              </div>
              <SectionSpotArt kind="writings" />
            </header>

            <div className="notes-toolbar">
              <div className="notes-pills" role="group" aria-label="Filter notes">
                {[
                  { id: "all", label: `All (${WRITING_ENTRIES.length})` },
                  { id: "sentrix", label: "Sentrix / Research" },
                  { id: "pdf", label: `Full PDFs (${totalPdfCount})` },
                  { id: "tactile", label: "Tactile" },
                  { id: "vla", label: "VLA & Policies" },
                  { id: "robotics", label: "UMI & Kinematics" },
                  { id: "diffusion", label: "Diffusion & RL" },
                ].map((pill) => (
                  <button
                    key={pill.id}
                    type="button"
                    className={`notes-pill ${filter === pill.id ? "is-active" : ""}`}
                    onClick={() => setFilter(pill.id)}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>

              <div className="notes-search">
                <label className="sr-only" htmlFor="notes-search-input">
                  Search research notes
                </label>
                <input
                  id="notes-search-input"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="search papers, UMI, tactile, VLA…"
                />
              </div>
            </div>

            {filteredNotes.length === 0 ? (
              <div className="tw sketch" style={{ marginBottom: 40 }}>
                <p className="tw__text">
                  No notes match <strong>{query}</strong>. Try clearing the
                  search or switching filters.
                </p>
              </div>
            ) : (
              <div className="notes-grid">
                {filteredNotes.map((entry) => (
                  <a
                    key={entry.slug}
                    className="note-card sketch"
                    href={`/notes?note=${encodeURIComponent(entry.slug)}`}
                    onClick={(e) => {
                      e.preventDefault();
                      selectNote(entry.slug);
                    }}
                  >
                    <div className="note-card__thumb">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={entry.image}
                        alt={entry.title}
                        loading="lazy"
                      />
                      <div className="note-card__badges">
                        <span className="note-card__badge">{entry.date}</span>
                        <span
                          className={`note-card__badge ${entry.pdfPages > 0 ? "note-card__badge--pdf" : ""}`}
                        >
                          {entry.pdfPages > 0
                            ? `${entry.pdfPages}-page PDF`
                            : `${entry.notePages}p handwritten`}
                        </span>
                      </div>
                    </div>

                    <div className="note-card__body">
                      <span className="note-card__folder">
                        {entry.folder} · {entry.topicLabel}
                      </span>
                      <h2 className="note-card__title">{entry.title}</h2>
                      <p className="note-card__summary">{entry.summary}</p>
                    </div>

                    <div className="tw__stats">
                      {entry.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="tw__tag">
                          {tag}
                        </span>
                      ))}
                      <span className="tw__open">
                        read <CobaltIcon name="arrow" />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </>
        )}
      </main>

      <footer className="sheet__foot">
        <Link className="pill-link" href="/">
          <CobaltIcon name="back" /> back to the robotic arm
        </Link>
      </footer>
    </div>
  );
}
