export type NoteTopic = "tactile" | "vla" | "diffusion" | "robotics";

export type HandwrittenNote = {
  id: string;
  title: string;
  subtitle: string;
  topic: NoteTopic;
  topicLabel: string;
  date: string;
  source: string;
  /** Path under /public/notes */
  image: string;
  /** Whether the original Samsung Notes page is dark-ruled paper or white paper */
  paperTone: "dark" | "light";
  summary: string;
  takeaways: string[];
  tags: string[];
  accentColor: string;
};

export type PaperLogItem = {
  title: string;
  subtitle: string;
  topic: NoteTopic;
  topicLabel: string;
  date: string;
  kind: "Paper" | "Course" | "Lab Note";
  noteId?: string;
};

/**
 * Curated handwritten & annotated robot learning notes sourced directly
 * from Pranav's Samsung Notes (Robotics, Deep RL, & Research Papers folders).
 */
export const featuredNotes: HandwrittenNote[] = [
  {
    id: "pi1",
    title: "π₁ — Action-Native Pre-training",
    subtitle: "Long-horizon reasoning & dexterous control",
    topic: "vla",
    topicLabel: "VLA & Policies",
    date: "Dec 2026",
    source: "Physical Intelligence · Paper Notes",
    image: "/notes/pi1.jpg",
    paperTone: "light",
    summary:
      "Action treated as a first-class modality from the start of pre-training rather than a late add-on to a frozen VLM.",
    takeaways: [
      "Starts from a text-only language model (Qwen3 8B) and trains a vision encoder from scratch jointly with actions on internet, egocentric human video, and robot data.",
      "Single generation expert predicts continuous actions and future video jointly — video prediction is training-only, so it adds zero inference overhead.",
      "Integrates RL directly into pre-training via an attached value expert that scores action advantages in a loop.",
    ],
    tags: ["VLA", "Action-Native", "Value Expert", "RL Pre-training"],
    accentColor: "#b4532a",
  },
  {
    id: "tacdiffusion",
    title: "TacDiffusion",
    subtitle: "Force-domain diffusion for sub-mm assembly",
    topic: "tactile",
    topicLabel: "Tactile Sensing",
    date: "Sep 2026",
    source: "Tactile Manipulation · Paper Notes",
    image: "/notes/tacdiffusion.jpg",
    paperTone: "dark",
    summary:
      "Generates 6D wrench commands (3D force + 3D torque) instead of brittle position targets, replacing hand-tuned insertion subtrees with a single diffusion policy.",
    takeaways: [
      "Sub-millimeter assembly fails under pure position control; force-domain diffusion transfers zero-shot from a single task to novel geometries.",
      "Processes tactile + spatial observations to output direct 6D wrench actions.",
      "Compares Behavior Trees vs. State Machines: swaps fragile wiggle/force-threshold fallback subtrees for a clean diffusion insertion block.",
    ],
    tags: ["6D Wrench", "Diffusion Policy", "Behavior Trees", "Force Control"],
    accentColor: "#d94f70",
  },
  {
    id: "touchscale",
    title: "TouchScale",
    subtitle: "500 hours of large-scale tactile interaction",
    topic: "tactile",
    topicLabel: "Tactile Sensing",
    date: "Oct 2026",
    source: "Tactile Scaling · Paper Notes",
    image: "/notes/touchscale.jpg",
    paperTone: "dark",
    summary:
      "Vision alone does not measure contact forces. TouchScale collects 87,000 episodes across 2,000 tasks using capacitive e-skin gloves (880 taxels each).",
    takeaways: [
      "Combines egocentric context views with wrist cameras revealing finger approach, wrap, and contact geometry.",
      "TouchAnything predicts touch directly from vision and tests cross-sensor transfer to unseen tactile hardware.",
      "Hiera-B & N0 test whether learning tactile dynamics sharpens visual encoders and teaches robot policies to predict future contact changes.",
    ],
    tags: ["Capacitive E-Skin", "880 Taxels", "Cross-Sensor Transfer", "Scaling"],
    accentColor: "#c87d28",
  },
  {
    id: "openvla",
    title: "VLAs, OpenVLA & π₀",
    subtitle: "Architecture breakdown: VLM + Diffusion Transformer",
    topic: "vla",
    topicLabel: "VLA & Policies",
    date: "Sep 2026",
    source: "Generalist Policies · Architecture Sketch",
    image: "/notes/openvla.jpg",
    paperTone: "dark",
    summary:
      "Visual map of how Vision-Language-Action stacks pair a visual backbone + LLM with action tokenizers or diffusion heads to turn noise into robot actions.",
    takeaways: [
      "Maps the practical split: single-task fine-tuning at home (SmolVLA, LeRobot, GR00T, π₀) vs. cross-embodiment pre-training at frontier labs (π₀.₅).",
      "Breaks down π₀ trained on Open X-Embodiment: SigLIP vision backbone + Gemma LLM + FAST action tokenization.",
      "Core hacking takeaway: master clean single-task policy training before scaling up to full generalist VLAs.",
    ],
    tags: ["OpenVLA", "π₀", "SigLIP", "FAST Tokens", "LeRobot"],
    accentColor: "#2c7a62",
  },
  {
    id: "act",
    title: "ACT — Action Chunking with Transformers",
    subtitle: "CVAE + Transformer encoder-decoder for imitation",
    topic: "vla",
    topicLabel: "VLA & Policies",
    date: "Aug 2026",
    source: "ALOHA / Imitation Learning · Paper Notes",
    image: "/notes/act.jpg",
    paperTone: "dark",
    summary:
      "Predicts chunks of k future actions instead of single steps to break compounding error in behavioral cloning, using a VAE latent z for multimodal trajectories.",
    takeaways: [
      "Processes multi-camera ResNet-18 visual features alongside proprioceptive joint positions.",
      "Variational encoder compresses a full action chunk into a latent style variable z so the decoder models multimodal human demos cleanly.",
      "Outputs action chunks of shape [batch, chunk_size, num_dof] for smooth, low-jitter execution on low-cost arms.",
    ],
    tags: ["Imitation Learning", "CVAE", "Action Chunking", "ResNet-18"],
    accentColor: "#3b6ea5",
  },
  {
    id: "flow-matching",
    title: "Flow Matching & Diffusion (MIT 6.S184)",
    subtitle: "ODE vector fields, flows, and Euler simulation",
    topic: "diffusion",
    topicLabel: "Diffusion & Math",
    date: "Oct 2026",
    source: "MIT 6.S184 · Handwritten Derivations",
    image: "/notes/flow-matching.jpg",
    paperTone: "dark",
    summary:
      "First-principles derivations of continuous-time flow models mapping noise distributions to data manifolds via learned velocity fields u_t(x).",
    takeaways: [
      "Formulates generative trajectories X:[0,1] → R^d governed by ODE dX_t/dt = u_t(X_t) with flow map ψ_t(x_0).",
      "Works through the closed-form linear ODE proof u_t(x) = -θx ⇒ ψ_t(x_0) = exp(-θt)x_0.",
      "Step-by-step Euler integration algorithm for sampling continuous trajectories — directly transferable to flow-matching robot policies.",
    ],
    tags: ["Flow Matching", "ODEs", "Vector Fields", "Generative Control"],
    accentColor: "#9c4d7a",
  },
  {
    id: "robotics-pipelines",
    title: "End-to-End Robotics Pipelines",
    subtitle: "Hierarchical GPU/CPU loops & why tactile data is gold",
    topic: "robotics",
    topicLabel: "Robotics Hacking",
    date: "Mar 2026",
    source: "Field Architecture Notes",
    image: "/notes/robotics-pipelines.jpg",
    paperTone: "dark",
    summary:
      "Why real robots rarely run pure monolithic end-to-end loops — splitting high-level cognitive intent (GPU) from high-rate MPC & motor control (CPU).",
    takeaways: [
      "High-level (GPU) predicts hand poses & task intentions; low-level (CPU / MPC) regulates joint angles, velocities, and motor torques.",
      "Online motor adaptation: adapting cleanly to unexpected contact perturbations without retraining the policy.",
      "Tactile data is gold: log slip detection, contact force patterns, surface friction, and IMU streams separately from vision.",
    ],
    tags: ["System Architecture", "MPC", "Tactile Data", "IMU Logging"],
    accentColor: "#2c5e4f",
  },
  {
    id: "modern-robotics",
    title: "Modern Robotics — C-Space & Rigid Motions",
    subtitle: "Grübler's formula, constraints & SO(3) rotations",
    topic: "robotics",
    topicLabel: "Robotics Hacking",
    date: "Oct 2026",
    source: "Lynch & Park · Ch 2, 3 & 4 Notes",
    image: "/notes/modern-robotics.jpg",
    paperTone: "dark",
    summary:
      "Core kinematics foundations: degrees of freedom via Grübler's formula, holonomic vs. nonholonomic constraints, workspace vs. taskspace, and rotation matrices.",
    takeaways: [
      "Topology vs. Representation: topology is the physical shape (Earth), while representation is the coordinate map drawn over it.",
      "Holonomic constraints restrict reachable configurations (train on a track); nonholonomic constraints restrict instantaneous velocities (rolling coin).",
      "Rigid-body orientation frames R_sb ∈ SO(3) satisfying R^T R = I and det(R) = 1, leading into 3R forward kinematics.",
    ],
    tags: ["Kinematics", "SO(3)", "Grübler's Formula", "C-Space"],
    accentColor: "#5b629c",
  },
];

