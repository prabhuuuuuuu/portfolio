import { paperReadingLog } from "@/lib/research-notes-data";
import samsungNotesManifest from "./samsung-notes-manifest.json";

export type SectionId =
  | "experience"
  | "projects"
  | "writings"
  | "journey"
  | "recs";

export type MenuItem = {
  id: SectionId;
  mark: string;
  label: string;
};

export const MENU_ITEMS: MenuItem[] = [
  { id: "experience", mark: "i", label: "experience" },
  { id: "projects", mark: "ii", label: "projects" },
  { id: "writings", mark: "iii", label: "writings" },
  { id: "journey", mark: "iv", label: "journey" },
  { id: "recs", mark: "v", label: "recs" },
];

export const OWNER = {
  name: "Pranav Prashant Shewale",
  fullName: "Pranav Prashant Shewale",
  greeting: "hello, i’m",
  tagline: "Physical AI researcher & Co-Founder/CTO at Sentrix Robotics.",
  email: "pranavprashantshewale@gmail.com",
  resumeHref: "/pranav-prashant-shewale-resume.pdf",
  location: "Chennai, India",
};

export type SocialEntry = {
  id: string;
  label: string;
  value: string;
  href: string;
  icon: "xlogo" | "github" | "linkedin" | "globe" | "file" | "mail";
  download?: boolean;
};

export const SOCIAL_ENTRIES: SocialEntry[] = [
  {
    id: "x",
    label: "X",
    value: "@prnvprshnt",
    href: "https://x.com/prnvprshnt",
    icon: "xlogo",
  },
  {
    id: "github",
    label: "GitHub",
    value: "prabhuuuuuuu",
    href: "https://github.com/prabhuuuuuuu",
    icon: "github",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "in/pranav-shewale",
    href: "https://www.linkedin.com/in/pranav-shewale/",
    icon: "linkedin",
  },
  {
    id: "sentrix",
    label: "Sentrix Robotics",
    value: "sentrixrobotics.com",
    href: "https://sentrixrobotics.com/",
    icon: "globe",
  },
  {
    id: "resume",
    label: "Résumé (PDF)",
    value: "pranav-prashant-shewale-resume.pdf",
    href: "/pranav-prashant-shewale-resume.pdf",
    icon: "file",
  },
];

export type ExperienceCard = {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  metric: string;
  bullets: string[];
  tags: string[];
  href?: string;
  linkLabel?: string;
};

export const EXPERIENCE_CARDS: ExperienceCard[] = [
  {
    id: "sentrix",
    organization: "Sentrix Robotics",
    role: "Co-Founder, CTO & Researcher",
    period: "Mar 2026 – Present",
    location: "Chennai, India",
    current: true,
    metric: "Tactile UMI",
    bullets: [
      "Leading R&D of high-fidelity tactile sensing and motion-capture gloves for multimodal human manipulation data collection and dexterous robot learning.",
      "Developing a tactile UMI (Universal Manipulation Interface) for capturing rich contact, force, and manipulation data for robotic data collection.",
    ],
    tags: ["Tactile Sensing", "UMI", "PyTorch", "Hardware R&D"],
    href: "https://sentrixrobotics.com/",
    linkLabel: "sentrixrobotics.com",
  },
  {
    id: "mjak",
    organization: "MJAK Labs",
    role: "Physical AI Research Fellow",
    period: "Present",
    location: "Stealth / Open Source",
    current: true,
    metric: "Physical AI",
    bullets: [
      "Researching and developing open-source Physical AI and robotics systems, focusing on experimental robotic platforms and hardware-software integration; projects currently in stealth.",
    ],
    tags: ["Physical AI", "Open Source", "Robotics Systems"],
    href: "https://mjak.in",
    linkLabel: "mjak.in",
  },
  {
    id: "bonzai",
    organization: "Bonzai",
    role: "AI Engineer / SDE Intern",
    period: "May 2026 – Jul 2026",
    location: "Remote",
    metric: "AWS Inference APIs",
    bullets: [
      "Built automated Python pipelines to extract and structure Shopify data into AWS databases for AI model training; developed scalable inference APIs and CI/CD infrastructure.",
    ],
    tags: ["Python", "AWS", "Inference APIs", "CI/CD"],
  },
  {
    id: "urbandienst",
    organization: "UrbanDienst",
    role: "Computer Vision Intern",
    period: "Nov 2025 – Feb 2026",
    location: "Remote",
    metric: "45 FPS · 22 ms",
    bullets: [
      "Deployed quantized YOLOv8 on MemryX edge accelerators, achieving 45 FPS, 22 ms latency, and sub-50 MB memory footprint for real-time inference.",
    ],
    tags: ["YOLOv8", "MemryX NPU", "Quantization", "Edge"],
  },
  {
    id: "iitmandi",
    organization: "IIT Mandi",
    role: "Artificial Intelligence + Robotics Intern",
    period: "Apr 2025 – Oct 2025",
    location: "Mandi, HP",
    metric: "92.0% acc · 85% PPO",
    bullets: [
      "Co-authored TongueSight, an AI diagnostic pipeline using YOLOv8, Mask2Former, and EfficientNet-B0/ResNet feature extraction; achieved 92.0% accuracy, outperforming TongueNet and Cv-Swin Transformer.",
      "Built a PPO locomotion policy for bipedal robotics achieving 85% multi-terrain success and +18% F1 via self-supervised learning.",
    ],
    tags: ["PPO", "YOLOv8", "Mask2Former", "ICVGIP 2025"],
    href: "https://dl.acm.org/doi/10.1145/3774521.3774545",
    linkLabel: "ICVGIP 2025 paper",
  },
  {
    id: "vit",
    organization: "VIT Chennai",
    role: "AI Research Intern",
    period: "Sep 2024 – Dec 2024",
    location: "Chennai, India",
    metric: "0.87 mAP @ 30 FPS",
    bullets: [
      "Deployed 30 FPS waste-sorting inference at 0.87 mAP using a quantized ViT + DETR ONNX pipeline on Raspberry Pi.",
      "Built a 25 FPS behavioral tracking perception stack using YOLOv8 + StrongSORT.",
    ],
    tags: ["ViT", "DETR", "ONNX", "Raspberry Pi"],
  },
];

