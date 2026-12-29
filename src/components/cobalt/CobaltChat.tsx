"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  CHAT_FAQS,
  EXPERIENCE_CARDS,
  OWNER,
  PUBLICATION,
  SHOWCASE_PROJECTS,
  STACK_GROUPS,
  WRITING_ENTRIES,
} from "@/data/cobalt-portfolio";

type ChatRef = {
  href: string;
  label: string;
};

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  refs?: ChatRef[];
};

type Props = {
  onNavigate: (hash: string) => void;
};

/** Instant, zero-key local knowledge engine over Pranav's real resume, projects, and notes */
function answerQuestion(question: string): { text: string; refs: ChatRef[] } {
  const q = question.toLowerCase();

  if (q.includes("arm") || q.includes("dof") || q.includes("lamp") || q.includes("robot") && q.includes("site")) {
    return {
      text: "The hero replaces the classic desk lamp with a **6+1 DoF articulated robotic arm** (J1 base turret yaw, J2 shoulder pitch, J3 elbow pitch, J4 forearm roll, J5 wrist pitch, J6 tool flange roll, plus a **+1 DoF parallel-jaw tactile gripper** with a top-mounted optical light).\n\nMoving your cursor drives a real-time damped-spring kinematic chain and aims the 4-cone stippled light beam directly at it. Clicking pinches the tactile gripper jaws and triggers a wrist nod before expanding any paper sheet. You can also click the arm itself to make it wave!",
      refs: [{ href: "#projects", label: "see robotics projects" }],
    };
  }

  if (q.includes("sentrix") || q.includes("tactile") || q.includes("umi") || q.includes("glove")) {
    const sentrix = EXPERIENCE_CARDS[0];
    return {
      text: `At **${sentrix.organization}** (where I'm ${sentrix.role}), we're tackling robotic tactile blindness from the hardware up:\n- ${sentrix.bullets[0]}\n- ${sentrix.bullets[1]}\n\nYou can check us out at https://sentrixrobotics.com.`,
      refs: [
        { href: "#experience", label: "experience" },
        { href: "#writings/touchscale", label: "TouchScale note" },
        { href: "#writings/tacdiffusion", label: "TacDiffusion note" },
      ],
    };
  }

  if (q.includes("lbyr") || q.includes("look before") || q.includes("retry") || q.includes("jetson") || q.includes("vla")) {
    const lbyr = SHOWCASE_PROJECTS[0];
    return {
      text: `**${lbyr.name}** (${lbyr.badge}) is my edge-native VLA manipulation stack:\n- Runs **Qwen2.5-VL-3B** locally on Jetson Orin 16GB for natural-language planning paired with deterministic IK over an **ESP32-C6** bridge.\n- Uses an asynchronous **Moondream2** visual critic on a wrist-mounted camera to verify grasps at FSM checkpoints and trigger bounded re-grasps (+15% closure, up to 2 retries) or safe aborts.`,
      refs: [
        { href: "#projects", label: "projects" },
        { href: "#writings/openvla", label: "OpenVLA & π₀ note" },
      ],
    };
  }

  if (q.includes("icvgip") || q.includes("paper") || q.includes("publish") || q.includes("tongue") || q.includes("iit mandi")) {
    return {
      text: `I co-authored **${PUBLICATION.title}**, published at **${PUBLICATION.venue}** (from my AI + Robotics internship at IIT Mandi).\n\n${PUBLICATION.summary} At IIT Mandi I also built a PPO bipedal locomotion policy reaching 85% multi-terrain success.`,
      refs: [
        { href: "#experience", label: "experience & publication" },
        { href: "#projects", label: "TongueSight project" },
      ],
    };
  }

  if (q.includes("stack") || q.includes("hardware") || q.includes("skill") || q.includes("memryx") || q.includes("edge")) {
    const summary = STACK_GROUPS.map(
      (g) => `- **${g.title}:** ${g.items.join(", ")}`,
    ).join("\n");
    return {
      text: `Here is the hardware & ML stack I work with daily:\n${summary}`,
      refs: [
        { href: "#experience", label: "full experience" },
        { href: "#recs", label: "hardware bench & shelf" },
      ],
    };
  }

  if (q.includes("resume") || q.includes("résumé") || q.includes("cv") || q.includes("reach") || q.includes("contact") || q.includes("email")) {
    return {
      text: `You can reach me directly at **${OWNER.email}**, on X (**@prnvprshnt**), GitHub (**prabhuuuuuuu**), or grab my PDF résumé using the icons right below my name on the hero screen.`,
      refs: [
        { href: "#experience", label: "experience & stack" },
        { href: "#projects", label: "projects" },
      ],
    };
  }

  if (q.includes("drywall") || q.includes("clipseg") || q.includes("colddraft") || q.includes("project")) {
    const list = SHOWCASE_PROJECTS.slice(0, 4)
      .map((p) => `- **${p.name}** (${p.badge}): ${p.oneLiner}`)
      .join("\n");
    return {
      text: `A few flagship builds:\n${list}`,
      refs: [{ href: "#projects", label: "view all projects" }],
    };
  }

  if (q.includes("note") || q.includes("writing") || q.includes("read") || q.includes("book") || q.includes("pi1") || q.includes("flow")) {
    const matching = WRITING_ENTRIES.filter((w) => {
      const hay = `${w.title} ${w.subtitle} ${w.summary} ${w.tags.join(" ")}`.toLowerCase();
      return q.split(/\s+/).some((tok) => tok.length > 2 && hay.includes(tok));
    }).slice(0, 3);
    const chosen = matching.length ? matching : WRITING_ENTRIES.slice(0, 3);
    return {
      text: `I keep handwritten Samsung Notes breakdowns of robotics papers and derivations, including **π₁**, **TacDiffusion**, **TouchScale**, **ACT**, **MIT 6.S184 Flow Matching**, and **Modern Robotics**.`,
      refs: chosen.map((w) => ({
        href: `#writings/${w.slug}`,
        label: w.title,
      })),
    };
  }

  // Fallback comprehensive bio response
  return {
    text: `I'm **${OWNER.fullName}**, Co-Founder & CTO at **Sentrix Robotics**, Physical AI Research Fellow at **MJAK Labs**, and a BTech CSE student at **VIT Chennai**.\n\nMy work sits at the intersection of tactile hardware (UMI & sensor gloves), edge-native VLAs on Jetson Orin & MemryX, and dexterous robot learning. Ask me about Sentrix, LBYR, my ICVGIP 2025 paper, or my handwritten robotics notes!`,
    refs: [
      { href: "#experience", label: "experience" },
      { href: "#projects", label: "projects" },
      { href: "#journey", label: "journey" },
    ],
  };
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderMiniMarkdown(text: string): string {
  const inline = (line: string) =>
    escapeHtml(line)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>")
      .replace(
        /(^|[\s(])(https?:\/\/[^\s)<]+[^\s)<.,;:!?])/g,
        '$1<a href="$2" target="_blank" rel="noopener noreferrer">$2</a>',
      );

  const out: string[] = [];
  let bullets: string[] = [];
  const flushBullets = () => {
    if (bullets.length) {
      out.push(`<ul>${bullets.map((b) => `<li>${inline(b)}</li>`).join("")}</ul>`);
      bullets = [];
    }
  };

  for (const raw of text.split(/\n/)) {
    const line = raw.trim();
    const m = line.match(/^(?:[-*•]|\d+[.)])\s+(.*)$/);
    if (m) {
      bullets.push(m[1]);
    } else {
      flushBullets();
      if (line) out.push(`<p>${inline(line)}</p>`);
    }
  }
  flushBullets();
  return out.join("");
}

