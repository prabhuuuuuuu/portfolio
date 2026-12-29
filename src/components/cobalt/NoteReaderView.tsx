"use client";

import React, { useState } from "react";
import type { WritingEntry } from "@/data/cobalt-portfolio";
import { CobaltIcon } from "./CobaltArt";

type Props = {
  note: WritingEntry;
  older: WritingEntry | null;
  newer: WritingEntry | null;
  backLabel: string;
  backHref: string;
  onBack: () => void;
  onSelectSlug: (slug: string) => void;
  getHrefForSlug: (slug: string) => string;
};

export function NoteReaderView({
  note,
  older,
  newer,
  backLabel,
  backHref,
  onBack,
  onSelectSlug,
  getHrefForSlug,
}: Props) {
  const hasPdf = Boolean(note.pdfPath);
  // Handwritten cover & diagrams are primary; full PDF is one click away
  const [viewMode, setViewMode] = useState<"sheets" | "pdf">("sheets");

  // Deduplicated list of handwritten cover + pasted Samsung Notes sheets/diagrams
  const sheetImages: { src: string; caption: string }[] = [];
  if (note.coverImage) {
    sheetImages.push({
      src: note.coverImage,
      caption: `Samsung Notes handwritten sheet (${note.folder})`,
    });
  }
  note.galleryImages.forEach((src, idx) => {
    sheetImages.push({
      src,
      caption: `Embedded diagram / derivation page ${idx + 1} (${note.title})`,
    });
  });

  return (
    <article className="reader reader--wide">
      <a
        className="pill-link"
        href={backHref}
        onClick={(e) => {
          e.preventDefault();
          onBack();
        }}
      >
        <CobaltIcon name="back" /> {backLabel}
      </a>

      <header className="reader__head">
        <div className="reader__date">
          {note.date} · {note.folder} · {note.topicLabel}
          {note.pdfPages > 0 ? ` · ${sheetImages.length} note sheets & ${note.pdfPages}-page PDF` : ` · ${note.notePages} handwritten pages`}
        </div>
        <h1 className="reader__title" data-sheet-title tabIndex={-1}>
          {note.title}
        </h1>
      </header>

      <div className="prose" style={{ maxWidth: "74ch" }}>
        <p>
          <strong>{note.subtitle}.</strong> {note.summary}
        </p>
      </div>

      {/* Mode Switcher: Handwritten Cover & Diagrams primary, Full PDF secondary */}
      <div className="reader__tabs">
        <div className="reader__tab-group" role="tablist" aria-label="Note view mode">
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === "sheets"}
            className={`notes-pill ${viewMode === "sheets" ? "is-active" : ""}`}
            onClick={() => setViewMode("sheets")}
          >
            Handwritten Cover &amp; Diagrams ({sheetImages.length})
          </button>
          {hasPdf ? (
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "pdf"}
              className={`notes-pill ${viewMode === "pdf" ? "is-active" : ""}`}
              onClick={() => setViewMode("pdf")}
            >
              Full PDF ({note.pdfPages} pages)
            </button>
          ) : null}
        </div>

        {note.pdfPath ? (
          <div className="reader__pdf-actions">
            <a
              className="ink-link"
              href={note.pdfPath}
              target="_blank"
              rel="noopener noreferrer"
            >
              open full PDF <CobaltIcon name="arrow" />
            </a>
            <a
              className="ct-copy"
              href={note.pdfPath}
              download={`${note.slug}.pdf`}
            >
              download ({note.pdfMb} MB)
            </a>
          </div>
        ) : null}
      </div>

      {/* Primary View: Handwritten Cover + All Pasted Note Diagrams */}
      {viewMode === "sheets" && sheetImages.length > 0 ? (
        <div className="note-gallery">
          {sheetImages.map((img, i) => (
            <figure key={img.src + i}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.src} alt={img.caption} loading={i === 0 ? "eager" : "lazy"} />
              <figcaption>{img.caption}</figcaption>
            </figure>
          ))}
        </div>
      ) : null}

      {/* Secondary View: Full Multi-Page Embedded PDF Reader */}
      {hasPdf && viewMode === "pdf" && note.pdfPath ? (
        <div className="pdf-viewer-wrap">
          <iframe
            className="pdf-viewer-frame"
            src={`${note.pdfPath}#view=FitH`}
            title={`${note.title} full PDF`}
          />
        </div>
      ) : null}

      {/* Key Takeaways & Tags */}
      <div className="prose" style={{ maxWidth: "74ch" }}>
        <h2>Key takeaways</h2>
        <ul>
          {note.takeaways.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>

        <div className="tw__stats" style={{ marginTop: 24 }}>
          {note.tags.map((tag) => (
            <span key={tag} className="tw__tag">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <footer className="reader__foot">
        <nav className="reader__nav" aria-label="More writings">
          {older ? (
            <a
              className="reader__next"
              href={getHrefForSlug(older.slug)}
              onClick={(e) => {
                e.preventDefault();
                onSelectSlug(older.slug);
              }}
            >
              <span className="reader__next-k">← older</span>
              <span className="reader__next-t">{older.title}</span>
            </a>
          ) : (
            <span />
          )}
          {newer ? (
            <a
              className="reader__next reader__next--r"
              href={getHrefForSlug(newer.slug)}
              onClick={(e) => {
                e.preventDefault();
                onSelectSlug(newer.slug);
              }}
            >
              <span className="reader__next-k">newer →</span>
              <span className="reader__next-t">{newer.title}</span>
            </a>
          ) : (
            <span />
          )}
        </nav>
      </footer>
    </article>
  );
}
