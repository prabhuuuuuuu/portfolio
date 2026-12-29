"use client";

import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { contactEmail, experience, projects } from "@/lib/portfolio-data";
import { featuredNotes, paperReadingLog } from "@/lib/research-notes-data";
import type { BlogPostMeta } from "@/lib/blog/types";
import { formatDateShort } from "@/lib/blog/format";
import { durationMonths, formatDuration, nowMonth } from "@/lib/experience-dates";
import { HeroSection } from "@/components/sections/HeroSection";
import { LabBenchWidget } from "@/components/sections/LabBenchWidget";
import { ResearchNotesShowcase } from "@/components/sections/ResearchNotesShowcase";
import { ProjectCard } from "@/components/ProjectCard";

export function HomeOverview({ latestPosts }: { latestPosts: BlogPostMeta[] }) {
  const recentExperience = experience.slice(0, 4);
  const featuredProjects = projects.slice(0, 3);
  const now = nowMonth();

  return (
    <div>
      <HeroSection />

      {/* 01 · Interactive Robot Learning Lab Bench */}
      <section id="lab-bench" className="sheet-section">
        <div className="band-head">
          <div className="band-head__left">
            <h2>Robot Learning &amp; Control Stack</h2>
            <span className="band-head__num">01 / LAB BENCH</span>
          </div>
          <span className="eyebrow">Interactive</span>
        </div>
        <div className="band-body">
          <LabBenchWidget />
        </div>
      </section>

      {/* 02 · Handwritten Samsung Notes & Research Paper Shelf */}
      <section id="notes" className="sheet-section">
        <div className="band-head">
          <div className="band-head__left">
            <h2>Paper Notes &amp; Robot Hacking</h2>
            <span className="band-head__num">
              02 / {featuredNotes.length} SCANS · {paperReadingLog.length} PAPERS
            </span>
          </div>
          <Link href="/notes" className="band-head__link">
            <span>All notes</span>
            <ArrowRight size={13} />
          </Link>
        </div>
        <div className="band-body">
          <Suspense fallback={<div className="eyebrow">Loading notes…</div>}>
            <ResearchNotesShowcase compact />
          </Suspense>
        </div>
      </section>

      {/* 03 · Experience Snapshot */}
      <section id="experience" className="sheet-section">
        <div className="band-head">
          <div className="band-head__left">
            <h2>Experience</h2>
            <span className="band-head__num">03 / TIMELINE</span>
          </div>
          <Link href="/experience" className="band-head__link">
            <span>Full timeline</span>
            <ArrowRight size={13} />
          </Link>
        </div>
        <div className="band-body">
          <div className="xp-list">
            {recentExperience.map((item) => {
              const current = !item.end;
              const dur = formatDuration(durationMonths(item, now));
              return (
                <article key={`${item.company}-${item.role}`} className="xp-row">
                  <div className="xp-row__left">
                    <span className="xp-row__dates">
                      {current && <span className="live-dot" aria-hidden />}
                      {item.dates}
                    </span>
                    <span className="xp-row__dur">{dur}</span>
                  </div>

                  <div>
                    <div className="xp-row__top">
                      <h3 className="xp-row__role">
                        {item.role} · <span className="xp-row__company">{item.company}</span>
                      </h3>
                      <span className="xp-row__metric">{item.metric}</span>
                    </div>

                    <ul className="xp-row__bullets">
                      {item.bullets.map((b, idx) => (
                        <li key={idx}>{b}</li>
                      ))}
                    </ul>

                    <div className="xp-row__foot">
                      <span>{item.tags.join(" | ")}</span>
                      <div className="xp-row__links">
                        {item.siteHref && (
                          <a href={item.siteHref} target="_blank" rel="noreferrer">
                            <span>{item.siteLabel ?? "Site"}</span>
                            <ArrowUpRight size={12} />
                          </a>
                        )}
                        {item.paperHref && (
                          <a href={item.paperHref} target="_blank" rel="noreferrer">
                            <span>{item.paperLabel ?? "Paper"}</span>
                            <ArrowUpRight size={12} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 04 · Selected Projects */}
      <section id="projects" className="sheet-section">
        <div className="band-head">
          <div className="band-head__left">
            <h2>Selected Work</h2>
            <span className="band-head__num">04 / {projects.length} PROJECTS</span>
          </div>
          <Link href="/projects" className="band-head__link">
            <span>All {projects.length} projects</span>
            <ArrowRight size={13} />
          </Link>
        </div>
        <div className="band-body">
          <div className="project-list">
            {featuredProjects.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Optional · Published Blog Posts */}
      {latestPosts.length > 0 && (
        <section className="sheet-section">
          <div className="band-head">
            <div className="band-head__left">
              <h2>Writing</h2>
              <span className="band-head__num">LONG-FORM</span>
            </div>
            <Link href="/blog" className="band-head__link">
              <span>All posts</span>
              <ArrowRight size={13} />
            </Link>
          </div>
          <div className="band-body">
            <div className="paper-log__rows">
              {latestPosts.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="paper-log__row">
                  <span className="paper-log__date">{formatDateShort(post.date)}</span>
                  <div>
                    <span className="paper-log__title">{post.title}</span>{" "}
                    <span className="paper-log__sub">— {post.excerpt}</span>
                  </div>
                  <span className="paper-log__pill">{post.readingTime} min</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 05 · Get in Touch */}
      <section id="connect" className="sheet-section">
        <div className="band-head">
          <div className="band-head__left">
            <h2>Get in Touch</h2>
            <span className="band-head__num">05 / CONTACT</span>
          </div>
          <Link href="/contact" className="band-head__link">
            <span>Contact form</span>
            <ArrowRight size={13} />
          </Link>
        </div>
        <div className="band-body" style={{ display: "grid", gap: 14 }}>
          <p className="hero-bio" style={{ margin: 0 }}>
            Always glad to chat about tactile sensing, sim-to-real robot learning, VLA hacking,
            or research collaborations. Drop a note directly or use the contact form.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <a href={`mailto:${contactEmail}`} className="btn btn--primary">
              <Mail size={14} strokeWidth={1.8} />
              <span>{contactEmail}</span>
            </a>
            <Link href="/contact" className="btn">
              <span>Write a message</span>
              <ArrowRight size={14} />
            </Link>
            <Link href="/notes" className="btn btn--ghost">
              <span>Browse Samsung Notes archive</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
