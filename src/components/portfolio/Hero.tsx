"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight, Github, Linkedin } from "lucide-react";
import { quickLinks, siteConfig, stackGroups, toolsOfTrade } from "@/data/portfolio";

export function Hero() {
  const [skillsOpen, setSkillsOpen] = useState(false);
  const [istTime, setIstTime] = useState("10:15 PM IST");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime("IST");
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="about" className="wrap about-hero">
      <div className="eyebrow-o">PHYSICAL AI · ROBOTICS · COMPUTER VISION · EDGE ML</div>

      <div className="hero-o">
        <div>
          <h1 className="hero-heading">
            Hey, I&apos;m Pranav<span className="hero-heading__dot">.</span>
          </h1>
          <p className="full-name">{siteConfig.name}</p>

          <div className="bio">
            <p>
              I&apos;m a researcher and engineer focused on <strong>Physical AI</strong>,{" "}
              <strong>tactile robotics</strong>, and <strong>edge computer vision</strong>,
              building multimodal hardware and visuotactile-action systems that work reliably on
              real hardware.
            </p>
            <p>
              I&apos;m currently Co-Founder &amp; CTO at <strong>Sentrix Robotics</strong>,
              Physical AI Research Fellow at <strong>MJAK Labs</strong>, and a Computer Science
              undergrad at <strong>VIT Chennai</strong>. Previously I shipped edge vision and AI
              systems at <strong>UrbanDienst</strong>, <strong>IIT Mandi</strong>, and{" "}
              <strong>Bonzai</strong>.
            </p>
            <p>
              I work across <strong>PyTorch, C/C++, Jetson Orin, and MemryX</strong>, and keep
              detailed handwritten paper breakdowns on VLA policies, diffusion control, and tactile
              scaling as I build.
            </p>
          </div>

          <div className="hero-socials">
            {quickLinks.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                {item.id === "github" && <Github size={15} className="social-icon--purple" />}
                {item.id === "linkedin" && <Linkedin size={15} className="social-icon--accent" />}
                {item.id === "x" && (
                  <span className="social-x-glyph" aria-hidden>
                    𝕏
                  </span>
                )}
                <span>{item.label}</span>
                <ArrowUpRight size={12} className="social-arrow" />
              </a>
            ))}
            <a
              href={siteConfig.resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <span>Resume PDF</span>
              <ArrowUpRight size={12} className="social-arrow" />
            </a>
          </div>
        </div>

        <aside className="profile-block">
          <div className="availability">
            <span className="live-dot" aria-hidden />
            <span>Building @ Sentrix · Chennai</span>
          </div>

          <div className="profile-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={siteConfig.portraitImage}
              alt={`Portrait of ${siteConfig.name}`}
              width={240}
              height={280}
            />
          </div>

          <div className="local-time">
            <span>{siteConfig.handle}</span>
            <span className="tabular-nums">{istTime}</span>
          </div>
        </aside>
      </div>

      {/* Tools of the Trade — 5-col grid + expandable full skills drawer */}
      <div className="skills-block">
        <div className="skills-eyebrow">TOOLS OF THE TRADE</div>

        <div className="tools-grid">
          {toolsOfTrade.map((tool) => (
            <a key={tool.name} href={tool.href} className="tool-card">
              <span
                className="tool-card__icon"
                style={{ color: tool.color, borderColor: `${tool.color}33`, background: `${tool.color}16` }}
                aria-hidden
              >
                {tool.glyph}
              </span>
              <span className="tool-card__text">
                <strong>{tool.name}</strong>
                <span>{tool.project}</span>
              </span>
            </a>
          ))}
        </div>

        <button
          type="button"
          className="skills-toggle"
          onClick={() => setSkillsOpen((v) => !v)}
          aria-expanded={skillsOpen}
        >
          <span>{skillsOpen ? "Hide all skills" : "View all skills"}</span>
          {skillsOpen ? <ArrowUp size={13} /> : <ArrowDown size={13} />}
        </button>

        {skillsOpen && (
          <div className="skills-drawer">
            {stackGroups.map((group) => (
              <div key={group.category} className="skill-group">
                <div className="skill-category">{group.category}</div>
                <div className="skill-pills">
                  {group.items.map((item) => (
                    <span key={item} className="skill-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
