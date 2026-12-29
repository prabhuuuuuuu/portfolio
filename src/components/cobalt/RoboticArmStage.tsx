"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { createStippleTile } from "./grain";

const DEG = Math.PI / 180;
const RAD = 180 / Math.PI;

// Kinematic geometry inside SVG viewBox="0 0 920 960"
const VB_W = 920;
const VB_H = 960;
const SHOULDER = { x: 590, y: 772 };
const L1 = 286; // Upper arm length (J2 -> J3)
const L2 = 242; // Forearm length (J3 -> J5)

// Spotlight mounted ABOVE the parallel gripper in J5 local space.
// Note: when pointing left (toolDeg ~ 180 deg), local +y rotates to screen -y (UP).
const LIGHT_GLOW_LOCAL = { x: 154, y: 48 };
const LIGHT_MOUTH_LOCAL = { x: 168, y: 48 };
const MOUTH_HALF_W = 42; // Half-width of spotlight reflector mouth in SVG units

const REST_AXIS = 178; // Natural resting leftward aim angle (degrees)
const INTRO_START_AXIS = 228; // Intro sky-high start pose

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v));
}

function normDeg(deg: number) {
  return ((deg % 360) + 360) % 360;
}

function angleDiff(target: number, current: number) {
  return ((target - current + 540) % 360) - 180;
}

function springStep(
  val: number,
  vel: number,
  target: number,
  stiffness: number,
  dampingRatio: number,
  dt: number,
): [number, number] {
  const omega = 2 * Math.sqrt(stiffness) * dampingRatio;
  const accel = stiffness * (target - val) - omega * vel;
  const nextVel = vel + accel * dt;
  const nextVal = val + nextVel * dt;
  return [nextVal, nextVel];
}

function springStepAngle(
  val: number,
  vel: number,
  target: number,
  stiffness: number,
  dampingRatio: number,
  dt: number,
): [number, number] {
  const diff = angleDiff(target, val);
  const omega = 2 * Math.sqrt(stiffness) * dampingRatio;
  const accel = stiffness * diff - omega * vel;
  const nextVel = vel + accel * dt;
  const nextVal = normDeg(val + nextVel * dt);
  return [nextVal, nextVel];
}

export type ArmControllerApi = {
  aimAtElement: (el: HTMLElement | null) => void;
  clearAim: () => void;
  flashAndNod: (linkEl: HTMLElement, onDone: () => void) => void;
  triggerWave: () => void;
};

type Props = {
  heroRef: React.RefObject<HTMLElement | null>;
  beamCanvasRef: React.RefObject<HTMLCanvasElement | null>;
  controllerRef: React.MutableRefObject<ArmControllerApi | null>;
  isSheetOpen: boolean;
};