export const PUBLICATION = {
  venue: "ICVGIP 2025 · 14th Int. Conf. on Graphics, Vision & Image Processing",
  title:
    "TongueSight: AI-Powered Tongue Analysis for Digitizing Traditional Medicine Diagnostics",
  summary:
    "Co-authored a hybrid YOLOv8 + Mask2Former + EfficientNet-B0/ResNet diagnostic pipeline achieving 92.0% accuracy with a modular architecture engineered for mobile and edge deployment.",
  href: "https://dl.acm.org/doi/10.1145/3774521.3774545",
};

export const EDUCATION = [
  {
    institution: "VIT Chennai",
    degree: "BTech in Computer Science & Engineering",
    period: "Jul 2024 – Present",
    score: "GPA 8.27 / 10.0",
  },
  {
    institution: "SBS College, Karad",
    degree: "PCM (HSC Board)",
    period: "2022 – 2024",
    score: "84.66%",
  },
  {
    institution: "Tilak Highschool, Karad",
    degree: "SSC Board",
    period: "2020 – 2022",
    score: "97.40%",
  },
];

export const STACK_GROUPS = [
  {
    title: "Physical AI & Robotics",
    items: [
      "Tactile Sensing",
      "Multimodal Data Collection",
      "Motion Capture",
      "Robot Manipulation",
      "Reinforcement Learning (PPO)",
      "Sensor Processing",
    ],
  },
  {
    title: "ML/DL & Computer Vision",
    items: [
      "PyTorch",
      "TensorFlow",
      "YOLOv8",
      "Vision Transformers",
      "DETR",
      "Mask2Former",
      "OpenCV",
      "ONNX",
      "CNNs",
    ],
  },
  {
    title: "Systems & Deployment",
    items: [
      "NVIDIA Jetson Orin",
      "MemryX",
      "Raspberry Pi",
      "ESP32-C6",
      "Docker",
      "FastAPI",
      "WebSockets",
      "TensorFlow Lite",
    ],
  },
  {
    title: "Programming",
    items: ["Python", "C / C++", "Java", "SQL"],
  },
];

