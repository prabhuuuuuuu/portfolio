"use client";

import { useEffect, useState } from "react";

export type RailSection = {
  id: string;
  label: string;
};

const HOME_SECTIONS: RailSection[] = [
  { id: "intro", label: "Intro" },
  { id: "lab-bench", label: "Lab Bench" },
  { id: "notes", label: "Paper Notes" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "connect", label: "Contact" },
];

export function SectionRail() {
  const [activeId, setActiveId] = useState<string>("intro");

  useEffect(() => {
    const els = HOME_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-18% 0px -58% 0px", threshold: 0.01 },
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveId(id);
    }
  };

  return (
    <nav className="section-rail" aria-label="On this page">
      {HOME_SECTIONS.map((sec) => {
        const active = activeId === sec.id;
        return (
          <button
            key={sec.id}
            type="button"
            onClick={() => jumpTo(sec.id)}
            className={`section-rail__item${active ? " is-active" : ""}`}
            aria-current={active ? "location" : undefined}
          >
            <span className="section-rail__tick" aria-hidden />
            <span className="section-rail__label">{sec.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
