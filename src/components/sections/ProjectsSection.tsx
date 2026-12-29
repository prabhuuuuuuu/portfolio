"use client";

import { useMemo, useState } from "react";
import { projects, type Project } from "@/lib/portfolio-data";
import { ProjectCard } from "@/components/ProjectCard";

type FilterKey = "all" | "vision" | "systems";

function isVisionProject(p: Project) {
  const hay = `${p.eyebrow} ${p.tech.join(" ")}`.toLowerCase();
  return (
    hay.includes("vision") ||
    hay.includes("perception") ||
    hay.includes("robotics") ||
    hay.includes("edge")
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterKey>("all");

  const counts = useMemo(() => {
    const vision = projects.filter(isVisionProject).length;
    return {
      all: projects.length,
      vision,
      systems: projects.length - vision,
    };
  }, []);

  const visibleProjects = useMemo(() => {
    if (filter === "all") return projects;
    if (filter === "vision") return projects.filter(isVisionProject);
    return projects.filter((p) => !isVisionProject(p));
  }, [filter]);

  const filters: { key: FilterKey; label: string; count: number }[] = [
    { key: "all", label: "All works", count: counts.all },
    { key: "vision", label: "Vision & Robotics", count: counts.vision },
    { key: "systems", label: "AI & Systems", count: counts.systems },
  ];

  return (
    <section id="projects" className="sheet-section">
      <div className="band-head band-head--first">
        <div className="band-head__left">
          <h1>Selected Works</h1>
          <span className="band-head__num">{projects.length} PROJECTS</span>
        </div>
        <span className="eyebrow">Edge · Perception · Agents</span>
      </div>

      <div className="band-body">
        <p className="notes-shelf-intro">
          Edge vision pipelines, open-vocabulary perception, signal models, and multi-agent tools
          built to run reliably on constrained hardware.
        </p>

        <div className="filter-bar" role="group" aria-label="Filter projects by domain">
          {filters.map((item) => (
            <button
              key={item.key}
              type="button"
              className={`filter-pill${filter === item.key ? " is-active" : ""}`}
              onClick={() => setFilter(item.key)}
              aria-pressed={filter === item.key}
            >
              <span>{item.label}</span>
              <span className="filter-pill__count">{item.count}</span>
            </button>
          ))}
        </div>

        <div className="project-list">
          {visibleProjects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