export type ShowcaseProject = {
  id: string;
  numeral: string;
  name: string;
  badge: string;
  year: string;
  oneLiner: string;
  href?: string;
  linkLabel?: string;
  cardCaption: string;
  cardTitle: string;
  cardBody: string;
  image?: string;
  tags: string[];
};

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: "lbyr",
    numeral: "i",
    name: "Look Before You Retry",
    badge: "Jetson Orin 16GB · Edge VLA",
    year: "2026",
    oneLiner:
      "Edge-native VLA architecture combining Qwen2.5-VL-3B for natural-language manipulation planning with deterministic IK and taught-pose execution over an ESP32-C6 bridge.",
    href: "https://github.com/prabhuuuuuuu/LookBeforeYouTry",
    linkLabel: "see it on GitHub",
    cardCaption: "architecture & critic loop",
    cardTitle: "Asynchronous Moondream2 Visual Critic",
    cardBody:
      "A wrist-mounted Trinet camera classifies grasp states at FSM checkpoints and triggers bounded re-grasp policies (+15% gripper closure, up to 2 retries) or safe aborts, all running locally on Orin 16GB.",
    image: "/images/work-lbyr.jpg",
    tags: ["Qwen2.5-VL-3B", "Moondream2", "ESP32-C6", "IK / FSM"],
  },
  {
    id: "drywall",
    numeral: "ii",
    name: "VLM-Prompted Drywall Segmentation",
    badge: "0.605 mIoU · 36.2 ms/img",
    year: "2026",
    oneLiner:
      "Fine-tuned CLIPSeg for text-conditioned binary segmentation of drywall cracks and taping areas directly from natural-language prompts without a separate detection stage.",
    href: "https://github.com/prabhuuuuuuu/vlm-prompted-segmentation-drywall",
    linkLabel: "see it on GitHub",
    cardCaption: "training & evaluation",
    cardTitle: "Frozen CLIP + FiLM Decoder + BCE-Dice",
    cardBody:
      "Built on Roboflow datasets with frozen CLIP encoders and a fine-tuned FiLM decoder. Reaches 0.605 mIoU on taping areas and 0.518 mIoU on cracks at 36.2 ms/image on a T4 GPU.",
    image: "/images/work-drywall.jpg",
    tags: ["CLIPSeg", "FiLM Decoder", "PyTorch", "BCE-Dice"],
  },
  {
    id: "colddraft",
    numeral: "iii",
    name: "ColdDraft",
    badge: "Llama 3 · FastAPI",
    year: "2025",
    oneLiner:
      "AI research discovery & outreach engine that scans faculty directories and ranks researchers by technical alignment using TF-IDF and cosine similarity.",
    href: "https://cold-draft.vercel.app",
    linkLabel: "try it at cold-draft.vercel.app",
    cardCaption: "pipeline notes",
    cardTitle: "Multi-threaded Scraping & Agent Outreach",
    cardBody:
      "Pairs concurrent directory ingestion with TF-IDF alignment ranking and Llama 3 agent workflows served through FastAPI to draft high-signal, lab-specific outreach.",
    image: "/images/work-colddraft.jpg",
    tags: ["Llama 3", "FastAPI", "TF-IDF", "Cosine Similarity"],
  },
  {
    id: "tonguesight",
    numeral: "iv",
    name: "TongueSight",
    badge: "92.0% accuracy · ICVGIP 2025",
    year: "2025",
    oneLiner:
      "Hybrid deep-learning diagnostic vision pipeline co-authored at IIT Mandi combining YOLOv8 detection, Mask2Former segmentation, and EfficientNet-B0/ResNet feature extraction.",
    href: "https://dl.acm.org/doi/10.1145/3774521.3774545",
    linkLabel: "read the ACM DL paper",
    cardCaption: "published result",
    cardTitle: "Outperforming TongueNet & Cv-Swin",
    cardBody:
      "Published at the 14th International Conference on Graphics, Vision and Image Processing (ICVGIP 2025). Modularized specifically for low-latency mobile and edge diagnostics.",
    tags: ["YOLOv8", "Mask2Former", "EfficientNet-B0", "ACM DL"],
  },
  {
    id: "waste-sorting",
    numeral: "v",
    name: "Edge Waste Sorting Vision",
    badge: "0.87 mAP · 30 FPS",
    year: "2024",
    oneLiner:
      "Material classification running on constrained edge hardware so sorting decisions happen directly on the robot without any cloud round-trip.",
    cardCaption: "edge deployment",
    cardTitle: "Quantized ViT + DETR via ONNX",
    cardBody:
      "Exported and quantized a Vision Transformer + DETR pipeline to ONNX Runtime on Raspberry Pi, holding 0.87 mAP at a steady 30 FPS.",
    tags: ["ViT", "DETR", "ONNX", "Raspberry Pi"],
  },
  {
    id: "driver-fatigue",
    numeral: "vi",
    name: "Driver Fatigue Detection",
    badge: "95% acc · <50 ms",
    year: "2024",
    oneLiner:
      "Real-time in-cabin eye closure, yawning, and head-pose drift monitor designed to alert drivers early on low-power Raspberry Pi hardware.",
    href: "https://github.com/prabhuuuuuuu/driver_fatigue",
    linkLabel: "see it on GitHub",
    cardCaption: "field benchmark",
    cardTitle: "Sub-50 ms MobileNetV2 Inference",
    cardBody:
      "Combines OpenCV facial landmark tracking with a TensorFlow MobileNetV2 classifier running continuously at 30 FPS with <50 ms end-to-end latency.",
    tags: ["TensorFlow", "MobileNetV2", "OpenCV", "Raspberry Pi"],
  },
  {
    id: "fleetpulse",
    numeral: "vii",
    name: "FleetPulse",
    badge: "0.98 ROC-AUC",
    year: "2025",
    oneLiner:
      "Guarded text-to-SQL telemetry assistant over DuckDB paired with an IsolationForest anomaly detector so operators can interrogate fleet data in plain English.",
    href: "https://github.com/prabhuuuuuuu/fleetpulse",
    linkLabel: "see it on GitHub",
    cardCaption: "anomaly & SQL stack",
    cardTitle: "DuckDB + Groq + IsolationForest",
    cardBody:
      "Turns natural-language fleet queries into validated DuckDB SQL and narrates anomaly flags detected at 0.98 ROC-AUC in a single interactive dashboard.",
    tags: ["DuckDB", "LangChain", "Groq", "scikit-learn"],
  },
];