export const paperReadingLog: PaperLogItem[] = [
  {
    title: "π₁: Action-Native Pre-training",
    subtitle: "Joint vision + action pre-training from Qwen3 8B with an RL value expert",
    topic: "vla",
    topicLabel: "VLA",
    date: "Dec 2026",
    kind: "Paper",
    noteId: "pi1",
  },
  {
    title: "ManiWAV",
    subtitle: "Ear-in-hand audio-visual policy learning for contact-rich manipulation",
    topic: "tactile",
    topicLabel: "Tactile",
    date: "Dec 2026",
    kind: "Paper",
  },
  {
    title: "N0-VTLA / Neo-VTLA",
    subtitle: "Vision-tactile-language-action fusion for dexterous contact tasks",
    topic: "tactile",
    topicLabel: "Tactile",
    date: "Dec 2026",
    kind: "Paper",
  },
  {
    title: "FastUMI & FastUMI-100k",
    subtitle: "Scalable hardware-agnostic human demonstration collection for manipulation",
    topic: "robotics",
    topicLabel: "Robotics",
    date: "Nov 2026",
    kind: "Paper",
  },
  {
    title: "MolmoAct & GRIT",
    subtitle: "Grounded spatial reasoning and action trace modeling in multimodal policies",
    topic: "vla",
    topicLabel: "VLA",
    date: "Nov 2026",
    kind: "Paper",
  },
  {
    title: "HaWoR",
    subtitle: "Hand reconstruction in world space from egocentric video streams",
    topic: "robotics",
    topicLabel: "Robotics",
    date: "Oct 2026",
    kind: "Paper",
  },
  {
    title: "MIT 6.S184 — Flow Matching & Diffusion",
    subtitle: "Continuous-time vector fields, probability paths, and ODE samplers",
    topic: "diffusion",
    topicLabel: "Diffusion",
    date: "Oct 2026",
    kind: "Course",
    noteId: "flow-matching",
  },
  {
    title: "TouchScale",
    subtitle: "500 hrs / 87k episodes of capacitive e-skin tactile scaling (880 taxels)",
    topic: "tactile",
    topicLabel: "Tactile",
    date: "Oct 2026",
    kind: "Paper",
    noteId: "touchscale",
  },
  {
    title: "X-Tokenizer",
    subtitle: "Cross-embodiment action tokenization across Franka, UR5, WidowX, UMI, AgiBot",
    topic: "vla",
    topicLabel: "VLA",
    date: "Oct 2026",
    kind: "Paper",
  },
  {
    title: "SlipSense & GRASP Taxonomy",
    subtitle: "Incipient slip detection and human grasp taxonomy for dexterous hands",
    topic: "tactile",
    topicLabel: "Tactile",
    date: "Oct 2026",
    kind: "Paper",
  },
  {
    title: "TacDiffusion & Reactive Diffusion Policy",
    subtitle: "6D force-wrench diffusion policies and fast closed-loop tactile reactivity",
    topic: "tactile",
    topicLabel: "Tactile",
    date: "Sep 2026",
    kind: "Paper",
    noteId: "tacdiffusion",
  },
  {
    title: "FuSe, TacVLA & Realtime-VLA FLASH",
    subtitle: "Multisensory fine-tuning and asynchronous fast-slow VLA inference",
    topic: "vla",
    topicLabel: "VLA",
    date: "Sep 2026",
    kind: "Paper",
  },
  {
    title: "OpenVLA, OCTO & ACT",
    subtitle: "Action chunking transformers and open generalist manipulation baselines",
    topic: "vla",
    topicLabel: "VLA",
    date: "Aug 2026",
    kind: "Paper",
    noteId: "act",
  },
  {
    title: "Modern Robotics & CS 285 Deep RL",
    subtitle: "Kinematics, SO(3)/SE(3), policy gradients, and offline RL foundations",
    topic: "robotics",
    topicLabel: "Robotics",
    date: "Oct 2026",
    kind: "Course",
    noteId: "modern-robotics",
  },
  {
    title: "eFlesh & Tactile-VLA",
    subtitle: "Open-source magnetic tactile skin and tactile-conditioned robot policies",
    topic: "tactile",
    topicLabel: "Tactile",
    date: "May 2026",
    kind: "Lab Note",
  },
  {
    title: "TD-MPC2 & BiRoDiff",
    subtitle: "Latent world models for continuous control and bipedal diffusion locomotion",
    topic: "diffusion",
    topicLabel: "Diffusion",
    date: "Sep 2025",
    kind: "Paper",
  },
];
