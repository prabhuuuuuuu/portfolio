"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Menu, Search, X } from "lucide-react";
import { ThemeToggle, useTheme } from "@/components/ThemeProvider";
import { navLinks, projectItems, siteConfig } from "@/data/portfolio";
import { featuredNotes } from "@/lib/research-notes-data";

type Waypoint = {
  minMeters: number;
  label: string;
};

const WAYPOINTS: Waypoint[] = [
  { minMeters: 3320, label: "SUMMIT" },
  { minMeters: 2820, label: "CAMP III" },
  { minMeters: 2280, label: "CAMP II" },
  { minMeters: 1700, label: "CAMP I" },
  { minMeters: 1500, label: "TRAILHEAD" },
];

type PaletteItem = {
  id: string;
  group: string;
  title: string;
  meta: string;
  action: () => void;
};

export function Header() {
  const router = useRouter();
  const { toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [altitude, setAltitude] = useState(1500);
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const waypoint = useMemo(() => {
    for (const wp of WAYPOINTS) {
      if (altitude >= wp.minMeters) return wp.label;
    }
    return "TRAILHEAD";
  }, [altitude]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.max(0, Math.min(1, y / maxScroll));
      setAltitude(Math.round(1500 + pct * (3520 - 1500)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openPalette = useCallback(() => {
    setQuery("");
    setActiveIdx(0);
    setPaletteOpen(true);
    window.requestAnimationFrame(() => inputRef.current?.focus());
  }, []);

  const closePalette = useCallback(() => {
    setPaletteOpen(false);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (paletteOpen) closePalette();
        else openPalette();
      } else if (e.key === "Escape" && paletteOpen) {
        closePalette();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [paletteOpen, openPalette, closePalette]);

  const copyEmail = useCallback(() => {
    navigator.clipboard?.writeText(siteConfig.email).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }, []);

  const items: PaletteItem[] = useMemo(() => {
    const go = (href: string, external = false) => {
      closePalette();
      if (external) {
        window.open(href, "_blank", "noopener,noreferrer");
      } else {
        router.push(href);
      }
    };

    return [
      { id: "sec-about", group: "Navigate", title: "About", meta: "Trailhead", action: () => go("/#about") },
      { id: "sec-exp", group: "Navigate", title: "Experience & Activity", meta: "Camp I", action: () => go("/#experience") },
      { id: "sec-work", group: "Navigate", title: "Selected Work", meta: "Camp II", action: () => go("/#work") },
      { id: "sec-writing", group: "Navigate", title: "Writing & Samsung Notes", meta: "Camp III", action: () => go("/#writing") },
      { id: "sec-contact", group: "Navigate", title: "Contact / Summit Log", meta: "Summit", action: () => go("/#contact") },
      { id: "sec-notes", group: "Pages", title: "All Robot Learning Notes", meta: "/notes", action: () => go("/notes") },
      { id: "sec-resume", group: "Pages", title: "Open Resume PDF", meta: "PDF", action: () => go(siteConfig.resumeHref, true) },
      ...projectItems.map((p) => ({
        id: `proj-${p.slug}`,
        group: "Selected Work",
        title: p.title,
        meta: p.metric,
        action: () => go(p.href, true),
      })),
      ...featuredNotes.slice(0, 5).map((n) => ({
        id: `note-${n.id}`,
        group: "Notes",
        title: n.title.replace(" — ", ": "),
        meta: n.date,
        action: () => go(`/notes?note=${n.id}`),
      })),
      {
        id: "act-email",
        group: "Actions",
        title: copied ? "Email copied!" : "Copy email address",
        meta: siteConfig.email,
        action: () => {
          copyEmail();
          closePalette();
        },
      },
      {
        id: "act-theme",
        group: "Actions",
        title: "Toggle Dark / Light theme",
        meta: "Theme",
        action: () => {
          toggleTheme();
          closePalette();
        },
      },
    ];
  }, [closePalette, router, copyEmail, copied, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (it) =>
        it.title.toLowerCase().includes(q) ||
        it.group.toLowerCase().includes(q) ||
        it.meta.toLowerCase().includes(q),
    );
  }, [items, query]);

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter" && filtered[activeIdx]) {
      e.preventDefault();
      filtered[activeIdx].action();
    }
  };

  return (
    <>
      <header id="top-bar" className={`top-bar${scrolled ? " scrolled" : ""}`}>
        <div className="wrap top">
          <Link href="/" className="mark" aria-label={`${siteConfig.name} Home`}>
            <svg width="30" height="28" viewBox="0 0 30 28" fill="none" aria-hidden>
              <path
                d="M7 24 V5 H18.5 C22.5 5 24.5 7.5 24.5 11 C24.5 14.5 22.5 17 18.5 17 H7"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
              <path
                className="mark-inner"
                d="M11.5 24 V9.5 H17.5 C19.5 9.5 20.5 10.6 20.5 12 C20.5 13.4 19.5 14.5 17.5 14.5 H11.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="square"
              />
            </svg>
            <span className="mark-word">
              {siteConfig.shortName}
              <span className="mark-dot">.</span>
            </span>
          </Link>

          <nav className="main-nav" aria-label="Main">
            {navLinks.map((item) => (
              <Link key={item.label} href={item.href} className="main-nav__link">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="top-actions">
            <div className="alt-readout" aria-label={`Current elevation ${altitude} meters, ${waypoint}`}>
              <svg width="14" height="11" viewBox="0 0 14 11" fill="none" aria-hidden>
                <path d="M1 10 L6.5 1.5 L12.5 10 Z" fill="var(--accent)" />
              </svg>
              <span className="alt-meters">{altitude.toLocaleString()} m</span>
              <span className="alt-sep" aria-hidden />
              <span className="alt-wp">{waypoint}</span>
            </div>

            <button type="button" className="kbtn" onClick={openPalette} aria-label="Open command search">
              <span>Search</span>
              <kbd>Ctrl K</kbd>
            </button>

            <ThemeToggle />

            <button
              type="button"
              className="menu-toggle"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="wrap">
            <nav className="mobile-menu" aria-label="Mobile Navigation">
              {navLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="mobile-menu__link"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={siteConfig.resumeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-menu__link"
                onClick={() => setMenuOpen(false)}
              >
                Resume <ArrowUpRight size={13} />
              </a>
            </nav>
          </div>
        )}
      </header>

      {paletteOpen && (
        <div
          className="palette-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          onClick={(e) => {
            if (e.target === e.currentTarget) closePalette();
          }}
        >
          <div className="palette">
            <div className="palette-head">
              <Search size={15} className="palette-icon" aria-hidden />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIdx(0);
                }}
                onKeyDown={onInputKeyDown}
                placeholder="Jump to a section, project, note, or action..."
                className="palette-input"
              />
              <button type="button" className="palette-esc" onClick={closePalette}>
                ESC
              </button>
            </div>

            <div className="palette-list" role="listbox">
              {filtered.length === 0 ? (
                <div className="palette-empty">No matching trail markers found.</div>
              ) : (
                filtered.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={idx === activeIdx}
                    className={`palette-row${idx === activeIdx ? " is-active" : ""}`}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={item.action}
                  >
                    <span className="palette-row__left">
                      <span className="palette-row__group">{item.group}</span>
                      <span className="palette-row__title">{item.title}</span>
                    </span>
                    <span className="palette-row__meta">
                      {item.id === "act-email" && copied ? <Check size={12} /> : null}
                      {item.id === "act-email" && !copied ? <Copy size={12} /> : null}
                      {item.meta}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