export type WritingEntry = {
  slug: string;
  title: string;
  subtitle: string;
  folder: string;
  topic: string;
  topicLabel: string;
  date: string;
  year: string;
  source: string;
  readMin: string;
  notePages: number;
  pdfPath: string | null;
  pdfPages: number;
  pdfMb: number;
  coverImage: string | null;
  galleryImages: string[];
  summary: string;
  takeaways: string[];
  tags: string[];
  image: string;
};

type ManifestNote = {
  slug: string;
  title: string;
  subtitle: string;
  folder: string;
  topic: string;
  topicLabel: string;
  date: string;
  year: string;
  notePages: number;
  pdfPath: string | null;
  pdfPages: number;
  pdfMb: number;
  coverImage: string | null;
  galleryImages: string[];
  summary: string;
  takeaways: string[];
  tags: string[];
};

export const WRITING_ENTRIES: WritingEntry[] = (
  samsungNotesManifest as ManifestNote[]
).map((note) => ({
  ...note,
  source: note.pdfPages > 0 ? `${note.pdfPages}p pdf` : `${note.notePages}p notes`,
  readMin:
    note.pdfPages > 0
      ? `${note.pdfPages} pages`
      : `${Math.max(2, note.notePages)} pages`,
  image: note.coverImage ?? note.galleryImages[0] ?? "/notes/pi1.jpg",
}));

export type JourneyStop = {
  id: string;
  numeral: string;
  place: string;
  what: string;
  why?: string;
  whyPrompt?: string;
  artKey: "karad" | "vit" | "iitmandi" | "edge" | "sentrix" | "mjak";
};

export const JOURNEY_STOPS: JourneyStop[] = [
  {
    id: "karad",
    numeral: "i",
    place: "Karad, Maharashtra",
    what: "where it started: Tilak Highschool (97.4%) & SBS College",
    artKey: "karad",
  },
  {
    id: "vit",
    numeral: "ii",
    place: "VIT Chennai",
    what: "BTech CSE · first edge vision pipelines on Raspberry Pi (0.87 mAP @ 30 FPS)",
    whyPrompt: "why Chennai?",
    why: "Wanted a place to throw myself into computer science, hardware hacking, and real-time computer vision from semester one.",
    artKey: "vit",
  },
  {
    id: "iitmandi",
    numeral: "iii",
    place: "IIT Mandi, Himachal",
    what: "AI + Robotics intern · PPO bipedal locomotion (85% multi-terrain) & TongueSight (ICVGIP 2025)",
    whyPrompt: "why the Himalayas?",
    why: "To bridge pure vision models with physical legged robots and publish real clinical AI research alongside robotics faculty.",
    artKey: "iitmandi",
  },
  {
    id: "edge",
    numeral: "iv",
    place: "UrbanDienst & Bonzai",
    what: "45 FPS quantized YOLOv8 on MemryX edge NPUs & scalable AWS inference pipelines",
    whyPrompt: "why production edge?",
    why: "A model only matters to a robot if it meets latency and memory budgets. Getting YOLOv8 down to 22 ms and <50 MB RAM changed how I design systems.",
    artKey: "edge",
  },
  {
    id: "sentrix",
    numeral: "v",
    place: "Sentrix Robotics",
    what: "Co-Founder & CTO · building tactile UMI & motion-capture gloves for dexterous manipulation",
    whyPrompt: "why tactile robotics?",
    why: "Vision alone cannot feel slip, contact forces, or sub-millimeter insertion. We started Sentrix to cure robotic tactile blindness from the hardware up.",
    artKey: "sentrix",
  },
  {
    id: "mjak",
    numeral: "vi",
    place: "MJAK Labs",
    what: "Physical AI Research Fellow · open-source experimental robotics platforms (in stealth)",
    whyPrompt: "what’s next?",
    why: "Pushing open-source Physical AI hardware-software co-design so more builders can train generalist policies that actually work in the real world.",
    artKey: "mjak",
  },
];