export function RoboticArmStage({
  heroRef,
  beamCanvasRef,
  controllerRef,
  isSheetOpen,
}: Props) {
  const armWrapRef = useRef<HTMLDivElement | null>(null);
  const j1DialRef = useRef<SVGGElement | null>(null);
  const j1PointerRef = useRef<SVGPathElement | null>(null);
  const j2GroupRef = useRef<SVGGElement | null>(null);
  const j3GroupRef = useRef<SVGGElement | null>(null);
  const j4CollarRef = useRef<SVGGElement | null>(null);
  const j5GroupRef = useRef<SVGGElement | null>(null);
  const j6FlangeRef = useRef<SVGGElement | null>(null);
  const gripUpperRef = useRef<SVGGElement | null>(null);
  const gripLowerRef = useRef<SVGGElement | null>(null);
  const bulbCoreRef = useRef<SVGCircleElement | null>(null);
  const cableLowerRef = useRef<SVGPathElement | null>(null);
  const cableUpperRef = useRef<SVGPathElement | null>(null);
  const planetWideSpinRef = useRef<SVGGElement | null>(null);
  const planetLedgeSpinRef = useRef<SVGGElement | null>(null);
  const wheel1Ref = useRef<SVGGElement | null>(null);
  const wheel2Ref = useRef<SVGGElement | null>(null);
  const wheel3Ref = useRef<SVGGElement | null>(null);
  const chassisRef = useRef<SVGGElement | null>(null);
  const sheetOpenRef = useRef(isSheetOpen);

  useEffect(() => {
    sheetOpenRef.current = isSheetOpen;
  }, [isSheetOpen]);

  useEffect(() => {
    const hero = heroRef.current;
    const canvas = beamCanvasRef.current;
    const armWrap = armWrapRef.current;
    if (!hero || !canvas || !armWrap) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stippleTile = createStippleTile(256);
    const stipplePattern = ctx.createPattern(stippleTile, "repeat");

    // 6+1 DoF spring state
    const state = {
      axis: reducedMotion ? REST_AXIS : INTRO_START_AXIS,
      axisVel: 0,
      j1: 0,
      j1Vel: 0,
      theta2: -62,
      theta2Vel: 0,
      theta23: -134,
      theta23Vel: 0,
      j4: 0,
      j4Vel: 0,
      j6: 0,
      j6Vel: 0,
      grip: 0, // +1 DoF parallel jaw opening (positive = open wider, negative = pinch shut)
      gripVel: 0,
      intensity: reducedMotion ? 1 : 0,
      bob: 0,
      glance: 0,
      nod: 0,
      pinch: 0,
    };

    let mode: "intro" | "rest" | "cursor" | "item" = reducedMotion ? "rest" : "intro";
    let activeLink: HTMLElement | null = null;
    let cursorPt: { x: number; y: number } | null = null;
    let manualTargetAngle: number | null = null;
    let restTimer: number | null = null;
    let glanceTimer: number | null = null;
    let pinchReleaseTimer: number | null = null;
    let isPointerPinching = false;
    let pinchDownAt = 0;
    let restSince = performance.now();
    let frameCount = 0;
    let lastTime = performance.now();
    let planetDeg = 0;
    let wheelDeg = 0;
    let rafId = 0;
    let introTl: gsap.core.Timeline | null = null;
    let glanceTl: gsap.core.Timeline | null = null;
    let nodTl: gsap.core.Timeline | null = null;

    let heroRect = hero.getBoundingClientRect();
    let armRect = armWrap.getBoundingClientRect();
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      heroRect = hero.getBoundingClientRect();
      armRect = armWrap.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(heroRect.width * dpr));
      canvas.height = Math.max(1, Math.round(heroRect.height * dpr));
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(hero);
    window.addEventListener("resize", resize);

    // Exact 2D Forward Kinematics including off-axis top-mounted luminaire
    const computeFK = (
      theta2Deg: number,
      theta23Deg: number,
      toolDeg: number,
    ) => {
      const sx = armRect.width / VB_W;
      const sy = armRect.height / VB_H;
      const ox = armRect.left - heroRect.left;
      const oy = armRect.top - heroRect.top;

      const t2 = theta2Deg * DEG;
      const t23 = theta23Deg * DEG;
      const tt = toolDeg * DEG;
      const ct = Math.cos(tt);
      const st = Math.sin(tt);

      const elbowSvg = {
        x: SHOULDER.x + L1 * Math.cos(t2),
        y: SHOULDER.y + L1 * Math.sin(t2),
      };
      const wristSvg = {
        x: elbowSvg.x + L2 * Math.cos(t23),
        y: elbowSvg.y + L2 * Math.sin(t23),
      };
      const glowSvg = {
        x: wristSvg.x + LIGHT_GLOW_LOCAL.x * ct - LIGHT_GLOW_LOCAL.y * st,
        y: wristSvg.y + LIGHT_GLOW_LOCAL.x * st + LIGHT_GLOW_LOCAL.y * ct,
      };
      const mouthSvg = {
        x: wristSvg.x + LIGHT_MOUTH_LOCAL.x * ct - LIGHT_MOUTH_LOCAL.y * st,
        y: wristSvg.y + LIGHT_MOUTH_LOCAL.x * st + LIGHT_MOUTH_LOCAL.y * ct,
      };

      const toHero = (p: { x: number; y: number }) => ({
        x: ox + p.x * sx,
        y: oy + p.y * sy,
      });

      return {
        scale: (sx + sy) * 0.5,
        elbowSvg,
        wristSvg,
        wrist: toHero(wristSvg),
        glow: toHero(glowSvg),
        mouth: toHero(mouthSvg),
      };
    };

    const getElementCenter = (el: HTMLElement | null) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        x: r.left - heroRect.left + r.width * 0.45,
        y: r.top - heroRect.top + r.height * 0.52,
      };
    };

    // Solve exact aim angle from top-mounted spotlight mouth to target point (with parallax compensation)
    const aimAngleToPoint = (pt: { x: number; y: number }) => {
      const fk = computeFK(state.theta2, state.theta23, state.axis);
      // Refine once using updated mouth position so off-axis light aims dead-on even at close range
      const a1 = normDeg(Math.atan2(pt.y - fk.mouth.y, pt.x - fk.mouth.x) * RAD);
      const fk2 = computeFK(state.theta2, state.theta23, a1);
      const a2 = normDeg(Math.atan2(pt.y - fk2.mouth.y, pt.x - fk2.mouth.x) * RAD);
      return a2;
    };

    const getRestPoint = () => {
      const restEl = hero.querySelector<HTMLElement>("[data-aim-rest]");
      return getElementCenter(restEl) ?? { x: heroRect.width * 0.25, y: heroRect.height * 0.28 };
    };

    const finishIntroImmediately = () => {
      if (mode !== "intro") return;
      introTl?.kill();
      introTl = null;
      mode = "rest";
      state.intensity = 1;
      hero.dataset.phase = "ready";
      const sky = hero.querySelector<HTMLElement>(".sky");
      const stage = hero.querySelector<HTMLElement>(".stage");
      if (sky) gsap.set(sky, { opacity: 1 });
      if (stage) gsap.set(stage, { opacity: 1 });
      gsap.set(hero.querySelectorAll("[data-reveal]"), { opacity: 1, y: 0 });
    };

    const scheduleGlance = () => {
      if (reducedMotion) return;
      if (glanceTimer) window.clearTimeout(glanceTimer);
      const delay = 8000 + Math.random() * 4000;
      glanceTimer = window.setTimeout(() => {
        if (mode === "rest" && !sheetOpenRef.current) {
          const dir = Math.random() < 0.6 ? 15 : -10;
          glanceTl?.kill();
          glanceTl = gsap.timeline();
          glanceTl
            .to(state, { glance: dir, duration: 0.55, ease: "back.out(1.6)" })
            .to(state, { glance: dir, duration: 1.1 })
            .to(state, { glance: 0, duration: 0.72, ease: "power2.inOut" });
        }
        scheduleGlance();
      }, delay);
    };

    // Real-time continuous cursor tracking across the entire hero viewport
    const onPointerMove = (e: PointerEvent) => {
      if (sheetOpenRef.current || e.pointerType === "touch") return;
      if (restTimer) {
        window.clearTimeout(restTimer);
        restTimer = null;
      }
      // Refresh rects on first move if needed
      const x = e.clientX - heroRect.left;
      const y = e.clientY - heroRect.top;
      cursorPt = { x, y };

      if (mode === "intro") {
        finishIntroImmediately();
      }
      glanceTl?.kill();
      state.glance = 0;

      if (!activeLink) {
        mode = "cursor";
      }
    };

    const onPointerLeaveWindow = () => {
      cursorPt = null;
      if (!activeLink) {
        if (restTimer) window.clearTimeout(restTimer);
        restTimer = window.setTimeout(() => {
          mode = "rest";
          restSince = performance.now();
        }, 420);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (sheetOpenRef.current) return;
      const targetEl = e.target as HTMLElement | null;
      if (targetEl?.closest(".chat, .chat-launch")) return;

      // On touch devices, tapping anywhere on the hero also aims the robotic light there!
      if (e.pointerType === "touch") {
        cursorPt = {
          x: e.clientX - heroRect.left,
          y: e.clientY - heroRect.top,
        };
        if (mode === "intro") finishIntroImmediately();
        if (!activeLink) mode = "cursor";
      }

      if (pinchReleaseTimer) {
        window.clearTimeout(pinchReleaseTimer);
        pinchReleaseTimer = null;
      }
      isPointerPinching = true;
      pinchDownAt = performance.now();
      state.pinch = -7.8;

      if (!reducedMotion) {
        gsap.killTweensOf(state, "nod");
        gsap.fromTo(
          state,
          { nod: -3.2 },
          { nod: 0, duration: 0.24, ease: "back.out(2)" },
        );
      }
    };

    const onPointerUp = () => {
      if (!isPointerPinching) return;
      isPointerPinching = false;
      const heldMs = performance.now() - pinchDownAt;
      const remaining = Math.max(0, 140 - heldMs);
      if (pinchReleaseTimer) window.clearTimeout(pinchReleaseTimer);
      pinchReleaseTimer = window.setTimeout(() => {
        if (!isPointerPinching) {
          state.pinch = 0;
        }
      }, remaining);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeaveWindow);

    // Intro GSAP timeline
    if (!reducedMotion) {
      const sky = hero.querySelector<HTMLElement>(".sky");
      const stage = hero.querySelector<HTMLElement>(".stage");
      const reveals = hero.querySelectorAll<HTMLElement>("[data-reveal]");

      gsap.set([sky, stage], { opacity: 0 });
      gsap.set(reveals, { opacity: 0, y: 10 });

      const firstMenu = hero.querySelector<HTMLElement>(".menu__link");
      const lastMenu = hero.querySelector<HTMLElement>(".menu li:last-child .menu__link");

      introTl = gsap.timeline({
        onComplete: () => {
          if (mode === "intro") {
            mode = cursorPt ? "cursor" : "rest";
            manualTargetAngle = null;
            restSince = performance.now();
            hero.dataset.phase = "ready";
            scheduleGlance();
          }
        },
      });

      introTl
        .to([sky, stage], { opacity: 1, duration: 0.9, ease: "power2.out" }, 0)
        .call(
          () => {
            const p = getElementCenter(firstMenu);
            manualTargetAngle = p ? aimAngleToPoint(p) + 12 : 196;
          },
          undefined,
          0.95,
        )
        .to(state, { intensity: 1, duration: 0.06 }, 1.15)
        .to(state, { intensity: 0.14, duration: 0.07 }, 1.27)
        .to(state, { intensity: 1, duration: 0.11 }, 1.42)
        .to(
          reveals,
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: "power2.out",
          },
          1.75,
        )
        .call(
          () => {
            const p = getElementCenter(lastMenu);
            manualTargetAngle = p ? aimAngleToPoint(p) - 6 : 142;
          },
          undefined,
          2.75,
        )
        .call(
          () => {
            manualTargetAngle = null;
            mode = cursorPt ? "cursor" : "rest";
            restSince = performance.now();
          },
          undefined,
          4.4,
        );
    } else {
      hero.dataset.phase = "ready";
      scheduleGlance();
    }

    controllerRef.current = {
      aimAtElement(el) {
        if (restTimer) {
          window.clearTimeout(restTimer);
          restTimer = null;
        }
        finishIntroImmediately();
        glanceTl?.kill();
        gsap.to(state, { glance: 0, duration: 0.15, overwrite: true });
        activeLink = el;
        mode = el ? "item" : cursorPt ? "cursor" : "rest";
        if (!reducedMotion && el) {
          // Open +1 DoF parallel gripper slightly as it locks onto an item
          gsap.fromTo(
            state,
            { pinch: 6 },
            { pinch: 0, duration: 0.42, ease: "power2.out" },
          );
        }
      },
      clearAim() {
        activeLink = null;
        if (cursorPt) {
          mode = "cursor";
          return;
        }
        if (restTimer) window.clearTimeout(restTimer);
        restTimer = window.setTimeout(() => {
          if (!activeLink && !cursorPt) {
            mode = "rest";
            restSince = performance.now();
          }
        }, 420);
      },
      flashAndNod(linkEl, onDone) {
        finishIntroImmediately();
        activeLink = linkEl;
        mode = "item";
        linkEl.classList.add("is-flash");
        if (reducedMotion) {
          linkEl.classList.remove("is-flash");
          onDone();
          return;
        }
        nodTl?.kill();
        // Crisp wrist pitch nod + unmistakable +1 DoF parallel gripper pinch!
        nodTl = gsap.timeline({
          onComplete: () => {
            linkEl.classList.remove("is-flash");
            onDone();
          },
        });
        nodTl
          .to(state, { nod: -8, pinch: -7.5, duration: 0.13, ease: "power2.out" }, 0)
          .to(state, { nod: 0, pinch: 0, duration: 0.2, ease: "back.out(1.7)" }, 0.13);
      },
      triggerWave() {
        finishIntroImmediately();
        if (reducedMotion) return;
        nodTl?.kill();
        nodTl = gsap.timeline();
        nodTl
          .to(state, { glance: 20, pinch: 8, duration: 0.26, ease: "power2.out" })
          .to(state, { pinch: -7, duration: 0.14, ease: "power2.inOut" })
          .to(state, { glance: -14, pinch: 7, duration: 0.28, ease: "power2.inOut" })
          .to(state, { pinch: -7, duration: 0.14, ease: "power2.inOut" })
          .to(state, { glance: 0, pinch: 0, duration: 0.44, ease: "back.out(1.5)" });
      },
    };

    const clearAllLit = () => {
      hero.classList.remove("has-lit");
      hero.querySelectorAll<HTMLElement>(".menu__link.is-lit").forEach((el) => {
        el.classList.remove("is-lit");
      });
    };

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min((now - lastTime) / 1000, 0.034);
      lastTime = now;
      frameCount++;

      if (sheetOpenRef.current) return;

      // Exact no-slip counter-rotation:
      // Planet rotates gently counter-clockwise (surface at apex moves LEFT),
      // while the rover's wheels roll CLOCKWISE to drive RIGHT and hold position!
      const planetSpeed = reducedMotion ? 1.1 : 2.5; // deg/sec CCW
      const wheelRatio = 25; // R_planet / r_wheel exact no-slip rolling ratio
      planetDeg = (planetDeg - planetSpeed * dt) % 360;
      wheelDeg = (wheelDeg + planetSpeed * wheelRatio * dt) % 360;

      if (planetWideSpinRef.current) {
        planetWideSpinRef.current.setAttribute(
          "transform",
          `rotate(${planetDeg.toFixed(3)} 566 645)`,
        );
      }
      if (planetLedgeSpinRef.current) {
        planetLedgeSpinRef.current.setAttribute(
          "transform",
          `rotate(${planetDeg.toFixed(3)} 420 430)`,
        );
      }
      if (wheel1Ref.current) {
        wheel1Ref.current.setAttribute(
          "transform",
          `translate(502, 922) rotate(${wheelDeg.toFixed(2)})`,
        );
      }
      if (wheel2Ref.current) {
        wheel2Ref.current.setAttribute(
          "transform",
          `translate(590, 925) rotate(${wheelDeg.toFixed(2)})`,
        );
      }
      if (wheel3Ref.current) {
        wheel3Ref.current.setAttribute(
          "transform",
          `translate(678, 922) rotate(${wheelDeg.toFixed(2)})`,
        );
      }
      // Subtle suspension compliance as etched planet contours roll underneath
      const suspY = reducedMotion
        ? 0
        : Math.sin(now / 380) * 1.1 + Math.sin(now / 190) * 0.45;
      if (chassisRef.current) {
        chassisRef.current.setAttribute(
          "transform",
          `translate(0, ${suspY.toFixed(2)})`,
        );
      }

      // Choose target point & aim angle
      let targetPt = getRestPoint();
      let targetAxis: number;

      if (mode === "intro" && manualTargetAngle !== null) {
        targetAxis = manualTargetAngle;
      } else if (mode === "item" && activeLink) {
        const labelEl =
          activeLink.querySelector<HTMLElement>(".menu__label") ?? activeLink;
        // Blend lightly toward live cursor when inside menu link so beam never feels detached from cursor
        const elCenter = getElementCenter(labelEl) ?? targetPt;
        targetPt = cursorPt
          ? {
              x: elCenter.x * 0.4 + cursorPt.x * 0.6,
              y: elCenter.y * 0.4 + cursorPt.y * 0.6,
            }
          : elCenter;
        targetAxis = aimAngleToPoint(targetPt);
      } else if (mode === "cursor" && cursorPt) {
        targetPt = cursorPt;
        targetAxis = aimAngleToPoint(targetPt);
      } else {
        targetAxis = aimAngleToPoint(targetPt);
      }

      // Idle gentle breathing bob after 1.2s at rest
      if (mode === "rest" && !reducedMotion && now - restSince > 1200) {
        const targetBob = Math.sin(now / 680) * 1.35;
        state.bob += (targetBob - state.bob) * Math.min(1, dt * 4);
      } else {
        state.bob += (0 - state.bob) * Math.min(1, dt * 10);
      }

      // Signed angle delta relative to natural leftward rest (178 deg)
      const delta = angleDiff(targetAxis, REST_AXIS);

      // Expressive 6+1 DoF inverse-kinematic posture:
      // Arm visibly reaches down when aiming at the bottom, and pulls gracefully up when aiming high.
      const isTracking = mode === "cursor" || mode === "item";
      const kAxis = isTracking ? 360 : 95;
      const dampAxis = isTracking ? 0.86 : 0.62;
      const kLinks = isTracking ? 125 : 75;

      const targetJ1 = clamp(delta * 0.42, -32, 32); // Base turret yaw
      const targetTheta2 = -62 + clamp(delta * 0.28, -28, 20) + state.bob * 0.3; // Shoulder pitch
      const targetTheta23 = -134 + clamp(delta * 0.56, -42, 26) + state.bob * 0.5; // Elbow pitch
      const targetJ4 = clamp(delta * 0.85, -52, 52); // Forearm roll
      const targetJ6 = clamp(delta * 0.6 + state.bob * 2.5, -38, 38); // Tool flange roll
      const idleBreathGrip = mode === "rest" ? Math.sin(now / 950) * 1.3 : 0;
      const baseOpenGrip = isPointerPinching || state.pinch < -1 ? 0 : 2.6;
      const targetGrip = clamp(baseOpenGrip + state.pinch + idleBreathGrip, -8.0, 10.5); // +1 DoF parallel gripper

      [state.axis, state.axisVel] = springStepAngle(
        state.axis,
        state.axisVel,
        targetAxis,
        kAxis,
        dampAxis,
        dt,
      );
      [state.j1, state.j1Vel] = springStep(state.j1, state.j1Vel, targetJ1, kLinks * 0.7, 0.72, dt);
      [state.theta2, state.theta2Vel] = springStep(
        state.theta2,
        state.theta2Vel,
        targetTheta2,
        kLinks * 0.65,
        0.72,
        dt,
      );
      [state.theta23, state.theta23Vel] = springStep(
        state.theta23,
        state.theta23Vel,
        targetTheta23,
        kLinks * 0.8,
        0.74,
        dt,
      );
      [state.j4, state.j4Vel] = springStep(state.j4, state.j4Vel, targetJ4, kLinks * 0.85, 0.72, dt);
      [state.j6, state.j6Vel] = springStep(state.j6, state.j6Vel, targetJ6, kLinks * 0.9, 0.72, dt);
      [state.grip, state.gripVel] = springStep(state.grip, state.gripVel, targetGrip, 290, 0.58, dt);

      const toolDeg = normDeg(state.axis + state.bob + state.glance + state.nod);
      const q3Rel = state.theta23 - state.theta2;
      const q5Rel = angleDiff(toolDeg, state.theta23);

      // Update live SVG transforms directly
      const yawShift = Math.sin(state.j1 * DEG) * 20;
      if (j1DialRef.current) {
        j1DialRef.current.setAttribute("transform", `translate(${yawShift.toFixed(2)}, 0)`);
      }
      if (j1PointerRef.current) {
        j1PointerRef.current.setAttribute("transform", `translate(${(yawShift * 1.15).toFixed(2)}, 0)`);
      }
      if (j2GroupRef.current) {
        j2GroupRef.current.setAttribute(
          "transform",
          `translate(${SHOULDER.x}, ${SHOULDER.y}) rotate(${state.theta2.toFixed(2)})`,
        );
      }
      if (j3GroupRef.current) {
        j3GroupRef.current.setAttribute(
          "transform",
          `translate(${L1}, 0) rotate(${q3Rel.toFixed(2)})`,
        );
      }
      if (j4CollarRef.current) {
        const rollShift = Math.sin(state.j4 * DEG) * 11;
        j4CollarRef.current.setAttribute("transform", `translate(0, ${rollShift.toFixed(2)})`);
      }
      if (j5GroupRef.current) {
        j5GroupRef.current.setAttribute(
          "transform",
          `translate(${L2}, 0) rotate(${q5Rel.toFixed(2)})`,
        );
      }
      if (j6FlangeRef.current) {
        const flangeShift = Math.sin(state.j6 * DEG) * 9;
        j6FlangeRef.current.setAttribute("transform", `translate(0, ${flangeShift.toFixed(2)})`);
      }
      // +1 DoF Parallel-Jaw Gripper: positive state.grip opens jaws apart, negative pinches jaws together
      if (gripUpperRef.current) {
        gripUpperRef.current.setAttribute("transform", `translate(0, ${state.grip.toFixed(2)})`);
      }
      if (gripLowerRef.current) {
        gripLowerRef.current.setAttribute("transform", `translate(0, ${(-state.grip).toFixed(2)})`);
      }
      if (bulbCoreRef.current) {
        bulbCoreRef.current.setAttribute("opacity", (0.28 + state.intensity * 0.72).toFixed(2));
      }

      // Compute exact FK for cables & beam canvas
      const fk = computeFK(state.theta2, state.theta23, toolDeg);

      if (cableLowerRef.current) {
        const c1x = (SHOULDER.x + fk.elbowSvg.x) * 0.5 + 48;
        const c1y = (SHOULDER.y + fk.elbowSvg.y) * 0.5 + 16;
        cableLowerRef.current.setAttribute(
          "d",
          `M ${SHOULDER.x + 28} ${SHOULDER.y + 30} Q ${c1x.toFixed(1)} ${c1y.toFixed(1)} ${(fk.elbowSvg.x + 18).toFixed(1)} ${(fk.elbowSvg.y + 18).toFixed(1)}`,
        );
      }
      if (cableUpperRef.current) {
        const c2x = (fk.elbowSvg.x + fk.wristSvg.x) * 0.5 + 34;
        const c2y = (fk.elbowSvg.y + fk.wristSvg.y) * 0.5 - 38;
        cableUpperRef.current.setAttribute(
          "d",
          `M ${(fk.elbowSvg.x + 18).toFixed(1)} ${(fk.elbowSvg.y + 12).toFixed(1)} Q ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${(fk.wristSvg.x + 10).toFixed(1)} ${(fk.wristSvg.y - 12).toFixed(1)}`,
        );
      }

      // Menu lit pill + beam-sweep glint
      const menuLinks = hero.querySelectorAll<HTMLElement>(".menu__link");
      if (mode === "item" && activeLink && Math.abs(angleDiff(targetAxis, state.axis)) < 12) {
        hero.classList.add("has-lit");
        menuLinks.forEach((link) => {
          if (link === activeLink) link.classList.add("is-lit");
          else link.classList.remove("is-lit");
        });
      } else {
        clearAllLit();
      }

      menuLinks.forEach((link) => {
        const label = link.querySelector<HTMLElement>(".menu__label");
        if (!label) return;
        if (link.classList.contains("is-lit") || state.intensity < 0.2) {
          label.style.setProperty("--glint", "0");
          return;
        }
        const pt = getElementCenter(label);
        if (!pt) return;
        const a = normDeg(Math.atan2(pt.y - fk.mouth.y, pt.x - fk.mouth.x) * RAD);
        const diff = Math.abs(angleDiff(a, toolDeg));
        const glint = diff < 8 ? Math.pow(1 - diff / 8, 1.5) * state.intensity : 0;
        label.style.setProperty("--glint", glint.toFixed(3));
      });

      // Render 4-cone stippled volumetric beam from top-mounted luminaire mouth
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, heroRect.width, heroRect.height);

      const p = state.intensity;
      if (p > 0.01) {
        const rad = toolDeg * DEG;
        const dirX = Math.cos(rad);
        const dirY = Math.sin(rad);
        const perpX = -dirY;
        const perpY = dirX;

        const distToTarget = Math.hypot(
          targetPt.x - fk.mouth.x,
          targetPt.y - fk.mouth.y,
        );
        const beamLen = Math.max(
          distToTarget * 1.5,
          Math.hypot(heroRect.width, heroRect.height) * 0.62,
        );
        const mouthHalfPx = MOUTH_HALF_W * fk.scale * 0.92;

        // 1. Bulb radial glow right at the luminaire dome
        const glowRadius = 96 * fk.scale + 14;
        const glowGrad = ctx.createRadialGradient(
          fk.glow.x,
          fk.glow.y,
          0,
          fk.glow.x,
          fk.glow.y,
          glowRadius,
        );
        glowGrad.addColorStop(0, `rgba(254, 254, 254, ${(0.58 * p).toFixed(3)})`);
        glowGrad.addColorStop(0.5, `rgba(254, 254, 254, ${(0.2 * p).toFixed(3)})`);
        glowGrad.addColorStop(1, "rgba(254, 254, 254, 0)");
        ctx.fillStyle = glowGrad;
        ctx.beginPath();
        ctx.arc(fk.glow.x, fk.glow.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        // 2. Four nested volumetric light cones
        const opacities = [0.27, 0.15, 0.1, 0.06];
        const stopAtTarget = clamp(distToTarget / beamLen, 0.14, 0.85);

        for (let e = 0; e < 4; e++) {
          const halfSpread = Math.tan((5.2 + e * 2.5) * DEG);
          const nearHalf = mouthHalfPx * (0.94 + e * 0.07);
          const farHalf = nearHalf + beamLen * halfSpread;

          const endX = fk.mouth.x + dirX * beamLen;
          const endY = fk.mouth.y + dirY * beamLen;

          const v = opacities[e] * p;
          const grad = ctx.createLinearGradient(fk.mouth.x, fk.mouth.y, endX, endY);
          grad.addColorStop(0, `rgba(254, 254, 254, ${v.toFixed(3)})`);
          grad.addColorStop(stopAtTarget, `rgba(254, 254, 254, ${(v * 0.64).toFixed(3)})`);
          grad.addColorStop(1, "rgba(254, 254, 254, 0)");

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(fk.mouth.x + perpX * nearHalf, fk.mouth.y + perpY * nearHalf);
          ctx.lineTo(endX + perpX * farHalf, endY + perpY * farHalf);
          ctx.lineTo(endX - perpX * farHalf, endY - perpY * farHalf);
          ctx.lineTo(fk.mouth.x - perpX * nearHalf, fk.mouth.y - perpY * nearHalf);
          ctx.closePath();
          ctx.fill();
        }

        // 3. Animated hand-drawn stipple grain mask
        if (stipplePattern) {
          if (frameCount % 6 === 0 && typeof DOMMatrix !== "undefined") {
            stipplePattern.setTransform(
              new DOMMatrix().translate(
                Math.floor(Math.random() * 256),
                Math.floor(Math.random() * 256),
              ),
            );
          }
          ctx.globalCompositeOperation = "destination-out";
          ctx.globalAlpha = 0.82;
          ctx.fillStyle = stipplePattern;

          const outerSpread = Math.tan(14.5 * DEG);
          const outerNear = mouthHalfPx * 1.28;
          const outerFar = outerNear + beamLen * outerSpread;
          const endX = fk.mouth.x + dirX * beamLen;
          const endY = fk.mouth.y + dirY * beamLen;

          ctx.beginPath();
          ctx.moveTo(fk.mouth.x + perpX * outerNear, fk.mouth.y + perpY * outerNear);
          ctx.lineTo(endX + perpX * outerFar, endY + perpY * outerFar);
          ctx.lineTo(endX - perpX * outerFar, endY - perpY * outerFar);
          ctx.lineTo(fk.mouth.x - perpX * outerNear, fk.mouth.y - perpY * outerNear);
          ctx.closePath();
          ctx.fill();

          ctx.beginPath();
          ctx.arc(fk.glow.x, fk.glow.y, glowRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      document.documentElement.removeEventListener("pointerleave", onPointerLeaveWindow);
      if (restTimer) window.clearTimeout(restTimer);
      if (glanceTimer) window.clearTimeout(glanceTimer);
      if (pinchReleaseTimer) window.clearTimeout(pinchReleaseTimer);
      introTl?.kill();
      glanceTl?.kill();
      nodTl?.kill();
      controllerRef.current = null;
    };
  }, [heroRef, beamCanvasRef, controllerRef]);

  return (
    <div className="stage" aria-hidden="true">
      {/* Desktop Rotating White Stippled Planet */}
      <svg
        className="hill hill--wide"
        viewBox="0 0 1000 420"
        preserveAspectRatio="xMaxYMax meet"
      >
        <defs>
          <clipPath id="planet-wide-clip">
            <circle cx="566" cy="645" r="534" />
          </clipPath>
        </defs>

        {/* Planet silhouette body */}
        <circle
          cx="566"
          cy="645"
          r="534"
          fill="#fefefe"
          filter="url(#rough)"
        />

        {/* Rotating planet surface: cobalt topographic contours, tiny craters & meridian ticks */}
        <g clipPath="url(#planet-wide-clip)">
          <g
            ref={planetWideSpinRef}
            fill="none"
            stroke="#231ccb"
            strokeLinecap="round"
            filter="url(#rough)"
          >
            {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((ang, idx) => (
              <g key={ang} transform={`rotate(${ang} 566 645)`}>
                {/* Long outer topographic contour ridge */}
                <path
                  d="M 435 168 Q 566 138, 692 174"
                  strokeWidth={idx % 2 === 0 ? "5.5" : "4.5"}
                  opacity="0.92"
                />
                {/* Deeper inner strata arc */}
                <path
                  d="M 472 246 Q 566 220, 654 252"
                  strokeWidth="4.2"
                  opacity="0.72"
                />
                {/* Little etched crater / pebble ring near crust */}
                {idx % 2 === 0 ? (
                  <ellipse
                    cx="530"
                    cy="196"
                    rx="16"
                    ry="6.5"
                    strokeWidth="3.4"
                    opacity="0.78"
                  />
                ) : (
                  <ellipse
                    cx="612"
                    cy="208"
                    rx="11"
                    ry="4.5"
                    strokeWidth="3"
                    opacity="0.7"
                  />
                )}
                {/* Tiny rim surface pebble notches */}
                <path
                  d="M 566 116 L 566 127"
                  strokeWidth="3.2"
                  opacity="0.55"
                />
              </g>
            ))}
          </g>
        </g>

        {/* Stationary stippled contact shadow directly underneath the rover wheels */}
        <ellipse
          cx="566"
          cy="122"
          rx="142"
          ry="17"
          fill="#231ccb"
          filter="url(#stipple)"
          opacity="0.82"
        />
      </svg>

      {/* Mobile Rotating Planet Ledge (clipped strictly to ledge silhouette so text stays clear) */}
      <svg
        className="hill hill--ledge"
        viewBox="0 0 600 260"
        preserveAspectRatio="xMaxYMax meet"
      >
        <defs>
          <clipPath id="planet-ledge-clip">
            <path d="M620 268 L 620 70 C 560 64, 470 64, 380 70 C 300 76, 230 90, 180 120 C 140 146, 150 190, 210 214 C 300 248, 470 256, 620 268 Z" />
          </clipPath>
        </defs>
        <path
          d="M620 268 L 620 70 C 560 64, 470 64, 380 70 C 300 76, 230 90, 180 120 C 140 146, 150 190, 210 214 C 300 248, 470 256, 620 268 Z"
          fill="#fefefe"
          filter="url(#rough)"
        />
        <g clipPath="url(#planet-ledge-clip)">
          <g
            ref={planetLedgeSpinRef}
            fill="none"
            stroke="#231ccb"
            strokeLinecap="round"
            filter="url(#rough)"
          >
            {[0, 45, 90, 135, 180, 225, 270, 315].map((ang, idx) => (
              <g key={ang} transform={`rotate(${ang} 420 430)`}>
                <path
                  d="M 326 114 Q 420 92, 514 118"
                  strokeWidth="4.8"
                  opacity="0.9"
                />
                <path
                  d="M 358 172 Q 420 156, 484 176"
                  strokeWidth="3.8"
                  opacity="0.7"
                />
                {idx % 2 === 0 ? (
                  <ellipse cx="404" cy="138" rx="12" ry="5" strokeWidth="3" opacity="0.75" />
                ) : null}
              </g>
            ))}
          </g>
        </g>
        <ellipse
          cx="392"
          cy="76"
          rx="102"
          ry="12"
          fill="#231ccb"
          filter="url(#stipple)"
          opacity="0.82"
        />
      </svg>

      {/* 6+1 DoF Articulated Robotic Arm with Parallel Gripper + Top-Mounted Light */}
      <div
        ref={armWrapRef}
        className="arm"
        onClick={() => controllerRef.current?.triggerWave()}
        title="6+1 DoF robotic arm + parallel gripper & light (click to wave)"
      >
        <svg
          className="arm__svg"
          viewBox="0 0 920 960"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Flexible Umbilical Cable Conduit */}
          <g fill="none" strokeLinecap="round" filter="url(#rough-fine)">
            <path
              ref={cableLowerRef}
              d="M 618 802 Q 710 640 720 510"
              strokeWidth="9.5"
              stroke="#fefefe"
              strokeDasharray="16 6"
              opacity="0.92"
            />
            <path
              ref={cableUpperRef}
              d="M 720 500 Q 650 360 540 315"
              strokeWidth="7.5"
              stroke="#fefefe"
              strokeDasharray="12 6"
              opacity="0.9"
            />
          </g>

          {/* Wheeled Rover Base & J1 Base Yaw Turret (counter-rolling to stay atop the rotating planet) */}
          <g ref={chassisRef} filter="url(#rough-fine)">
            {/* Mobile Rover Chassis Deck */}
            <path
              d="M 468 892 C 468 874, 486 866, 514 866 H 666 C 694 866, 712 874, 712 892 V 914 C 712 920, 704 924, 694 924 H 486 C 476 924, 468 920, 468 914 Z"
              fill="#fefefe"
              stroke="#231ccb"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            {/* Stippled lower chassis skirt shading */}
            <path
              d="M 474 898 H 706 V 918 H 474 Z"
              fill="#231ccb"
              filter="url(#stipple)"
              opacity="0.48"
            />
            {/* Chassis rivets & front/rear rocker suspension bar */}
            <line
              x1="494"
              y1="910"
              x2="686"
              y2="910"
              stroke="#231ccb"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <g fill="#231ccb">
              <circle cx="490" cy="884" r="3.8" />
              <circle cx="532" cy="884" r="3.8" />
              <circle cx="648" cy="884" r="3.8" />
              <circle cx="690" cy="884" r="3.8" />
            </g>

            {/* Three Spoked Rover Wheels rolling CLOCKWISE to counter CCW planet rotation */}
            {[
              { ref: wheel1Ref, cx: 502, cy: 922, r: 27 },
              { ref: wheel2Ref, cx: 590, cy: 925, r: 27 },
              { ref: wheel3Ref, cx: 678, cy: 922, r: 27 },
            ].map((w, idx) => (
              <g
                key={idx}
                ref={w.ref}
                transform={`translate(${w.cx}, ${w.cy}) rotate(0)`}
              >
                {/* Outer tire with etched tread ring */}
                <circle
                  cx="0"
                  cy="0"
                  r={w.r}
                  fill="#fefefe"
                  stroke="#231ccb"
                  strokeWidth="5.2"
                />
                <circle
                  cx="0"
                  cy="0"
                  r={w.r - 5.5}
                  fill="none"
                  stroke="#231ccb"
                  strokeWidth="2.8"
                  strokeDasharray="6 6"
                />
                {/* 4 clear rotating spokes + central axle bolt */}
                <line x1={-(w.r - 8)} y1="0" x2={w.r - 8} y2="0" stroke="#231ccb" strokeWidth="3.6" />
                <line x1="0" y1={-(w.r - 8)} x2="0" y2={w.r - 8} stroke="#231ccb" strokeWidth="3.6" />
                <circle cx="0" cy="0" r="8.5" fill="#fefefe" stroke="#231ccb" strokeWidth="3.4" />
                <circle cx="0" cy="0" r="3.6" fill="#231ccb" />
              </g>
            ))}

            {/* J1 Base Yaw Turret Cylinder */}
            <rect
              x="528"
              y="804"
              width="124"
              height="64"
              rx="14"
              fill="#fefefe"
              stroke="#231ccb"
              strokeWidth="5"
            />
            <line
              x1="528"
              y1="838"
              x2="652"
              y2="838"
              stroke="#231ccb"
              strokeWidth="3.5"
            />
            <g ref={j1DialRef} stroke="#231ccb" strokeWidth="2.8" strokeLinecap="round">
              <line x1="550" y1="812" x2="550" y2="830" />
              <line x1="570" y1="812" x2="570" y2="832" />
              <line x1="590" y1="809" x2="590" y2="834" strokeWidth="3.8" />
              <line x1="610" y1="812" x2="610" y2="832" />
              <line x1="630" y1="812" x2="630" y2="830" />
              <line x1="546" y1="846" x2="546" y2="862" opacity="0.55" />
              <line x1="568" y1="846" x2="568" y2="862" opacity="0.55" />
              <line x1="612" y1="846" x2="612" y2="862" opacity="0.55" />
              <line x1="634" y1="846" x2="634" y2="862" opacity="0.55" />
            </g>
            <path ref={j1PointerRef} d="M 590 842 L 583 855 H 597 Z" fill="#231ccb" />

            {/* Shoulder clevis yoke */}
            <path
              d="M 544 806 L 552 764 C 556 742, 624 742, 628 764 L 636 806 Z"
              fill="#fefefe"
              stroke="#231ccb"
              strokeWidth="5"
            />
            <path
              d="M 608 758 L 624 804 L 634 804 L 626 762 Z"
              fill="#231ccb"
              opacity="0.25"
            />
          </g>

          {/* ==================== J2: SHOULDER PITCH ==================== */}
          <g
            ref={j2GroupRef}
            transform={`translate(${SHOULDER.x}, ${SHOULDER.y}) rotate(-62)`}
            filter="url(#rough-fine)"
          >
            {/* Link 1 — Upper Arm */}
            <path
              d={`M 0 -36 L ${L1} -26 L ${L1} 26 L 0 36 Z`}
              fill="#fefefe"
              stroke="#231ccb"
              strokeWidth="5"
              strokeLinejoin="round"
            />
            <path
              d={`M 18 12 L ${L1 - 14} 8 L ${L1 - 14} 24 L 18 33 Z`}
              fill="#231ccb"
              filter="url(#stipple)"
              opacity="0.55"
            />
            <path
              d="M 58 -14 L 236 -10 L 236 6 L 58 10 Z"
              fill="none"
              stroke="#231ccb"
              strokeWidth="2.8"
            />
            <path
              d="M 74 -4 C 82 -16, 96 10, 106 -4 C 116 -16, 130 10, 140 -4 C 150 -16, 164 10, 174 -4 C 184 -16, 198 10, 208 -4 C 216 -14, 224 4, 230 -2"
              fill="none"
              stroke="#231ccb"
              strokeWidth="2.6"
              strokeLinecap="round"
              opacity="0.85"
            />

            {/* J2 Shoulder Drum */}
            <circle cx="0" cy="0" r="48" fill="#fefefe" stroke="#231ccb" strokeWidth="5.2" />
            <path
              d="M -32 34 A 46 46 0 0 0 36 28 A 42 42 0 0 1 -32 34 Z"
              fill="#231ccb"
              opacity="0.35"
            />
            <circle cx="0" cy="0" r="28" fill="#fefefe" stroke="#231ccb" strokeWidth="3.6" />
            <circle cx="0" cy="0" r="11" fill="#231ccb" />
            <g fill="#231ccb">
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <circle
                  key={deg}
                  cx={(Math.cos(deg * DEG) * 38).toFixed(1)}
                  cy={(Math.sin(deg * DEG) * 38).toFixed(1)}
                  r="3.1"
                />
              ))}
            </g>

            {/* ==================== J3: ELBOW PITCH ==================== */}
            <g ref={j3GroupRef} transform={`translate(${L1}, 0) rotate(-72)`}>
              {/* Link 2 — Forearm */}
              <path
                d={`M 0 -27 L ${L2} -18 L ${L2} 18 L 0 27 Z`}
                fill="#fefefe"
                stroke="#231ccb"
                strokeWidth="4.8"
                strokeLinejoin="round"
              />
              <path
                d={`M 22 8 L ${L2 - 12} 6 L ${L2 - 12} 16 L 22 24 Z`}
                fill="#231ccb"
                filter="url(#stipple)"
                opacity="0.52"
              />
              <path
                d="M 42 -6 C 50 -16, 62 6, 70 -6 C 78 -16, 86 6, 94 -6"
                fill="none"
                stroke="#231ccb"
                strokeWidth="2.4"
                strokeLinecap="round"
              />

              {/* ==================== J4: FOREARM ROLL COLLAR ==================== */}
              <g transform="translate(128, 0)">
                <rect
                  x="-26"
                  y="-27"
                  width="52"
                  height="54"
                  rx="8"
                  fill="#fefefe"
                  stroke="#231ccb"
                  strokeWidth="4.4"
                />
                <line x1="0" y1="-27" x2="0" y2="27" stroke="#231ccb" strokeWidth="3.2" />
                <g ref={j4CollarRef} stroke="#231ccb" strokeWidth="2.5" strokeLinecap="round">
                  <line x1="-18" y1="-12" x2="-6" y2="-12" />
                  <line x1="-18" y1="0" x2="-6" y2="0" strokeWidth="3.5" />
                  <line x1="-18" y1="12" x2="-6" y2="12" />
                  <path d="M 8 -5 L 18 0 L 8 5 Z" fill="#231ccb" stroke="none" />
                </g>
              </g>

              {/* J3 Elbow Drum */}
              <circle cx="0" cy="0" r="38" fill="#fefefe" stroke="#231ccb" strokeWidth="5" />
              <circle cx="0" cy="0" r="21" fill="#fefefe" stroke="#231ccb" strokeWidth="3.2" />
              <circle cx="0" cy="0" r="8.5" fill="#231ccb" />
              <g fill="#231ccb">
                {[0, 60, 120, 180, 240, 300].map((deg) => (
                  <circle
                    key={deg}
                    cx={(Math.cos(deg * DEG) * 29.5).toFixed(1)}
                    cy={(Math.sin(deg * DEG) * 29.5).toFixed(1)}
                    r="2.8"
                  />
                ))}
              </g>

              {/* ==================== J5: WRIST PITCH ==================== */}
              <g ref={j5GroupRef} transform={`translate(${L2}, 0) rotate(-46)`}>
                {/* Wrist stem */}
                <path
                  d="M 0 -17 L 48 -19 L 48 19 L 0 17 Z"
                  fill="#fefefe"
                  stroke="#231ccb"
                  strokeWidth="4.4"
                />

                {/* J5 Wrist Drum */}
                <circle cx="0" cy="0" r="25" fill="#fefefe" stroke="#231ccb" strokeWidth="4.6" />
                <circle cx="0" cy="0" r="12" fill="#fefefe" stroke="#231ccb" strokeWidth="2.8" />
                <circle cx="0" cy="0" r="5" fill="#231ccb" />

                {/* ==================== J6: WRIST ROLL / TOOL FLANGE ==================== */}
                <g transform="translate(56, 0)">
                  <rect
                    x="-11"
                    y="-25"
                    width="22"
                    height="50"
                    rx="5"
                    fill="#fefefe"
                    stroke="#231ccb"
                    strokeWidth="4.2"
                  />
                  <g ref={j6FlangeRef} stroke="#231ccb" strokeWidth="2.6" strokeLinecap="round">
                    <line x1="-6" y1="-13" x2="6" y2="-13" />
                    <line x1="-7" y1="0" x2="7" y2="0" strokeWidth="3.6" />
                    <line x1="-6" y1="13" x2="6" y2="13" />
                  </g>
                </g>

                {/* ==================== TOP-MOUNTED OPTICAL LIGHT (ABOVE GRIPPER) ====================
                    Local +y rotates to screen UP when pointing left (toolDeg ~ 180 deg) */}
                <g>
                  {/* Mounting bracket from gripper carriage up to light rig */}
                  <path
                    d="M 74 30 L 82 48 L 106 48 L 102 30 Z"
                    fill="#fefefe"
                    stroke="#231ccb"
                    strokeWidth="4"
                    strokeLinejoin="round"
                  />
                  <circle cx="92" cy="40" r="3.4" fill="#231ccb" />

                  {/* Finned cylindrical luminaire barrel (centered at y = +48) */}
                  <rect
                    x="84"
                    y="30"
                    width="44"
                    height="36"
                    rx="6"
                    fill="#fefefe"
                    stroke="#231ccb"
                    strokeWidth="4"
                  />
                  <line x1="96" y1="32" x2="96" y2="64" stroke="#231ccb" strokeWidth="2.5" />
                  <line x1="106" y1="32" x2="106" y2="64" stroke="#231ccb" strokeWidth="2.5" />
                  <line x1="116" y1="32" x2="116" y2="64" stroke="#231ccb" strokeWidth="2.5" />

                  {/* Parabolic spotlight hood (centered at y = +48, flares to x = 168) */}
                  <path
                    d="M 126 30 C 140 22, 154 12, 168 6 C 176 28, 176 68, 168 90 C 154 84, 140 74, 126 66 Z"
                    fill="#fefefe"
                    stroke="#231ccb"
                    strokeWidth="4.4"
                    strokeLinejoin="round"
                  />
                  {/* Stippled underside shading on hood */}
                  <path
                    d="M 130 34 C 144 26, 156 18, 166 12 C 156 20, 144 30, 130 40 Z"
                    fill="#231ccb"
                    filter="url(#stipple)"
                    opacity="0.6"
                  />
                  {/* Elliptical reflector mouth at x = 168, y = +48 */}
                  <ellipse
                    cx="168"
                    cy="48"
                    rx="13"
                    ry="42"
                    fill="#fefefe"
                    stroke="#231ccb"
                    strokeWidth="4.2"
                  />
                  <ellipse
                    cx="164"
                    cy="48"
                    rx="9"
                    ry="34"
                    fill="#231ccb"
                    filter="url(#stipple)"
                    opacity="0.56"
                  />
                  {/* Glowing optical emitter dome */}
                  <circle
                    ref={bulbCoreRef}
                    cx="157"
                    cy="48"
                    r="16"
                    fill="#fefefe"
                    stroke="#231ccb"
                    strokeWidth="3.4"
                  />
                </g>

                {/* ==================== +1 DoF: PARALLEL-JAW TACTILE GRIPPER AT THE END ==================== */}
                {/* Linear-rail parallel gripper palm block */}
                <rect
                  x="67"
                  y="-34"
                  width="38"
                  height="68"
                  rx="7"
                  fill="#fefefe"
                  stroke="#231ccb"
                  strokeWidth="4.4"
                />
                {/* Linear guide rail slot & carriage bolts */}
                <line
                  x1="86"
                  y1="-25"
                  x2="86"
                  y2="25"
                  stroke="#231ccb"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                />
                <rect x="78" y="-22" width="16" height="10" rx="2" fill="#231ccb" />
                <rect x="78" y="12" width="16" height="10" rx="2" fill="#231ccb" />

                {/* Upper Parallel Tactile Finger (+1 DoF, slides along +y) */}
                <g ref={gripUpperRef}>
                  <path
                    d="M 103 14 L 134 14 L 146 11 L 194 11 L 204 17 L 196 27 L 136 27 L 103 29 Z"
                    fill="#fefefe"
                    stroke="#231ccb"
                    strokeWidth="4"
                    strokeLinejoin="round"
                  />
                  {/* Tactile fingertip elastomer pad facing inward */}
                  <rect x="148" y="8" width="44" height="7" rx="2" fill="#231ccb" />
                  {/* Mechanical knuckle pins */}
                  <circle cx="116" cy="21" r="3" fill="#231ccb" />
                  <circle cx="136" cy="20" r="2.8" fill="#231ccb" />
                </g>

                {/* Lower Parallel Tactile Finger (+1 DoF, slides along -y) */}
                <g ref={gripLowerRef}>
                  <path
                    d="M 103 -14 L 134 -14 L 146 -11 L 194 -11 L 204 -17 L 196 -27 L 136 -27 L 103 -29 Z"
                    fill="#fefefe"
                    stroke="#231ccb"
                    strokeWidth="4"
                    strokeLinejoin="round"
                  />
                  {/* Tactile fingertip elastomer pad facing inward */}
                  <rect x="148" y="-15" width="44" height="7" rx="2" fill="#231ccb" />
                  {/* Mechanical knuckle pins */}
                  <circle cx="116" cy="-21" r="3" fill="#231ccb" />
                  <circle cx="136" cy="-20" r="2.8" fill="#231ccb" />
                </g>
              </g>
            </g>
          </g>
        </svg>
        <span className="arm__hint">6+1 DoF · parallel gripper &amp; luminaire</span>
      </div>
    </div>
  );
}
