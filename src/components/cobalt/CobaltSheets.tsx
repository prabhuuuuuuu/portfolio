"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import {
  EDUCATION,
  EXPERIENCE_CARDS,
  JOURNEY_STOPS,
  MENU_ITEMS,
  OWNER,
  PUBLICATION,
  READING_LOG,
  SHELF_BOOKS,
  SHOWCASE_PROJECTS,
  STACK_GROUPS,
  WRITING_ENTRIES,
  type SectionId,
} from "@/data/cobalt-portfolio";
import {
  BookshelfBackdropArt,
  CobaltIcon,
  JourneyStopArt,
  LabGuideArt,
  MiniArmMark,
  SectionSpotArt,
} from "./CobaltArt";
import { NoteReaderView } from "./NoteReaderView";

export type SheetRoute =
  | { section: SectionId; slug?: string }
  | null;

type Props = {
  route: SheetRoute;
  originPoint: { x: number; y: number } | null;
  onNavigate: (hash: string) => void;
  onClose: () => void;
};

/* ---------- Sub-views inside the Paper Sheet ---------- */

function ExperienceView() {
  return (
    <>
      <header className="sec-head">
        <h1 className="sec-title" data-sheet-title tabIndex={-1}>
          experience
        </h1>
        <p className="sec-lede">
          Tactile robotics hardware, physical AI research, quantized edge
          vision, and scalable ML infrastructure, plus published work and
          academic foundations.
        </p>
        <SectionSpotArt kind="experience" />
      </header>

      {/* Featured Publication Banner */}
      <div className="tw-cell" style={{ marginBottom: 30 }}>
        <article className="tw sketch">
          <div className="tw__article">
            <span className="tw__article-k">Published Paper · {PUBLICATION.venue}</span>
            <h2 className="tw__article-t">{PUBLICATION.title}</h2>
            <p className="tw__article-p">{PUBLICATION.summary}</p>
          </div>
          <div className="tw__stats">
            <span className="tw__tag">92.0% accuracy</span>
            <span className="tw__tag">YOLOv8 + Mask2Former</span>
            <span className="tw__tag">Edge-ready</span>
            <a
              className="tw__open"
              href={PUBLICATION.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              ACM Digital Library <CobaltIcon name="arrow" />
            </a>
          </div>
        </article>
      </div>

      {/* 2-Column Masonry of Research & Engineering Roles */}
      <div className="tw-grid">
        {EXPERIENCE_CARDS.map((exp) => (
          <div key={exp.id} className="tw-cell">
            <article className="tw sketch">
              <div className="tw__head">
                <div className="tw__who">
                  <h2 className="tw__name">{exp.organization}</h2>
                  <span className="tw__handle">
                    {exp.role} · {exp.location}
                  </span>
                </div>
                <span className={`tw__date ${exp.current ? "tw__date--live" : ""}`}>
                  {exp.period}
                </span>
              </div>

              <ul className="tw__bullets">
                {exp.bullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>

              <div className="tw__stats">
                {exp.tags.map((tag) => (
                  <span key={tag} className="tw__tag">
                    {tag}
                  </span>
                ))}
                {exp.href && exp.linkLabel ? (
                  <a
                    className="tw__open"
                    href={exp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {exp.linkLabel} <CobaltIcon name="arrow" />
                  </a>
                ) : null}
              </div>
            </article>
          </div>
        ))}
      </div>

      {/* Education */}
      <h2 className="exp-subhead">education</h2>
      <div className="exp-edu-grid">
        {EDUCATION.map((edu) => (
          <div key={edu.institution} className="tw sketch">
            <div className="tw__who">
              <strong className="tw__name" style={{ fontSize: "1.25rem" }}>
                {edu.institution}
              </strong>
              <span className="tw__handle">{edu.degree}</span>
            </div>
            <div className="tw__stats">
              <span className="tw__tag">{edu.period}</span>
              <span className="tw__tag">{edu.score}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Technical Stack */}
      <h2 className="exp-subhead">technical stack</h2>
      <div className="exp-stack-grid">
        {STACK_GROUPS.map((group) => (
          <div key={group.title} className="tw sketch">
            <h3 className="tw__name" style={{ fontSize: "1.25rem" }}>
              {group.title}
            </h3>
            <div className="tw__stats" style={{ borderTop: "none", paddingTop: 0 }}>
              {group.items.map((item) => (
                <span key={item} className="tw__tag">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function ProjectsView() {
  const [activeId, setActiveId] = useState(SHOWCASE_PROJECTS[0].id);
  const active =
    SHOWCASE_PROJECTS.find((p) => p.id === activeId) ?? SHOWCASE_PROJECTS[0];

  return (
    <>
      <header className="sec-head sec-head--compact">
        <h1 className="sec-title" data-sheet-title tabIndex={-1}>
          projects
        </h1>
        <p className="sec-lede">
          Edge-native VLAs, prompt-driven segmentation, clinical vision, and
          autonomous systems. Pick any build below to inspect without endless
          scrolling.
        </p>
        <SectionSpotArt kind="projects" />
      </header>

      {/* Quick Selector Strip — all 7 builds visible immediately */}
      <div className="pj-selector" role="tablist" aria-label="Select a project">
        {SHOWCASE_PROJECTS.map((project) => {
          const isOn = project.id === active.id;
          return (
            <button
              key={project.id}
              type="button"
              role="tab"
              aria-selected={isOn}
              className={`pj-pill ${isOn ? "is-active" : ""}`}
              onClick={() => setActiveId(project.id)}
            >
              <span className="pj-pill__num">{project.numeral}</span>
              <span>{project.name}</span>
            </button>
          );
        })}
      </div>

      {/* Focused Master Spotlight (above the fold) */}
      <section className="pj-spotlight sketch" aria-live="polite">
        <div className="pj-spotlight__info">
          <div className="pj-spotlight__top">
            <span className="pj__num">{active.numeral}</span>
            <span className="pj__stars">
              <CobaltIcon name="cpu" />
              <b>{active.badge}</b>
            </span>
            <span className="tw__date">{active.year}</span>
          </div>

          <h2 className="pj__name">{active.name}</h2>
          <p className="pj__line">{active.oneLiner}</p>

          <div className="pj-spotlight__arch">
            <span className="pj__launch-k">{active.cardCaption}</span>
            <strong>{active.cardTitle}</strong>
            <p>{active.cardBody}</p>
          </div>

          <div className="tw__stats">
            {active.tags.map((t) => (
              <span key={t} className="tw__tag">
                {t}
              </span>
            ))}
            {active.href && active.linkLabel ? (
              <a
                className="tw__open"
                href={active.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {active.linkLabel} <CobaltIcon name="arrow" />
              </a>
            ) : null}
          </div>
        </div>

        <div className="pj-spotlight__visual">
          {active.image ? (
            <div className="pj-duotone">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={active.image} alt={active.name} />
            </div>
          ) : (
            <div className="pj-duotone pj-duotone--schematic">
              <SectionSpotArt kind="projects" />
              <span className="pj-duotone__label">{active.badge}</span>
            </div>
          )}
        </div>
      </section>

      {/* Compact 3-Column Overview Grid — scannable at a glance */}
      <div className="pj-mini-grid">
        {SHOWCASE_PROJECTS.map((project) => {
          const isOn = project.id === active.id;
          return (
            <button
              key={project.id}
              type="button"
              className={`pj-mini sketch ${isOn ? "is-active" : ""}`}
              onClick={() => setActiveId(project.id)}
            >
              {project.image ? (
                <div className="pj-mini__thumb">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={project.image} alt={project.name} loading="lazy" />
                </div>
              ) : null}
              <div className="pj-mini__head">
                <span className="pj-mini__num">{project.numeral}</span>
                <span className="pj-mini__metric">{project.badge}</span>
              </div>
              <h3 className="pj-mini__title">{project.name}</h3>
              <p className="pj-mini__desc">{project.oneLiner}</p>
            </button>
          );
        })}
      </div>
    </>
  );
}

function WritingsView({
  slug,
  onNavigate,
}: {
  slug?: string;
  onNavigate: (hash: string) => void;
}) {
  const [topicFilter, setTopicFilter] = useState<string>("all");

  const activeNote = useMemo(
    () => (slug ? WRITING_ENTRIES.find((w) => w.slug === slug) : undefined),
    [slug],
  );

  if (activeNote) {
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
        backLabel="all writings"
        backHref="#writings"
        onBack={() => onNavigate("#writings")}
        onSelectSlug={(s) => onNavigate(`#writings/${s}`)}
        getHrefForSlug={(s) => `#writings/${s}`}
      />
    );
  }

  const filtered = WRITING_ENTRIES.filter((entry) => {
    if (topicFilter === "all") return true;
    if (topicFilter === "handwritten") return entry.galleryImages.length > 0 || !entry.pdfPath;
    if (topicFilter === "pdf") return Boolean(entry.pdfPath);
    return entry.topic === topicFilter;
  });

  const years = Array.from(new Set(filtered.map((w) => w.year)));

  return (
    <>
      <header className="sec-head">
        <h1 className="sec-title" data-sheet-title tabIndex={-1}>
          writings
        </h1>
        <p className="sec-lede">
          notes i made while studying various research papers and courses,
          will keep this one updated · last updated Dec 29, 2026.{" "}
          <a className="ink-link" href="/notes">
            visual grid <CobaltIcon name="arrow" />
          </a>
        </p>
        <SectionSpotArt kind="writings" />
      </header>

      <div className="notes-pills" style={{ marginBottom: 24 }}>
        {[
          { id: "all", label: `All (${WRITING_ENTRIES.length})` },
          {
            id: "handwritten",
            label: `Rich Sheets & Diagrams (${WRITING_ENTRIES.filter((w) => w.galleryImages.length > 0 || !w.pdfPath).length})`,
          },
          { id: "tactile", label: "Tactile" },
          { id: "vla", label: "VLA & Policies" },
          { id: "robotics", label: "UMI & Kinematics" },
          { id: "diffusion", label: "Diffusion & RL" },
          { id: "pdf", label: `With Full PDF (${WRITING_ENTRIES.filter((w) => w.pdfPath).length})` },
        ].map((pill) => (
          <button
            key={pill.id}
            type="button"
            className={`notes-pill ${topicFilter === pill.id ? "is-active" : ""}`}
            onClick={() => setTopicFilter(pill.id)}
          >
            {pill.label}
          </button>
        ))}
      </div>

      {years.map((year) => (
        <section key={year} className="wr-newyear">
          <span className="wr-year">{year}</span>
          <ul className="wr-list">
            {filtered
              .filter((w) => w.year === year)
              .map((entry) => {
                const sheetCount =
                  (entry.coverImage ? 1 : 0) + entry.galleryImages.length;
                return (
                  <li key={entry.slug}>
                    <a
                      className="wr-item wr-item--thumb"
                      href={`#writings/${entry.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`#writings/${entry.slug}`);
                      }}
                    >
                      <span className="wr-thumb">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={entry.image}
                          alt={entry.title}
                          loading="lazy"
                        />
                      </span>
                      <span className="wr-main">
                        <span className="wr-meta-inline">
                          {entry.date} · {entry.folder}
                        </span>
                        <span className="wr-title">{entry.title}</span>
                        <span className="wr-excerpt">{entry.summary}</span>
                      </span>
                      <span className="wr-min">
                        <span className="wr-src">
                          {sheetCount} {sheetCount === 1 ? "sheet" : "sheets"}
                        </span>
                        {entry.pdfPages > 0 ? (
                          <span className="wr-pdf-sub">
                            +{entry.pdfPages}p pdf
                          </span>
                        ) : null}
                      </span>
                    </a>
                  </li>
                );
              })}
          </ul>
        </section>
      ))}
    </>
  );
}

function JourneyView({
  scrollElRef,
}: {
  scrollElRef: React.RefObject<HTMLDivElement | null>;
}) {
  const jrRef = useRef<HTMLDivElement | null>(null);
  const [openWhy, setOpenWhy] = useState<string | null>(null);
  const [reachedIds, setReachedIds] = useState<Record<string, boolean>>({});
  const [endReached, setEndReached] = useState(false);

  useEffect(() => {
    const scroller = scrollElRef.current;
    const jr = jrRef.current;
    if (!scroller || !jr) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const scrollerRect = scroller.getBoundingClientRect();
      const jrRect = jr.getBoundingClientRect();
      const ratio = window.innerWidth <= 759 ? 0.85 : 0.72;
      const triggerY = scrollerRect.top + scrollerRect.height * ratio;
      const total = Math.max(1, jrRect.height - 220);
      const progress = Math.max(0.18, Math.min(1, (triggerY - jrRect.top) / total));
      jr.style.setProperty("--drawn", progress.toFixed(4));

      const nextReached: Record<string, boolean> = {};
      jr.querySelectorAll<HTMLElement>("[data-stop-id]").forEach((el) => {
        const id = el.dataset.stopId;
        if (!id) return;
        const r = el.getBoundingClientRect();
        if (r.top + r.height * 0.45 <= triggerY) {
          nextReached[id] = true;
        }
      });
      setReachedIds(nextReached);

      const endEl = jr.querySelector<HTMLElement>(".jr__end");
      if (endEl) {
        const er = endEl.getBoundingClientRect();
        if (er.top <= scrollerRect.bottom - 60) {
          setEndReached(true);
        }
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    scroller.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      scroller.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [scrollElRef]);

  return (
    <>
      <header className="sec-head sec-head--bare">
        <h1 className="sec-title" data-sheet-title tabIndex={-1}>
          journey
        </h1>
        <p className="sec-lede">
          From Karad to Chennai, the Himalayas, edge silicon, and building
          tactile robotics from scratch.
        </p>
      </header>

      <div ref={jrRef} className="jr">
        <div className="jr__line" aria-hidden="true">
          <svg viewBox="0 0 44 1000" preserveAspectRatio="none">
            <path d="M22 0 C 32 110, 12 220, 24 330 C 34 450, 10 560, 22 680 C 34 790, 14 900, 22 1000" />
          </svg>
        </div>

        <ol className="jr__list">
          {JOURNEY_STOPS.map((stop, index) => {
            const isRight = index % 2 === 1;
            const isBubbleOpen = openWhy === stop.id;
            return (
              <li
                key={stop.id}
                className={isRight ? "jr__item--r" : undefined}
              >
                {stop.why && stop.whyPrompt ? (
                  <div
                    className={`jr__move ${isBubbleOpen ? "is-open" : ""}`}
                    onMouseEnter={() => setOpenWhy(stop.id)}
                    onMouseLeave={() => setOpenWhy((prev) => (prev === stop.id ? null : prev))}
                  >
                    <button
                      type="button"
                      className="jr__why"
                      aria-expanded={isBubbleOpen}
                      onClick={() =>
                        setOpenWhy((prev) => (prev === stop.id ? null : stop.id))
                      }
                    >
                      {stop.whyPrompt}
                    </button>
                    <p className="jr__bubble sketch">{stop.why}</p>
                  </div>
                ) : null}

                <div
                  data-stop-id={stop.id}
                  className={`jr__stop ${reachedIds[stop.id] ? "is-reached" : ""}`}
                >
                  <JourneyStopArt kind={stop.artKey} />
                  <span className="jr__dot" aria-hidden="true" />
                  <div className="jr__text">
                    <span className="jr__n">{stop.numeral}</span>
                    <h2 className="jr__place">{stop.place}</h2>
                    <p className="jr__what">{stop.what}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <div className={`jr__end ${endReached ? "is-reached" : ""}`}>
          <svg className="jr__curl" viewBox="0 0 160 150" aria-hidden="true">
            <path
              pathLength={1}
              d="M80 0 C 80 42, 62 66, 74 88 C 86 110, 114 96, 102 76 C 92 60, 72 72, 78 96 C 82 114, 80 124, 80 136"
            />
            <circle className="jr__curl-dot" cx="80" cy="140" r="8" />
          </svg>
          <p className="jr__end-text">
            <span className="jr__end-now">still being drawn</span>
            <span className="jr__end-sub">building robots that can feel</span>
          </p>
        </div>
      </div>
    </>
  );
}

function RecsView({ onNavigate }: { onNavigate: (hash: string) => void }) {
  const [pickedId, setPickedId] = useState(SHELF_BOOKS[0].id);
  const picked = SHELF_BOOKS.find((b) => b.id === pickedId) ?? SHELF_BOOKS[0];

  const scrollToBlock = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <header className="sec-head">
        <h1 className="sec-title" data-sheet-title tabIndex={-1}>
          recs
        </h1>
        <p className="sec-lede">
          Papers, textbooks, and hardware benches I keep coming back to when
          building tactile manipulators and generalist robot policies.
        </p>
        <SectionSpotArt kind="recs" />
      </header>

      <div className="rec-tabs">
        <button
          type="button"
          className="rec-tab"
          onClick={() => scrollToBlock("rec-shelf")}
        >
          Papers &amp; Books
        </button>
        <button
          type="button"
          className="rec-tab"
          onClick={() => scrollToBlock("rec-bench")}
        >
          Hardware Bench
        </button>
        <button
          type="button"
          className="rec-tab"
          onClick={() => scrollToBlock("rec-log")}
        >
          Reading Log ({READING_LOG.length})
        </button>
      </div>

      {/* Interactive Bookshelf */}
      <section id="rec-shelf" className="rec-block">
        <h2 className="rec-h">off my shelf</h2>
        <div className="shelf">
          <BookshelfBackdropArt />
          <ul className="shelf__books" role="listbox" aria-label="Recommended books and papers">
            {SHELF_BOOKS.map((book) => {
              const isPicked = book.id === picked.id;
              return (
                <li
                  key={book.id}
                  className="shelf__slot"
                  style={
                    {
                      "--h": `${book.h}%`,
                      "--w": book.w,
                    } as React.CSSProperties
                  }
                >
                  <button
                    type="button"
                    className={`book book--${book.style} ${isPicked ? "is-picked" : ""}`}
                    aria-pressed={isPicked}
                    onClick={() => setPickedId(book.id)}
                  >
                    <span className="book__title">{book.title}</span>
                    <span className="book__author">{book.shortAuthor}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="book-card sketch" aria-live="polite">
          <p className="book-card__t">{picked.title}</p>
          <p className="book-card__a">{picked.author}</p>
          <p className="book-card__n">{picked.note}</p>
          {picked.noteSlug ? (
            <div style={{ marginTop: 6 }}>
              <a
                className="ink-link"
                href={`#writings/${picked.noteSlug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`#writings/${picked.noteSlug}`);
                }}
              >
                read my handwritten note <CobaltIcon name="arrow" />
              </a>
            </div>
          ) : null}
        </div>
      </section>

      {/* Two side-by-side sketched guide cards (mirrors SF & Tokyo cards) */}
      <section id="rec-bench" className="rec-cities">
        <a
          className="city sketch"
          href="#projects"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("#projects");
          }}
        >
          <LabGuideArt kind="bench" />
          <span className="city__name">Hardware Bench</span>
          <span className="city__blurb">
            Jetson Orin 16GB, MemryX edge accelerators, ESP32-C6 motor bridges,
            wrist cameras, and Sentrix tactile UMI gloves: the kit behind my
            edge-native robotics stack.
          </span>
          <span className="city__go">
            see the builds <CobaltIcon name="arrow" />
          </span>
        </a>

        <a
          id="rec-log"
          className="city sketch"
          href="/notes"
        >
          <LabGuideArt kind="papers" />
          <span className="city__name">Paper Archive</span>
          <span className="city__blurb">
            {READING_LOG.length} tracked papers &amp; courses across VLAs (π₁,
            OpenVLA, MolmoAct), tactile scaling (TouchScale, ManiWAV,
            TacDiffusion), and flow matching.
          </span>
          <span className="city__go">
            open full notebook <CobaltIcon name="arrow" />
          </span>
        </a>
      </section>
    </>
  );
}

/* ---------- Main Iris Sheet Shell ---------- */

export function CobaltSheets({
  route,
  originPoint,
  onNavigate,
  onClose,
}: Props) {
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const tabsRef = useRef<HTMLElement | null>(null);
  const [renderedRoute, setRenderedRoute] = useState<SheetRoute>(route);
  const wasOpenRef = useRef(false);

  if (route && route !== renderedRoute) {
    setRenderedRoute(route);
  }

  // Keep active section tab centered/visible on narrow screens
  useEffect(() => {
    if (!renderedRoute?.section) return;
    const raf = window.requestAnimationFrame(() => {
      const activeTab = tabsRef.current?.querySelector<HTMLElement>(".tab.is-on");
      activeTab?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    });
    return () => window.cancelAnimationFrame(raf);
  }, [renderedRoute?.section]);

  // Sync renderedRoute and run GSAP clip-path circle iris open/close
  useEffect(() => {
    const sheet = sheetRef.current;
    if (!sheet) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const getOrigin = () => {
      if (originPoint) return originPoint;
      return {
        x: window.innerWidth * 0.25,
        y: window.innerHeight * 0.45,
      };
    };

    const maxRadius = (pt: { x: number; y: number }) => {
      const dx = Math.max(pt.x, window.innerWidth - pt.x);
      const dy = Math.max(pt.y, window.innerHeight - pt.y);
      return Math.ceil(Math.hypot(dx, dy)) + 24;
    };

    if (route) {
      document.documentElement.classList.add("sheet-open");

      if (scrollRef.current) {
        scrollRef.current.scrollTop = 0;
      }

      if (!wasOpenRef.current) {
        wasOpenRef.current = true;
        const pt = getOrigin();
        const rMax = maxRadius(pt);

        gsap.killTweensOf(sheet);
        if (reducedMotion) {
          gsap.set(sheet, {
            visibility: "visible",
            opacity: 1,
            clipPath: "none",
          });
        } else {
          gsap.fromTo(
            sheet,
            {
              visibility: "visible",
              opacity: 1,
              clipPath: `circle(0px at ${pt.x}px ${pt.y}px)`,
            },
            {
              clipPath: `circle(${rMax}px at ${pt.x}px ${pt.y}px)`,
              duration: 0.62,
              ease: "power3.inOut",
              onComplete: () => {
                gsap.set(sheet, { clipPath: "none" });
                sheet.querySelector<HTMLElement>("[data-sheet-title]")?.focus();
              },
            },
          );
        }
      }
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      document.documentElement.classList.remove("sheet-open");
      const pt = getOrigin();
      const rMax = maxRadius(pt);

      gsap.killTweensOf(sheet);
      if (reducedMotion) {
        gsap.set(sheet, { visibility: "hidden", opacity: 0, clipPath: "none" });
        window.requestAnimationFrame(() => setRenderedRoute(null));
      } else {
        gsap.fromTo(
          sheet,
          {
            clipPath: `circle(${rMax}px at ${pt.x}px ${pt.y}px)`,
          },
          {
            clipPath: `circle(0px at ${pt.x}px ${pt.y}px)`,
            duration: 0.48,
            ease: "power3.inOut",
            onComplete: () => {
              gsap.set(sheet, { visibility: "hidden", opacity: 0, clipPath: "none" });
              setRenderedRoute(null);
            },
          },
        );
      }
    }
  }, [route, originPoint]);

  // Escape key closes sheet
  useEffect(() => {
    if (!route) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [route, onClose]);

  // Cleanup sheet-open class on unmount
  useEffect(() => {
    return () => {
      document.documentElement.classList.remove("sheet-open");
    };
  }, []);

  const currentSection = renderedRoute?.section;

  return (
    <div
      ref={sheetRef}
      className="sheet"
      role="dialog"
      aria-modal="true"
      aria-hidden={!route}
    >
      <div className="sheet__grain" aria-hidden="true" />
      <div ref={scrollRef} className="sheet__scroll">
        {renderedRoute ? (
          <>
            <header className="sheet__bar">
              <button
                type="button"
                className="sheet__home"
                onClick={onClose}
                aria-label="Back to robotic arm"
              >
                <MiniArmMark />
                <span>{OWNER.name}</span>
              </button>

              <nav ref={tabsRef} className="tabs" aria-label="Sections">
                {MENU_ITEMS.map((item) => {
                  const isOn = currentSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`tab ${isOn ? "is-on" : ""}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`#${item.id}`);
                      }}
                    >
                      <span className="tab__pool" aria-hidden="true">
                        <svg viewBox="0 0 120 44" preserveAspectRatio="none">
                          <path
                            d="M10 22 C 8 8, 30 3, 60 3 C 92 3, 114 8, 112 22 C 110 36, 90 41, 60 41 C 30 41, 12 36, 10 22 Z"
                            filter="url(#rough)"
                          />
                        </svg>
                      </span>
                      <span className="tab__label">{item.label}</span>
                    </a>
                  );
                })}
              </nav>

              <button
                type="button"
                className="sheet__close"
                onClick={onClose}
                aria-label="Close"
              >
                <CobaltIcon name="x" />
              </button>
            </header>

            <div className="sheet__body">
              {renderedRoute.section === "experience" && <ExperienceView />}
              {renderedRoute.section === "projects" && <ProjectsView />}
              {renderedRoute.section === "writings" && (
                <WritingsView
                  slug={renderedRoute.slug}
                  onNavigate={onNavigate}
                />
              )}
              {renderedRoute.section === "journey" && (
                <JourneyView scrollElRef={scrollRef} />
              )}
              {renderedRoute.section === "recs" && (
                <RecsView onNavigate={onNavigate} />
              )}
            </div>

            <footer className="sheet__foot">
              <button type="button" className="pill-link" onClick={onClose}>
                <CobaltIcon name="back" /> back to the arm
              </button>
            </footer>
          </>
        ) : null}
      </div>
    </div>
  );
}
