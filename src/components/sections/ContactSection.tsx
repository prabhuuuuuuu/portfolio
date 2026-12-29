"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import { socials } from "@/lib/portfolio-data";

export function ContactSection() {
  const [contactStatus, setContactStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [contactMessage, setContactMessage] = useState("");

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setContactStatus("sending");
    setContactMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
          company: formData.get("company"),
        }),
      });

      const payload = (await response.json().catch(() => null)) as { error?: string } | null;

      if (!response.ok) {
        throw new Error(payload?.error ?? "Message could not be sent.");
      }

      form.reset();
      setContactStatus("success");
      setContactMessage("Message sent — I'll get back to you soon.");
    } catch (error) {
      setContactStatus("error");
      setContactMessage(error instanceof Error ? error.message : "Message could not be sent.");
    }
  };

  return (
    <section id="contact" className="sheet-section">
      <div className="band-head band-head--first">
        <div className="band-head__left">
          <h1>Get in Touch</h1>
          <span className="band-head__num">CONTACT</span>
        </div>
        <span className="eyebrow">Chennai · IST</span>
      </div>

      <div className="band-body">
        <p className="notes-shelf-intro">
          Interested in tactile sensing, physical AI, sim-to-real robotics, or research
          collaborations? Sign the guestbook below or reach out directly.
        </p>

        <div className="contact-grid">
          <form onSubmit={handleContactSubmit} style={{ display: "grid", gap: 16 }}>
            <div className="field">
              <label htmlFor="contact-name">Your name</label>
              <input id="contact-name" name="name" type="text" placeholder="Jane Doe" required />
            </div>

            <div className="field">
              <label htmlFor="contact-email">Email address</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="jane@example.com"
                required
              />
            </div>

            <input
              aria-hidden="true"
              tabIndex={-1}
              name="company"
              type="text"
              autoComplete="off"
              className="hidden"
            />

            <div className="field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Tell me about what you're building or researching..."
                rows={4}
                required
              />
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14 }}>
              <button
                type="submit"
                disabled={contactStatus === "sending"}
                className="btn btn--primary"
                style={{ opacity: contactStatus === "sending" ? 0.65 : 1 }}
              >
                <Send size={13} strokeWidth={1.8} aria-hidden />
                <span>{contactStatus === "sending" ? "Sending..." : "Send message"}</span>
              </button>

              {contactMessage ? (
                <p
                  role="status"
                  style={{
                    margin: 0,
                    fontSize: "0.84rem",
                    color: contactStatus === "error" ? "#c9443e" : "var(--sage)",
                  }}
                >
                  {contactMessage}
                </p>
              ) : null}
            </div>
          </form>

          <div style={{ display: "grid", gap: 10 }}>
            <span className="eyebrow">Direct channels</span>
            <ul className="socials">
              {socials.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.href}
                    target={s.external ? "_blank" : undefined}
                    rel={s.external ? "noreferrer" : undefined}
                  >
                    <em>{s.glyph}</em>
                    <span style={{ overflowWrap: "anywhere" }}>{s.label}</span>
                    <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
