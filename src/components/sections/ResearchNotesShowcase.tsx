"use client";

import { useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BookOpen, Maximize2, X } from "lucide-react";
import {
  featuredNotes,
  paperReadingLog,
  type HandwrittenNote,
  type NoteTopic,
} from "@/lib/research-notes-data";

type FilterValue = "all" | NoteTopic;

const TOPIC_FILTERS: { key: FilterValue; label: string }[] = [
  { key: "all", label: "All topics" },
  { key: "tactile", label: "Tactile" },
  { key: "vla", label: "VLA & Policies" },
  { key: "diffusion", label: "Diffusion & Math" },
  { key: "robotics", label: "Robotics Hacking" },
];

export function ResearchNotesShowcase({ compact = false }: { compact?: boolean }) {
  const searchParams = useSearchParams();
  const initialNoteParam = searchParams.get("note");
  const defaultId =
    initialNoteParam && featuredNotes.some((n) => n.id === initialNoteParam)
      ? initialNoteParam
      : compact
        ? "tacdiffusion"
        : featuredNotes[0].id;

  const [topic, setTopic] = useState<FilterValue>("all");
  const [selectedId, setSelectedId] = useState<string | null>(defaultId);
  const [zoomedNote, setZoomedNote] = useState<HandwrittenNote | null>(null);
  const spreadRef = useRef<HTMLDivElement>(null);

  const visibleNotes = useMemo(() => {
    const base = compact ? featuredNotes.slice(0, 4) : featuredNotes;
    if (topic === "all") return base;
    return base.filter((n) => n.topic === topic);
  }, [compact, topic]);

  const visibleLog = useMemo(() => {
    const base = topic === "all" ? paperReadingLog : paperReadingLog.filter((p) => p.topic === topic);
    return compact ? base.slice(0, 6) : base;
  }, [compact, topic]);

  const selectedNote = useMemo(
    () => featuredNotes.find((n) => n.id === selectedId) ?? null,
    [selectedId],
  );

  const openNote = (id: string) => {
    setSelectedId((prev) => (prev === id ? null : id));
    if (selectedId !== id) {
      window.requestAnimationFrame(() => {
        spreadRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }
  };

  return (
    <div>
      <p className="notes-shelf-intro">
        Real pages from my Samsung Notes — paper breakdowns, flow-matching derivations, and
        robot-learning architecture sketches. Click any page below to open the handwritten spread.
      </p>

      {!compact && (
        <div className="filter-bar" role="group" aria-label="Filter research notes by topic">
          {TOPIC_FILTERS.map((f) => {
            const count =
              f.key === "all"
                ? featuredNotes.length
                : featuredNotes.filter((n) => n.topic === f.key).length;
            return (
              <button
                key={f.key}
                type="button"
                className={`filter-pill${topic === f.key ? " is-active" : ""}`}
                onClick={() => setTopic(f.key)}
                aria-pressed={topic === f.key}
              >
                <span>{f.label}</span>
                <span className="filter-pill__count">{count}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="notes-grid">
        {visibleNotes.map((note) => {
          const isSelected = selectedId === note.id;
          return (
            <button
              key={note.id}
              type="button"
              onClick={() => openNote(note.id)}
              className={`note-card${isSelected ? " is-selected" : ""}`}
              aria-expanded={isSelected}
            >
              <div className="note-card__thumb">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={note.image} alt={`Handwritten note: ${note.title}`} loading="lazy" />
              </div>

              <div className="note-card__body">
                <div className="note-card__meta">
                  <span className="note-card__topic">{note.topicLabel}</span>
                  <span>{note.date}</span>
                </div>
                <h3 className="note-card__title">{note.title}</h3>
                <p className="note-card__sub">{note.subtitle}</p>
                <span className="note-card__open-hint">
                  <BookOpen size={11} strokeWidth={1.8} aria-hidden />
                  <span>{isSelected ? "Spread open" : "Inspect handwritten page"}</span>
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Inline Open Notebook Spread (inspired by Rakshit's interactive open-book spread) */}
      {selectedNote && (
        <div ref={spreadRef} className="note-spread" aria-label={`Opened note: ${selectedNote.title}`}>
          <div className="note-spread__bar">
            <span>
              Samsung Notes · {selectedNote.source} · {selectedNote.date}
            </span>
            <div style={{ display: "flex", gap: 6 }}>
              <button
                type="button"
                className="note-spread__close"
                onClick={() => setZoomedNote(selectedNote)}
              >
                <Maximize2 size={11} />
                <span>Zoom scan</span>
              </button>
              <button
                type="button"
                className="note-spread__close"
                onClick={() => setSelectedId(null)}
              >
                <X size={11} />
                <span>Close spread</span>
              </button>
            </div>
          </div>

          <div className="note-spread__pages">
            <div
              className={`note-spread__scan${
                selectedNote.paperTone === "light" ? " note-spread__scan--light" : ""
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedNote.image}
                alt={`Original handwritten Samsung Notes page for ${selectedNote.title}`}
                onClick={() => setZoomedNote(selectedNote)}
              />
              <div className="note-spread__scan-cap">
                <span>Original S-Pen / Samsung Notes page</span>
                <span>Click to zoom</span>
              </div>
            </div>

            <div className="note-spread__notes">
              <div>
                <span className="eyebrow label--accent">{selectedNote.topicLabel}</span>
                <h3 style={{ marginTop: 4 }}>{selectedNote.title}</h3>
              </div>

              <p className="note-spread__summary">{selectedNote.summary}</p>

              <ul className="note-spread__list">
                {selectedNote.takeaways.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>

              <div className="note-spread__tags">
                {selectedNote.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Paper & Course Reading Log */}
      <div id="reading-log" className="paper-log">
        <div className="paper-log__head">
          <span className="eyebrow">
            Annotated Paper &amp; Course Log ({paperReadingLog.length} tracked)
          </span>
          <span className="eyebrow">From Samsung Notes</span>
        </div>

        <div className="paper-log__rows">
          {visibleLog.map((item) => (
            <div key={item.title} className="paper-log__row">
              <span className="paper-log__date">{item.date}</span>
              <div>
                <span className="paper-log__title">{item.title}</span>{" "}
                <span className="paper-log__sub">— {item.subtitle}</span>
              </div>
              {item.noteId ? (
                <button
                  type="button"
                  className="paper-log__pill paper-log__pill--note"
                  onClick={() => openNote(item.noteId!)}
                >
                  Open scan ↗
                </button>
              ) : (
                <span className="paper-log__pill">{item.topicLabel}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {zoomedNote && (
        <div
          className="note-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Full scan of ${zoomedNote.title}`}
          onClick={() => setZoomedNote(null)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={zoomedNote.image} alt={`Full handwritten note: ${zoomedNote.title}`} />
        </div>
      )}
    </div>
  );
}
