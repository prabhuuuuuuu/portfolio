"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { TopoSection } from "@/components/portfolio/TrailElements";

type ScenarioKey = "rigid" | "fragile";

type StageRow = {
  id: string;
  cat: string;
  color: string;
  name: string;
  ms: number;
  status: "kept" | "adjusted" | "aborted";
  detail: string;
};

export function FlagshipShowcase() {
  const [scenario, setScenario] = useState<ScenarioKey>("rigid");
  const [closureMargin, setClosureMargin] = useState(15);

  const sim = useMemo(() => {
    const basePlan = scenario === "rigid" ? 210 : 240;
    const baseIk = 18;
    const criticMs = 95;

    // Determine FSM outcome based on closure boost slider (0% to 35%)
    const needsRetry = closureMargin < 22;
    const safeAbort = scenario === "fragile" && closureMargin > 28;
    const attempts = safeAbort ? 2 : needsRetry ? 2 : 1;
    const retryMs = attempts > 1 ? 115 : 0;
    const totalMs = basePlan + baseIk + criticMs + retryMs;

    const outcomeLabel = safeAbort
      ? "Safe abort (slip risk)"
      : attempts === 1
        ? "Locked on attempt 1"
        : `Bounded re-grasp (+${closureMargin}%)`;

    const rows: StageRow[] = [
      {
        id: "plan",
        cat: "VLA PLAN",
        color: "#6cc4dc",
        name: "Qwen2.5-VL-3B grasp target & approach pose",
        ms: basePlan,
        status: "kept",
        detail: `${basePlan} ms`,
      },
      {
        id: "ik",
        cat: "IK BRIDGE",
        color: "#6fd08c",
        name: "Deterministic inverse kinematics via ESP32-C6",
        ms: baseIk,
        status: "kept",
        detail: `${baseIk} ms`,
      },
      {
        id: "critic",
        cat: "CRITIC",
        color: "#a99cf5",
        name: "Async Moondream2 wrist-camera contact verification",
        ms: criticMs,
        status: safeAbort ? "aborted" : "kept",
        detail: safeAbort ? "FAIL" : `${criticMs} ms`,
      },
      {
        id: "fsm",
        cat: "FSM RETRY",
        color: "#e8955a",
        name:
          attempts > 1
            ? safeAbort
              ? "Exceeds fragile force bound -> safe retract"
              : `Bounded re-grasp (+${closureMargin}% closure, max 2)`
            : "No retry needed, object seated cleanly",
        ms: retryMs,
        status: safeAbort ? "aborted" : attempts > 1 ? "adjusted" : "kept",
        detail: safeAbort ? "ABORT" : attempts > 1 ? `Attempt 2/2` : "Skipped",
      },
    ];

    return {
      totalMs,
      attempts,
      safeAbort,
      outcomeLabel,
      rows,
      pctPlan: Math.round((basePlan / totalMs) * 100),
      pctIk: Math.max(6, Math.round((baseIk / totalMs) * 100)),
      pctCritic: Math.round((criticMs / totalMs) * 100),
      pctRetry: Math.max(0, Math.round((retryMs / totalMs) * 100)),
    };
  }, [scenario, closureMargin]);

  return (
    <TopoSection className="wrap statement">
      <div className="statement-grid">
        {/* Left column: Pitch + CTAs + Live Code Card */}
        <div className="pitch">
          <div className="pitch-eyebrow">
            <span className="live-dot" aria-hidden />
            <span>Featured build · Look Before You Retry (LBYR)</span>
          </div>

          <h2 className="pitch-title">
            When a robot grasp slips, blind retries just fail faster.
          </h2>

          <p className="pitch-lede">
            LBYR runs an edge-native VLA loop on Jetson Orin 16GB: Qwen2.5-VL-3B plans the grasp,
            an ESP32-C6 bridge executes deterministic IK, and an asynchronous Moondream2
            wrist-camera critic triggers bounded re-grasps or safe aborts.
          </p>

          <div className="pitch-links">
            <a
              href="https://github.com/prabhuuuuuuu/LookBeforeYouTry"
              target="_blank"
              rel="noopener noreferrer"
              className="mbtn mbtn--primary"
            >
              <span>Source on GitHub</span>
              <ArrowUpRight size={14} />
            </a>
            <Link href="/notes" className="mbtn">
              Read robot learning notes
            </Link>
          </div>

          <div className="snip">
            <div className="snip-head">
              <span>lbyr_fsm.py</span>
              <span>follows the slider</span>
            </div>
            <pre className="snip-code">
              <code>
                <span className="tok-kw">def</span>{" "}
                <span className="tok-fn">execute_grasp</span>(pose, closure_boost=
                <span className="tok-hi">+{closureMargin}%</span>):{"\n"}
                {"  "}ik_bridge.<span className="tok-fn">move</span>(pose, mode=
                <span className="tok-str">&quot;{scenario}&quot;</span>){"\n"}
                {"  "}verdict = moondream2.<span className="tok-fn">inspect_wrist</span>(){"\n"}
                {"  "}
                <span className="tok-kw">if</span> verdict.ok:{" "}
                <span className="tok-kw">return</span>{" "}
                <span className={sim.attempts === 1 ? "tok-hi" : "tok-str"}>&quot;LOCKED&quot;</span>
                {"\n"}
                {"  "}
                <span className="tok-kw">if</span> attempt &lt; 2{" "}
                <span className="tok-kw">and</span>{" "}
                <span className={sim.safeAbort ? "tok-err" : "tok-hi"}>
                  {sim.safeAbort ? "force_limit_exceeded" : "within_safety_bound"}
                </span>
                :{"\n"}
                {"    "}
                <span className="tok-kw">return</span>{" "}
                <span className={sim.safeAbort ? "tok-err" : "tok-hi"}>
                  {sim.safeAbort ? 'safe_abort("retract")' : `regrasp(+${closureMargin}%)`}
                </span>
              </code>
            </pre>
          </div>
        </div>

        {/* Right column: Interactive Visual Critic Simulator */}
        <figure className="demo" aria-label="Interactive LBYR Grasp Critic Simulator">
          <div className="demo-top">
            <span className="demo-eyebrow">INTERACTIVE LOOP · JETSON ORIN 16GB</span>
            <span className={`demo-pill${sim.safeAbort ? " is-abort" : ""}`}>
              {sim.outcomeLabel}
            </span>
          </div>

          <h3 className="demo-title">Wrist-camera critic &amp; bounded retry</h3>

          <div className="demo-controls">
            <div className="seg-toggle" role="group" aria-label="Object scenario">
              <button
                type="button"
                className={scenario === "rigid" ? "is-active" : ""}
                onClick={() => setScenario("rigid")}
              >
                Rigid object
              </button>
              <button
                type="button"
                className={scenario === "fragile" ? "is-active" : ""}
                onClick={() => setScenario("fragile")}
              >
                Fragile cup
              </button>
            </div>

            <label className="demo-slider">
              <span className="demo-slider__head">
                <span>Re-grasp closure delta</span>
                <strong>+{closureMargin}%</strong>
              </span>
              <input
                type="range"
                min={5}
                max={35}
                step={5}
                value={closureMargin}
                onChange={(e) => setClosureMargin(Number(e.target.value))}
              />
            </label>
          </div>

          {/* Color-coded stacked stage budget bar */}
          <div className="demo-meter" aria-hidden>
            <span style={{ width: `${sim.pctPlan}%`, background: "#6cc4dc" }} />
            <span style={{ width: `${sim.pctIk}%`, background: "#6fd08c" }} />
            <span style={{ width: `${sim.pctCritic}%`, background: "#a99cf5" }} />
            {sim.pctRetry > 0 && (
              <span
                className="demo-meter__hatched"
                style={{
                  width: `${sim.pctRetry}%`,
                  background: sim.safeAbort ? "#e5484d" : "#e8955a",
                }}
              />
            )}
          </div>

          <div className="demo-meta-row">
            <span>Cycle time: {sim.totalMs} ms</span>
            <span>Attempts: {sim.attempts} / 2 max</span>
          </div>

          {/* Stage allocation list */}
          <ul className="demo-rows">
            {sim.rows.map((row) => (
              <li
                key={row.id}
                className={`demo-row${row.status === "aborted" ? " is-aborted" : ""}`}
              >
                <span className="demo-row__sq" style={{ background: row.color }} aria-hidden />
                <span className="demo-row__cat">{row.cat}</span>
                <span className="demo-row__name">{row.name}</span>
                <span className={`demo-row__stat is-${row.status}`}>{row.detail}</span>
              </li>
            ))}
          </ul>

          <figcaption className="demo-foot">
            <span>Bounded FSM prevents infinite grasp thrashing on edge hardware.</span>
            <a
              href="https://github.com/prabhuuuuuuu/LookBeforeYouTry"
              target="_blank"
              rel="noopener noreferrer"
            >
              Inspect repo ↗
            </a>
          </figcaption>
        </figure>
      </div>
    </TopoSection>
  );
}