export type ShelfBook = {
  id: string;
  title: string;
  shortAuthor: string;
  author: string;
  note: string;
  h: number;
  w: number;
  style: "ink" | "paper" | "stipple";
  noteSlug?: string;
};

export const SHELF_BOOKS: ShelfBook[] = [
  {
    id: "modern-robotics",
    title: "Modern Robotics",
    shortAuthor: "Lynch & Park",
    author: "Kevin M. Lynch & Frank C. Park",
    note: "The sharpest first-principles treatment of C-space, Grübler’s formula, SO(3)/SE(3) rigid-body motions, and forward/inverse kinematics.",
    h: 94,
    w: 12.2,
    style: "ink",
    noteSlug: "modern-robotics",
  },
  {
    id: "pi1",
    title: "Action-Native π₁",
    shortAuthor: "Phys. Intel.",
    author: "Physical Intelligence",
    note: "Treats continuous actions as a first-class pre-training modality from day one, pairing joint video prediction with an RL value expert.",
    h: 84,
    w: 11.2,
    style: "paper",
    noteSlug: "pi1",
  },
  {
    id: "tacdiffusion",
    title: "TacDiffusion",
    shortAuthor: "Force Diff.",
    author: "Tactile Manipulation Literature",
    note: "Predicts 6D force/torque wrenches instead of brittle position targets, replacing hand-tuned insertion trees with force-domain diffusion.",
    h: 90,
    w: 11.5,
    style: "stipple",
    noteSlug: "tacdiffusion",
  },
  {
    id: "touchscale",
    title: "TouchScale",
    shortAuthor: "880 Taxels",
    author: "Large-Scale Tactile Scaling",
    note: "500 hours and 87,000 episodes collected with capacitive e-skin gloves proving why tactile dynamics sharpen visual-motor policies.",
    h: 96,
    w: 11.8,
    style: "ink",
    noteSlug: "touchscale",
  },
  {
    id: "act",
    title: "ACT & ALOHA",
    shortAuthor: "Zhao et al.",
    author: "Tony Z. Zhao et al.",
    note: "Action Chunking with Transformers: CVAE + Transformer encoder-decoder predicting k-step chunks to eliminate compounding error in BC.",
    h: 86,
    w: 11.4,
    style: "paper",
    noteSlug: "act",
  },
  {
    id: "flow-matching",
    title: "Flow Matching 6.S184",
    shortAuthor: "MIT 6.S184",
    author: "MIT Flow Matching & Diffusion",
    note: "Clean ODE vector fields, probability paths, and Euler integration: the mathematical backbone behind modern flow-matching robot policies.",
    h: 82,
    w: 11.5,
    style: "stipple",
    noteSlug: "flow-matching",
  },
  {
    id: "openvla",
    title: "OpenVLA & π₀",
    shortAuthor: "Generalists",
    author: "Open X-Embodiment & π₀",
    note: "Maps the practical bridge from clean single-task fine-tuning at home (LeRobot, SmolVLA) to cross-embodiment generalist policies.",
    h: 91,
    w: 11.6,
    style: "ink",
    noteSlug: "openvla",
  },
  {
    id: "psycho-cybernetics",
    title: "Psycho-Cybernetics",
    shortAuthor: "M. Maltz",
    author: "Maxwell Maltz",
    note: "Frames the mind as a goal-seeking servo-mechanism: self-image, corrective feedback loops, and deliberate mental rehearsal explained through cybernetics.",
    h: 88,
    w: 11.8,
    style: "paper",
  },
];

export const READING_LOG = paperReadingLog;

export const CHAT_FAQS = [
  "What are you building at Sentrix Robotics?",
  "Tell me about Look Before You Retry (LBYR)",
  "What did you publish at ICVGIP 2025?",
  "What is your hardware & edge ML stack?",
  "How does the 6+1 DoF arm on this site work?",
  "How can I reach you or grab your résumé?",
];
