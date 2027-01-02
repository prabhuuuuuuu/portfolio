"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  MENU_ITEMS,
  OWNER,
  SOCIAL_ENTRIES,
  type SectionId,
} from "@/data/cobalt-portfolio";
import { applyProceduralGrain } from "./grain";
import { RoboticArmStage, type ArmControllerApi } from "./RoboticArmStage";
import { CobaltSky } from "./CobaltSky";
import { CobaltSheets, type SheetRoute } from "./CobaltSheets";
import { CobaltChat } from "./CobaltChat";
import { CobaltIcon } from "./CobaltArt";

const VALID_SECTIONS = new Set<string>(MENU_ITEMS.map((m) => m.id));

function parseHash(raw: string): SheetRoute {
  const clean = raw.replace(/^#\/?/, "").trim();
  if (!clean) return null;
  const [head, ...rest] = clean.split("/");
  if (!VALID_SECTIONS.has(head)) return null;
  const slug = rest.join("/") || undefined;
  return { section: head as SectionId, slug };
}

export function CobaltPortfolio() {
  const heroRef = useRef<HTMLElement | null>(null);
  const beamCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const armControllerRef = useRef<ArmControllerApi | null>(null);

  const [route, setRoute] = useState<SheetRoute>(null);
  const [originPoint, setOriginPoint] = useState<{ x: number; y: number } | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);

  // Apply root cobalt class & procedural grain textures on mount
  useEffect(() => {
    document.documentElement.classList.add("cobalt-root");
    applyProceduralGrain();
    const raf = window.requestAnimationFrame(() => {
      setRoute(parseHash(window.location.hash));
    });

    const onHashChange = () => {
      setRoute(parseHash(window.location.hash));
    };
    window.addEventListener("hashchange", onHashChange);
    return () => {
      window.cancelAnimationFrame(raf);
      document.documentElement.classList.remove("cobalt-root");
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  const navigateToHash = useCallback((hash: string) => {
    const normalized = hash.startsWith("#") ? hash : `#${hash}`;
    if (window.location.hash !== normalized) {
      window.location.hash = normalized;
    } else {
      setRoute(parseHash(normalized));
    }
  }, []);

  const handleClose = useCallback(() => {
    try {
      window.history.pushState(
        null,
        "",
        window.location.pathname + window.location.search,
      );
    } catch {
      window.location.hash = "";
    }
    setRoute(null);
  }, []);

  const handleMenuClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: SectionId,
  ) => {
    e.preventDefault();
    const linkEl = e.currentTarget;
    const labelEl = linkEl.querySelector<HTMLElement>(".menu__label") ?? linkEl;
    const rect = labelEl.getBoundingClientRect();
    setOriginPoint({
      x: rect.left + rect.width * 0.5,
      y: rect.top + rect.height * 0.5,
    });

    if (armControllerRef.current) {
      armControllerRef.current.flashAndNod(linkEl, () => {
        navigateToHash(`#${sectionId}`);
      });
    } else {
      navigateToHash(`#${sectionId}`);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OWNER.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${OWNER.email}`;
    }
  };

  const iconSocials = SOCIAL_ENTRIES.filter((s) => s.id !== "resume");

  return (
    <>
      <main ref={heroRef} className="hero" data-phase="intro">
        {/* Global SVG Roughness, Stipple & Cobalt Duotone Filters */}
        <svg className="defs" aria-hidden="true" width="0" height="0">
          <defs>
            <filter id="rough" x="-5%" y="-5%" width="110%" height="110%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.035"
                numOctaves={2}
                seed={4}
                result="n"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="n"
                scale={7}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
            <filter id="rough-fine" x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.09"
                numOctaves={2}
                seed={9}
                result="n"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="n"
                scale={4}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
            <filter id="stipple" x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.85"
                numOctaves={1}
                seed={2}
                result="n"
              />
              <feColorMatrix
                in="n"
                type="matrix"
                values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.6 1.5"
                result="dots"
              />
              <feComposite in="SourceGraphic" in2="dots" operator="in" />
            </filter>
            {/* Cobalt Risograph Duotone Filter for Project Cover Images */}
            <filter
              id="cobalt-duotone"
              colorInterpolationFilters="sRGB"
              x="0%"
              y="0%"
              width="100%"
              height="100%"
            >
              <feColorMatrix type="saturate" values="0" result="gray" />
              <feComponentTransfer in="gray">
                <feFuncR type="table" tableValues="0.10 0.17 0.42 0.996" />
                <feFuncG type="table" tableValues="0.08 0.15 0.40 0.996" />
                <feFuncB type="table" tableValues="0.64 0.80 0.94 0.996" />
              </feComponentTransfer>
            </filter>
          </defs>
        </svg>

        {/* Cobalt Night Sky: Moon, Twinkling Stars & Rare Cosmic Events */}
        <CobaltSky isSheetOpen={Boolean(route)} />

        {/* Dynamic 4-Cone Stippled Light Beam Canvas */}
        <canvas ref={beamCanvasRef} className="beam" aria-hidden="true" />

        {/* Stippled Hill + 6+1 DoF Articulated Robotic Arm with End-Effector Gripper & Top Light */}
        <RoboticArmStage
          heroRef={heroRef}
          beamCanvasRef={beamCanvasRef}
          controllerRef={armControllerRef}
          isSheetOpen={Boolean(route)}
        />

        {/* Hero Greeting, Compact Social Icon Row & Roman-Numeral Navigation */}
        <div className="content">
          <div className="hello-block" data-reveal="true">
            <h1 className="hello" data-aim-rest="true">
              <span className="hello__hi">{OWNER.greeting}</span>{" "}
              <span className="hello__name">{OWNER.name}</span>
            </h1>

            <div className="hero-socials" aria-label="Social links and résumé">
              {iconSocials.map((s) => (
                <a
                  key={s.id}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-btn"
                  aria-label={`${s.label} (${s.value})`}
                  title={`${s.label}: ${s.value}`}
                >
                  <CobaltIcon name={s.icon} />
                  <span className="hero-social-tip" aria-hidden="true">
                    {s.value}
                  </span>
                </a>
              ))}

              <button
                type="button"
                className={`hero-social-btn ${emailCopied ? "is-copied" : ""}`}
                onClick={handleCopyEmail}
                aria-label={`Copy email (${OWNER.email})`}
                title={`Copy email: ${OWNER.email}`}
              >
                <CobaltIcon name={emailCopied ? "check" : "mail"} />
                <span className="hero-social-tip" aria-hidden="true">
                  {emailCopied ? "copied!" : OWNER.email}
                </span>
              </button>

              <a
                href={OWNER.resumeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-pill"
                aria-label="Open résumé PDF"
              >
                <CobaltIcon name="file" />
                <span>résumé</span>
              </a>
            </div>
          </div>

          <nav className="menu" aria-label="Main">
            <ul>
              {MENU_ITEMS.map((item, idx) => (
                <li key={item.id} data-reveal="true">
                  <a
                    href={`#${item.id}`}
                    className="menu__link"
                    data-index={idx}
                    onPointerEnter={(e) =>
                      armControllerRef.current?.aimAtElement(e.currentTarget)
                    }
                    onPointerLeave={(e) => {
                      if (e.pointerType !== "touch") {
                        armControllerRef.current?.clearAim();
                      }
                    }}
                    onFocus={(e) =>
                      armControllerRef.current?.aimAtElement(e.currentTarget)
                    }
                    onBlur={() => armControllerRef.current?.clearAim()}
                    onClick={(e) => handleMenuClick(e, item.id)}
                  >
                    <span className="menu__mark" aria-hidden="true">
                      <svg viewBox="0 0 40 40">
                        <circle
                          className="menu__dot"
                          cx="20"
                          cy="20"
                          r="11"
                          filter="url(#rough-fine)"
                        />
                      </svg>
                      <span className="menu__numeral">{item.mark}</span>
                    </span>

                    <span className="menu__word">
                      <span className="menu__pool" aria-hidden="true">
                        <svg viewBox="0 0 200 100" preserveAspectRatio="none">
                          <path
                            className="menu__pool-halo"
                            d="M14 52 C 10 22, 50 6, 104 8 C 160 10, 194 24, 190 52 C 186 82, 150 96, 98 94 C 44 92, 18 80, 14 52 Z"
                          />
                          <path
                            className="menu__pool-core"
                            d="M24 50 C 22 26, 56 14, 102 15 C 150 16, 180 28, 178 50 C 176 74, 146 86, 100 86 C 54 86, 26 74, 24 50 Z"
                            filter="url(#rough)"
                          />
                        </svg>
                      </span>
                      <span className="menu__label">{item.label}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Risograph Film Grain Overlay */}
        <div className="grain-over" aria-hidden="true" />

        {/* Daylight Paper Iris Sheet Overlay */}
        <CobaltSheets
          route={route}
          originPoint={originPoint}
          onNavigate={navigateToHash}
          onClose={handleClose}
        />
      </main>

      {/* Floating Portfolio Chat Dialog */}
      <CobaltChat onNavigate={navigateToHash} />
    </>
  );
}
