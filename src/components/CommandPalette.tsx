"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { experience, projects } from "@/lib/portfolio-data";
import { featuredNotes, paperReadingLog } from "@/lib/research-notes-data";

type SearchEntry = {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  href: string;
  external?: boolean;
};

export function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const items = useMemo<SearchEntry[]>(() => {
    const pages: SearchEntry[] = [
      { id: "p-home", title: "Home — Field Notebook", subtitle: "Overview, tactile lab & notes", tag: "Page", href: "/" },
      { id: "p-notes", title: "Robot Learning & Paper Notes", subtitle: "Handwritten Samsung Notes & reading log", tag: "Page", href: "/notes" },
      { id: "p-xp", title: "Experience & Research", subtitle: "Sentrix Robotics, mjak.in, Bonzai, IIT Mandi", tag: "Page", href: "/experience" },
      { id: "p-proj", title: "Selected Projects", subtitle: "Edge vision, open-vocabulary perception & agents", tag: "Page", href: "/projects" },
      { id: "p-blog", title: "Blog / Lab Notes", subtitle: "Long-form essays and logs", tag: "Page", href: "/blog" },
      { id: "p-contact", title: "Contact", subtitle: "Send a message or find direct channels", tag: "Page", href: "/contact" },
    ];

    const notes: SearchEntry[] = featuredNotes.map((n) => ({
      id: `note-${n.id}`,
      title: n.title,
      subtitle: n.subtitle,
      tag: "Handwritten Note",
      href: `/notes?note=${n.id}`,
    }));

    const papers: SearchEntry[] = paperReadingLog
      .filter((p) => !p.noteId)
      .map((p, idx) => ({
        id: `paper-${idx}`,
        title: p.title,
        subtitle: p.subtitle,
        tag: p.kind,
        href: "/notes#reading-log",
      }));

    const projEntries: SearchEntry[] = projects.map((p) => ({
      id: `proj-${p.title}`,
      title: p.title,
      subtitle: `${p.metric} · ${p.tech.slice(0, 3).join(", ")}`,
      tag: "Project",
      href: p.githubHref ?? p.siteHref ?? "/projects",
      external: Boolean(p.githubHref || p.siteHref),
    }));

    const xpEntries: SearchEntry[] = experience.map((e) => ({
      id: `xp-${e.company}`,
      title: `${e.role} · ${e.company}`,
      subtitle: `${e.dates} · ${e.metric}`,
      tag: "Experience",
      href: "/experience",
    }));

    return [...notes, ...projEntries, ...xpEntries, ...papers, ...pages];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 10);
    return items
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.tag.toLowerCase().includes(q),
      )
      .slice(0, 12);
  }, [items, query]);

  useEffect(() => {
    if (!open) return;
    const raf = window.requestAnimationFrame(() => {
      setQuery("");
      setSelectedIndex(0);
      inputRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(raf);
  }, [open]);

  const navigate = (entry: SearchEntry) => {
    onClose();
    if (entry.external) {
      window.open(entry.href, "_blank", "noopener,noreferrer");
    } else {
      router.push(entry.href);
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((i) => Math.min(filtered.length - 1, i + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((i) => Math.max(0, i - 1));
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        navigate(filtered[selectedIndex]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  if (!open) return null;

  return (
    <div className="cmd-backdrop" role="dialog" aria-modal="true" aria-label="Quick search" onClick={onClose}>
      <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-input-row">
          <Search size={15} strokeWidth={1.8} style={{ color: "var(--dim)" }} aria-hidden />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Search notes (TacDiffusion, π₁, ACT), projects, experience..."
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            style={{ background: "none", border: 0, color: "var(--dim)", cursor: "pointer", padding: 2 }}
          >
            <X size={15} />
          </button>
        </div>

        <div className="cmd-results">
          {filtered.length === 0 ? (
            <div style={{ padding: "20px 12px", fontSize: "0.84rem", color: "var(--dim)" }}>
              No matching notes, projects, or pages for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`cmd-item${idx === selectedIndex ? " is-active" : ""}`}
                onMouseEnter={() => setSelectedIndex(idx)}
                onClick={() => navigate(item)}
              >
                <div style={{ minWidth: 0 }}>
                  <div className="cmd-item__title">{item.title}</div>
                  <div className="cmd-item__sub">{item.subtitle}</div>
                </div>
                <span className="cmd-item__tag">{item.tag}</span>
              </button>
            ))
          )}
        </div>

        <div className="cmd-foot">
          <span>↑↓ navigate · ↵ open</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
