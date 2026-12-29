"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FileText, Mail, Search } from "lucide-react";
import { contactEmail, socials } from "@/lib/portfolio-data";
import { TactileBanner } from "@/components/graphics/TactileBanner";

export function HeroSection() {
  const openSearch = () => {
    window.dispatchEvent(new Event("open-command-palette"));
  };

  return (
    <section id="intro" className="sheet-section">
      <TactileBanner />

      <div className="hero-intro-block">
        <div className="hero-avatar-row">
          <div className="hero-avatar">
            <Image
              src="/images/hero.png"
              alt="Hand-drawn portrait of Pranav Shewale"
              width={140}
              height={140}
              className="hero-avatar__img"
              priority
            />
          </div>

          <div className="hero-live-pill">
            <span className="live-dot" aria-hidden />
            <span>Co-Founder &amp; CTO · Sentrix Robotics</span>
          </div>
        </div>

        <h1 className="hero-name">
          Pranav Prashant Shewale<span className="hero-name__period">.</span>
        </h1>
        <p className="hero-role">
          Physical AI Researcher · Research Fellow at mjak.in · BTech CS, VIT Chennai
        </p>

        <p className="hero-bio">
          I work on how intelligence gets a body —{" "}
          <strong>tactile sensing</strong>, <strong>sim-to-real reinforcement learning</strong>,
          and quantized <strong>edge perception</strong> for robots that act in the real world,
          not just describe it.
        </p>
        <p className="hero-bio">
          Right now I&apos;m building tactile data pipelines at{" "}
          <a
            href="https://sentrixrobotics.com"
            target="_blank"
            rel="noreferrer"
            className="hero-inline-link"
          >
            Sentrix Robotics
          </a>
          , hacking on VLAs and flow-matching policies, and keeping an open archive of my{" "}
          <Link href="/notes" className="hero-inline-link">
            handwritten robot learning &amp; paper notes
          </Link>
          .
        </p>

        <div className="hero-actions">
          <a href={`mailto:${contactEmail}`} className="btn btn--primary">
            <Mail size={14} strokeWidth={1.8} />
            <span>Send an email</span>
          </a>

          <a
            href="/pranav-prashant-shewale-resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="btn"
          >
            <FileText size={14} strokeWidth={1.8} />
            <span>Resume</span>
          </a>

          {socials
            .filter((s) => s.id !== "email")
            .map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="btn btn--ghost"
              >
                <span>{s.label}</span>
                <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden />
              </a>
            ))}
        </div>

        <button type="button" onClick={openSearch} className="hero-search-bar">
          <span className="hero-search-bar__left">
            <Search size={14} strokeWidth={1.8} aria-hidden />
            <span>Search my handwritten paper notes, projects, or experience…</span>
          </span>
          <kbd style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--dim)" }}>
            Ctrl K
          </kbd>
        </button>
      </div>
    </section>
  );
}
