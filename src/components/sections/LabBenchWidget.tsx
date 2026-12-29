"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type LoopPreset = {
  id: string;
  label: string;
  title: string;
  summary: string;
  layers: { name: string; pct: number; rate: string; color: string }[];
  sourceNote: string;
  noteId: string;
};

const PRESETS: LoopPreset[] = [
  {
    id: "tactile",
    label: "Tactile Insertion",
    title: "High-level intent → 6D force wrench",
    summary:
      "Real dexterous assembly rarely relies on pure position targets. High-level vision/VLA sets task intent on GPU, a diffusion policy maps tactile + spatial cues into 6D wrench, and CPU impedance control closes the loop at 1 kHz.",
    layers: [
      { name: "VLA / Vision", pct: 28, rate: "10 Hz", color: "var(--sage)" },
      { name: "6D Diffusion", pct: 58, rate: "50 Hz", color: "var(--accent)" },
      { name: "MPC / Motors", pct: 96, rate: "1000 Hz", color: "var(--text)" },
    ],
    sourceNote: "From notes: End-to-End Robotics Pipelines + TacDiffusion",
    noteId: "robotics-pipelines",
  },
  {
    id: "biped",
    label: "Sim-to-Real RL",
    title: "PPO locomotion across uneven terrain",
    summary:
      "Proprioceptive state & IMU streams feed a trained PPO locomotion policy (85% multi-terrain success at IIT Mandi), bridged to physical joint torque commands through domain randomization and online adaptation.",
    layers: [
      { name: "Terrain Nav", pct: 24, rate: "15 Hz", color: "var(--sage)" },
      { name: "PPO Policy", pct: 64, rate: "50 Hz", color: "var(--accent)" },
      { name: "Joint PD Loop", pct: 92, rate: "500 Hz", color: "var(--text)" },
    ],
    sourceNote: "From work: IIT Mandi Biped RL + BiRoDiff notes",
    noteId: "flow-matching",
  },
  {
    id: "edge",
    label: "Edge NPU Vision",
    title: "Quantized perception under 50 MB",
    summary:
      "Compiling YOLOv8 and ViT+DETR pipelines through ONNX and MemryX neural compilers achieves 45 FPS at 22 ms latency on edge hardware — zero cloud round-trip required.",
    layers: [
      { name: "Camera / Pre", pct: 32, rate: "4 ms", color: "var(--sage)" },
      { name: "MemryX NPU", pct: 74, rate: "14 ms", color: "var(--accent)" },
      { name: "Post / Track", pct: 46, rate: "4 ms", color: "var(--text)" },
    ],
    sourceNote: "From work: UrbanDienst MemryX + VIT Edge Vision",
    noteId: "openvla",
  },
];

export function LabBenchWidget() {
  const [activeId, setActiveId] = useState<string>(PRESETS[0].id);
  const active = PRESETS.find((p) => p.id === activeId) ?? PRESETS[0];

  return (
    <div className="lab-bench">
      <div className="lab-bench__tabs" role="tablist" aria-label="Control loop presets">
        {PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            role="tab"
            aria-selected={preset.id === activeId}
            className={`lab-tab${preset.id === activeId ? " is-active" : ""}`}
            onClick={() => setActiveId(preset.id)}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="lab-bench__grid">
        <div className="lab-diagram" aria-label="Loop frequency breakdown">
          <span className="eyebrow">Control Loop Allocation</span>
          {active.layers.map((layer) => (
            <div key={layer.name} className="lab-diagram__row">
              <span style={{ color: "var(--text-soft)" }}>{layer.name}</span>
              <div className="lab-diagram__bar-track">
                <div
                  className="lab-diagram__bar-fill"
                  style={{ width: `${layer.pct}%`, background: layer.color }}
                />
              </div>
              <span style={{ textAlign: "right", color: "var(--dim)" }}>{layer.rate}</span>
            </div>
          ))}
        </div>

        <div className="lab-note-box">
          <div>
            <h3 className="lab-note-box__title">{active.title}</h3>
            <p className="lab-note-box__copy" style={{ marginTop: 6 }}>
              {active.summary}
            </p>
          </div>
          <div className="lab-note-box__foot">
            <span>{active.sourceNote}</span>
            <Link
              href={`/notes?note=${active.noteId}`}
              style={{ color: "var(--accent)", display: "inline-flex", alignItems: "center", gap: 4, whiteSpace: "nowrap" }}
            >
              <span>Open note</span>
              <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
