"use client";

import Link from "next/link";
import { quickLinks, siteConfig } from "@/data/portfolio";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="wrap site-foot">
      <div className="foot-grid">
        <div className="foot-col">
          <div className="foot-head">SITE</div>
          <Link href="/#about">About</Link>
          <Link href="/#experience">Experience</Link>
          <Link href="/#work">Work</Link>
          <Link href="/projects">All projects</Link>
          <Link href="/notes">Robot learning notes</Link>
          <Link href="/#contact">Contact</Link>
        </div>

        <div className="foot-col">
          <div className="foot-head">ELSEWHERE</div>
          {quickLinks.map((item) => (
            <a key={item.id} href={item.href} target="_blank" rel="noopener noreferrer">
              {item.label} ↗
            </a>
          ))}
          <a href={siteConfig.resumeHref} target="_blank" rel="noopener noreferrer">
            Resume PDF ↗
          </a>
        </div>

        <div className="foot-col">
          <div className="foot-head">FOLLOW ALONG</div>
          <Link href="/blog">Blog</Link>
          <a href="/feed.xml">RSS feed</a>
          <a href="/sitemap.xml">Sitemap</a>
          <a href={`mailto:${siteConfig.email}`}>Email</a>
        </div>
      </div>

      <div className="foot-bar">
        <span>
          © {new Date().getFullYear()} {siteConfig.shortName} · {siteConfig.handle}
        </span>
        <div className="foot-bar__right">
          <span>Press Ctrl K to get around</span>
          <button type="button" onClick={scrollToTop} className="back-top-btn">
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
