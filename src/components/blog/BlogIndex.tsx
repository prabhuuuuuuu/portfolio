"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { categoryKey, formatDateShort } from "@/lib/blog/format";
import type { BlogPostMeta } from "@/lib/blog/types";

export function BlogIndex({ posts }: { posts: BlogPostMeta[] }) {
  const [active, setActive] = useState("all");

  const categories = useMemo(() => {
    const map = new Map<string, { key: string; label: string; count: number }>();
    for (const post of posts) {
      const key = categoryKey(post.category);
      const existing = map.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(key, { key, label: post.category, count: 1 });
      }
    }
    return Array.from(map.values()).sort((a, b) => a.label.localeCompare(b.label));
  }, [posts]);

  const filtered = useMemo(
    () =>
      active === "all"
        ? posts
        : posts.filter((post) => categoryKey(post.category) === active),
    [active, posts],
  );

  return (
    <section className="sheet-section">
      <div className="band-head band-head--first">
        <div className="band-head__left">
          <h1>Notes from the Lab</h1>
          <span className="band-head__num">WRITING</span>
        </div>
        <a href="/feed.xml" className="band-head__link">
          <span>RSS</span>
          <ArrowUpRight size={13} />
        </a>
      </div>

      <div className="band-body">
        <p className="notes-shelf-intro">
          Long-form research essays, engineering logs, and things I am still trying to understand.
          Looking for handwritten paper breakdowns? Visit{" "}
          <Link href="/notes" className="hero-inline-link">
            Robot Learning Notes
          </Link>
          .
        </p>

        {posts.length === 0 ? (
          <div className="blog-empty">
            <span className="eyebrow label--accent">Notebook warming up</span>
            <h2>First long-form essays are in the works.</h2>
            <p>
              In the meantime, you can flip through my handwritten Samsung Notes on π₁,
              TacDiffusion, TouchScale, ACT, OpenVLA, and MIT 6.S184 Flow Matching.
            </p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 4 }}>
              <Link href="/notes" className="btn btn--primary">
                <span>Browse handwritten paper notes</span>
                <ArrowRight size={14} />
              </Link>
              <a href="/feed.xml" className="btn">
                <span>RSS feed</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        ) : (
          <>
            <div className="filter-bar" role="group" aria-label="Filter posts by topic">
              <button
                type="button"
                className={`filter-pill${active === "all" ? " is-active" : ""}`}
                onClick={() => setActive("all")}
                aria-pressed={active === "all"}
              >
                <span>All</span>
                <span className="filter-pill__count">{posts.length}</span>
              </button>
              {categories.map((category) => (
                <button
                  key={category.key}
                  type="button"
                  className={`filter-pill${active === category.key ? " is-active" : ""}`}
                  onClick={() => setActive(category.key)}
                  aria-pressed={active === category.key}
                >
                  <span>{category.label}</span>
                  <span className="filter-pill__count">{category.count}</span>
                </button>
              ))}
            </div>

            <div className="blog-list">
              {filtered.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="blog-row"
                  aria-label={`Read ${post.title}`}
                >
                  <div className="blog-row__meta">
                    <time className="blog-row__date" dateTime={post.date}>
                      {formatDateShort(post.date)}
                    </time>
                    <span className="blog-row__category">{post.category}</span>
                  </div>

                  <div className="blog-row__copy">
                    <h2>{post.title}</h2>
                    <p>{post.excerpt}</p>
                    {post.tags.length ? (
                      <ul className="blog-row__tags" aria-label="Tags">
                        {post.tags.slice(0, 4).map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>

                  <div className="blog-row__side">
                    <span className="blog-row__read">{post.readingTime} min</span>
                    <ArrowUpRight className="blog-row__arrow" size={14} />
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
