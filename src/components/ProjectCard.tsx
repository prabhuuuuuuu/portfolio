"use client";

import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/portfolio-data";
import { ProjectDiagram } from "@/components/graphics/ProjectDiagrams";

type Props = {
  project: Project;
  index: number;
};

export function ProjectCard({ project }: Props) {
  return (
    <article className="project-card">
      <div className="project-card__diagram" aria-hidden>
        <ProjectDiagram title={project.title} />
      </div>

      <div className="project-card__content">
        <header className="project-card__head">
          <h3 className="project-card__title">{project.title}</h3>
          <span className="project-card__metric">{project.metric}</span>
        </header>

        <p className="project-card__copy">
          {project.problem} <strong>{project.outcome}</strong>
        </p>

        <footer className="project-card__foot">
          <span>{project.tech.join(" | ")}</span>
          <div className="project-card__links">
            {project.githubHref && (
              <a href={project.githubHref} target="_blank" rel="noreferrer">
                <span>Code</span>
                <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden />
              </a>
            )}
            {project.siteHref && (
              <a href={project.siteHref} target="_blank" rel="noreferrer">
                <span>Live</span>
                <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden />
              </a>
            )}
            {!project.githubHref && !project.siteHref && <span>Edge prototype</span>}
          </div>
        </footer>
      </div>
    </article>
  );
}