export function CobaltChat({ onNavigate }: Props) {
  const [open, setOpen] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [typing, setTyping] = useState(false);

  const logRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const launchRef = useRef<HTMLButtonElement | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing]);

  const close = () => {
    setOpen(false);
    requestAnimationFrame(() => launchRef.current?.focus());
  };

  const ask = (raw: string) => {
    const text = raw.trim().slice(0, 600);
    if (!text || typing) return;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: text }]);
    setTyping(true);

    const { text: reply, refs } = answerQuestion(text);
    timerRef.current = window.setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: reply, refs },
      ]);
    }, 340);
  };

  return (
    <>
      <button
        ref={launchRef}
        type="button"
        className={`chat-launch ${open ? "is-hidden" : ""} ${pressed ? "is-pressed" : ""}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label="Chat with Pranav's portfolio guide"
        title="chat with me"
        onClick={() => {
          if (pressed) return;
          setPressed(true);
          const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          timerRef.current = window.setTimeout(() => {
            setPressed(false);
            setOpen(true);
          }, reduced ? 0 : 190);
        }}
      >
        <svg className="chat-ico" viewBox="0 0 24 24" aria-hidden="true">
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#rough-fine)"
          >
            <path d="M4 5.5 C 4 4.4, 4.9 3.6, 6 3.6 H 18 C 19.1 3.6, 20 4.4, 20 5.5 V 14 C 20 15.1, 19.1 16, 18 16 H 10 L 5.6 19.8 V 16 H 6 C 4.9 16, 4 15.1, 4 14 Z" />
            <path d="M8.5 9.8 h0.01 M12 9.8 h0.01 M15.5 9.8 h0.01" strokeWidth="2.8" />
          </g>
        </svg>
        <span className="chat-launch__tip" aria-hidden="true">
          chat with me
        </span>
      </button>

      {open ? (
        <div
          className="chat"
          role="dialog"
          aria-modal="false"
          aria-labelledby="chat-title"
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.stopPropagation();
              close();
            }
          }}
        >
          <div className="chat__frame" aria-hidden="true" />
          <header className="chat__head">
            <div>
              <h2 id="chat-title" className="chat__title">
                chat with Pranav
              </h2>
              <p className="chat__sub">
                indexed on my résumé, projects &amp; robotics notes
              </p>
            </div>
            <div className="chat__tools">
              {messages.length > 0 ? (
                <button
                  type="button"
                  className="chat__reset"
                  onClick={() => {
                    setMessages([]);
                    setTyping(false);
                    inputRef.current?.focus();
                  }}
                >
                  start over
                </button>
              ) : null}
              <button
                type="button"
                className="chat__close"
                onClick={close}
                aria-label="Close chat"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M6 6 L 18 18 M 18 6 L 6 18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    filter="url(#rough-fine)"
                  />
                </svg>
              </button>
            </div>
          </header>

          <div ref={logRef} className="chat__log" aria-live="polite">
            <div className="chat__msg chat__msg--ai">
              <p>
                Hi! Ask me about Sentrix Robotics, my edge VLA and perception
                builds, my ICVGIP 2025 paper, or the 6+1 DoF robotic arm in the
                hero.
              </p>
            </div>

            {messages.length === 0 ? (
              <div className="chat__faq">
                <p className="chat__faq-label">people often ask</p>
                {CHAT_FAQS.map((faq) => (
                  <button
                    key={faq}
                    type="button"
                    className="chat__chip"
                    onClick={() => ask(faq)}
                  >
                    {faq}
                  </button>
                ))}
              </div>
            ) : null}

            {messages.map((m, idx) =>
              m.role === "user" ? (
                <div key={idx} className="chat__msg chat__msg--me">
                  <p>{m.content}</p>
                </div>
              ) : (
                <div key={idx} className="chat__msg chat__msg--ai">
                  <div
                    className="chat__md"
                    dangerouslySetInnerHTML={{
                      __html: renderMiniMarkdown(m.content),
                    }}
                  />
                  {m.refs && m.refs.length > 0 ? (
                    <div className="chat__refs">
                      <span>jump to:</span>
                      {m.refs.map((ref) => (
                        <a
                          key={ref.href}
                          href={ref.href}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(ref.href);
                            if (window.matchMedia("(max-width: 759px)").matches) {
                              setOpen(false);
                            }
                          }}
                        >
                          {ref.label}
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              ),
            )}

            {typing ? (
              <div className="chat__msg chat__msg--ai">
                <span className="chat__typing" aria-label="Typing">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
            ) : null}
          </div>

          <form
            className="chat__form"
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
          >
            <label className="sr-only" htmlFor="cobalt-chat-input">
              Ask Pranav a question
            </label>
            <textarea
              id="cobalt-chat-input"
              ref={inputRef}
              rows={1}
              maxLength={600}
              value={input}
              placeholder="ask me anything…"
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  ask(input);
                }
              }}
            />
            <button
              type="submit"
              className="chat__send"
              disabled={typing || !input.trim()}
              aria-label="Send"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M4 12 H 19 M 13 5.5 L 19.5 12 L 13 18.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  filter="url(#rough-fine)"
                />
              </svg>
            </button>
          </form>
        </div>
      ) : null}
    </>
  );
}
