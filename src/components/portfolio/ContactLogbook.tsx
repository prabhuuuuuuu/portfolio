"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, FileText, Github, Linkedin, Mail } from "lucide-react";
import { quickLinks, siteConfig } from "@/data/portfolio";
import { TopoSection } from "@/components/portfolio/TrailElements";

export function ContactLogbook() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);

  const todayLabel = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date());

  const copyEmail = () => {
    navigator.clipboard?.writeText(siteConfig.email).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && data.ok) {
        setStatus("sent");
        setFeedback("Signed the log! I'll reply soon.");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
        setFeedback(data.error || `Couldn't send via server. Email me directly at ${siteConfig.email}.`);
      }
    } catch {
      setStatus("error");
      setFeedback(`Network error. Reach me directly at ${siteConfig.email}.`);
    }
  };

  return (
    <TopoSection id="contact" className="wrap contact-section">
      <div className="contact-grid">
        {/* Left copy + FIND ME ONLINE + AROUND HERE */}
        <div className="contact-copy">
          <h2 className="section-title">Get in touch</h2>
          <p className="contact-desc">
            Always happy to talk about tactile robotics, dexterous manipulation, Physical AI
            research collaborations, or edge ML systems.
          </p>

          <div className="contact-label">FIND ME ONLINE</div>
          <div className="icon-squares">
            <button
              type="button"
              onClick={copyEmail}
              className="sq-btn"
              aria-label={`Copy email ${siteConfig.email}`}
              title={copied ? "Copied email!" : `Copy ${siteConfig.email}`}
            >
              {copied ? <Check size={16} /> : <Mail size={16} />}
            </button>

            {quickLinks.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="sq-btn"
                aria-label={item.label}
                title={item.label}
              >
                {item.id === "github" && <Github size={16} />}
                {item.id === "linkedin" && <Linkedin size={16} />}
                {item.id === "x" && <span className="sq-x">𝕏</span>}
              </a>
            ))}

            <a
              href={siteConfig.resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="sq-btn"
              aria-label="Resume PDF"
              title="Open Resume PDF"
            >
              <FileText size={16} />
            </a>
          </div>

          <button type="button" onClick={copyEmail} className="copy-email-inline">
            {copied ? <Check size={12} /> : <Copy size={12} />}
            <span>{copied ? "Copied pranavprashantshewale@gmail.com" : siteConfig.email}</span>
          </button>

          <div className="contact-label contact-label--spaced">BASE CAMP</div>
          <div className="counter-card">
            <span className="counter-card__eyebrow">CURRENTLY BASED IN</span>
            <strong className="counter-card__val">Chennai</strong>
            <span className="counter-card__sub">VIT Chennai · Sentrix Robotics</span>
          </div>
        </div>

        {/* Right Summit Logbook Form */}
        <form className="logbook" onSubmit={onSubmit}>
          <div className="log-head">
            <span>SUMMIT LOG</span>
            <span>3,520 m · {todayLabel}</span>
          </div>

          <div className="log-row">
            <label className="log-field">
              <span>NAME</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
              />
            </label>

            <label className="log-field">
              <span>EMAIL</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
              />
            </label>
          </div>

          <label className="log-field log-field--msg">
            <span>MESSAGE</span>
            <textarea
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write a note about robotics, research, or a project idea..."
            />
          </label>

          <button type="submit" className="log-submit" disabled={status === "sending"}>
            <span>{status === "sending" ? "Signing the log..." : "Sign the log"}</span>
            <ArrowUpRight size={15} />
          </button>

          {feedback && (
            <p className={`log-feedback${status === "error" ? " is-error" : " is-ok"}`}>
              {feedback}
            </p>
          )}
        </form>
      </div>
    </TopoSection>
  );
}
