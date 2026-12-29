export type QuickLink = {
  id: string;
  label: string;
  href: string;
};

export type ToolCardItem = {
  name: string;
  project: string;
  href: string;
  color: string;
  glyph: string;
};

export type ExperienceItem = {
  id: "sentrix" | "mjak" | "bonzai" | "urbandienst" | "iitmandi";
  role: string;
  organization: string;
  location?: string;
  period: string;
  current?: boolean;
  bullets: string[];
  href?: string;
};

export type ResearchLink = {
  label: "Paper" | "Code" | "Project Page";
  href: string;
};

export type ResearchItem = {
  title: string;
  venue: string;
  summary: string;
  highlight?: boolean;
  links: ResearchLink[];
};

export type ProjectItem = {
  index: string;
  slug: "lbyr" | "drywall" | "colddraft";
  title: string;
  badge: string;
  year: string;
  description: string;
  metric: string;
  image: string;
  tags: string[];
  href: string;
  linkLabel: "GitHub" | "Live Site";
};

export type CairnItem = {
  index: string;
  variant: "pines" | "flags" | "tent";
  title: string;
  description: string;
  stack: string;
  href: string;
};

export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  gpa: string;
};

export type StackGroup = {
  category: string;
  items: string[];
};

export const siteConfig = {
  name: "Pranav Prashant Shewale",
  shortName: "Pranav",
  handle: "@prabhuuuuuuu",
  monogram: "P",
  portraitImage: "/images/ghibli-mascot.jpg",
  role: "Physical AI Researcher & Robotics Engineer",
  email: "pranavprashantshewale@gmail.com",
  resumeHref: "/pranav-prashant-shewale-resume.pdf",
  location: "Chennai, India",
};

export const navLinks = [
  { label: "About", href: "/#about", external: false },
  { label: "Work", href: "/#work", external: false },
  { label: "Writing", href: "/#writing", external: false },
  { label: "Contact", href: "/#contact", external: false },
] as const;

export const quickLinks: QuickLink[] = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/prabhuuuuuuu",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/pranav-shewale/",
  },
  {
    id: "x",
    label: "X",
    href: "https://x.com/prnvprshnt",
  },
];

export const toolsOfTrade: ToolCardItem[] = [
  { name: "PyTorch", project: "CLIPSeg & VLAs", href: "#work", color: "#ee4c2c", glyph: "Pt" },
  { name: "Jetson Orin", project: "LBYR Edge VLA", href: "#work", color: "#76b900", glyph: "Or" },
  { name: "YOLOv8", project: "MemryX 45 FPS", href: "#work", color: "#5bc0eb", glyph: "Yv" },
  { name: "Tactile UMI", project: "Sentrix Robotics", href: "#experience", color: "#e8955a", glyph: "Tu" },
  { name: "Python", project: "Bonzai & ML", href: "#experience", color: "#f5c542", glyph: "Py" },
  { name: "C / C++", project: "ESP32-C6 IK", href: "#work", color: "#659ad2", glyph: "C+" },
  { name: "Mask2Former", project: "TongueSight", href: "#work", color: "#a99cf5", glyph: "M2" },
  { name: "FastAPI", project: "ColdDraft", href: "#work", color: "#2cc89e", glyph: "Fa" },
  { name: "OpenCV", project: "Edge Vision", href: "#experience", color: "#f28cb3", glyph: "Cv" },
  { name: "Docker", project: "Inference APIs", href: "#experience", color: "#38a3f1", glyph: "Dk" },
];

export const experienceItems: ExperienceItem[] = [
  {
    id: "sentrix",
    role: "Co-Founder, CTO and Researcher",
    organization: "Sentrix Robotics",
    location: "Chennai, India",
    period: "Mar 2026 - Present",
    current: true,
    href: "https://sentrixrobotics.com/",
    bullets: [
      "Leading R&D of high-fidelity tactile sensing and motion-capture gloves for multimodal human manipulation data collection and dexterous robot learning.",
      "Developing a tactile UMI (Universal Manipulation Interface) for capturing rich contact, force, and manipulation data for robotic data collection.",
    ],
  },
  {
    id: "mjak",
    role: "Physical AI Research Fellow",
    organization: "MJAK Labs",
    period: "Present",
    current: true,
    href: "https://mjak.in",
    bullets: [
      "Researching and developing open-source Physical AI and robotics systems, focusing on experimental robotic platforms and hardware-software integration; projects currently in stealth.",
    ],
  },
  {
    id: "bonzai",
    role: "AI Engineer / SDE Intern",
    organization: "Bonzai",
    location: "Remote",
    period: "May 2026 - Jul 2026",
    bullets: [
      "Built automated Python pipelines to extract and structure Shopify data into AWS databases for AI model training; developed scalable inference APIs and CI/CD infrastructure.",
    ],
  },
  {
    id: "urbandienst",
    role: "Computer Vision Intern",
    organization: "UrbanDienst",
    location: "Remote",
    period: "Nov 2025 - Feb 2026",
    bullets: [
      "Deployed quantized YOLOv8 on MemryX edge accelerators, achieving 45 FPS, 22 ms latency, and sub-50 MB memory for real-time inference.",
    ],
  },
  {
    id: "iitmandi",
    role: "Artificial Intelligence + Robotics Intern",
    organization: "IIT Mandi",
    location: "Mandi, HP",
    period: "Apr 2025 - Oct 2025",
    bullets: [
      "Co-authored TongueSight, an AI diagnostic pipeline using YOLOv8, Mask2Former, and EfficientNet-B0/ResNet feature extraction; achieved 92.0% accuracy, outperforming TongueNet and Cv-Swin Transformer.",
    ],
  },
];

export const ongoingResearchNote =
  "Parallelly working on dexterous manipulation, tactile UMI data collection, and visuotactile robot learning research. Releasing soon.";

export const researchItems: ResearchItem[] = [
  {
    title:
      "TongueSight: AI-Powered Tongue Analysis for Digitizing Traditional Medicine Diagnostics",
    venue: "ICVGIP 2025",
    summary:
      "14th International Conference on Graphics, Vision and Image Processing. Co-authored a hybrid deep learning pipeline achieving 92.0% accuracy with a modular architecture for mobile and edge deployment.",
    highlight: true,
    links: [
      { label: "Paper", href: "https://dl.acm.org/doi/10.1145/3774521.3774545" },
    ],
  },
];

export const projectItems: ProjectItem[] = [
  {
    index: "01",
    slug: "lbyr",
    title: "Look Before You Retry (LBYR)",
    badge: "Edge VLA",
    year: "2026",
    description:
      "Edge-native VLA architecture on Jetson Orin 16GB combining Qwen2.5-VL-3B for manipulation planning with deterministic IK via an ESP32-C6 bridge, plus an asynchronous Moondream2 wrist-camera visual critic triggering bounded re-grasps (+15% closure, up to 2 attempts) or safe aborts.",
    metric: "Jetson Orin 16GB",
    image: "/images/work-lbyr.jpg",
    tags: ["Qwen2.5-VL-3B", "Moondream2", "Jetson Orin", "ESP32-C6", "IK / FSM"],
    href: "https://github.com/prabhuuuuuuu/LookBeforeYouTry",
    linkLabel: "GitHub",
  },
  {
    index: "02",
    slug: "drywall",
    title: "VLM-Prompted Drywall Defect Segmentation",
    badge: "0.605 mIoU",
    year: "2026",
    description:
      "Fine-tuned CLIPSeg for text-conditioned binary segmentation of drywall cracks and taping areas directly from natural-language prompts using frozen CLIP encoders, a FiLM decoder, and BCE-Dice loss at 36.2 ms/image.",
    metric: "0.605 mIoU · 36.2 ms",
    image: "/images/work-drywall.jpg",
    tags: ["CLIPSeg", "FiLM Decoder", "PyTorch", "Roboflow", "BCE-Dice"],
    href: "https://github.com/prabhuuuuuuu/vlm-prompted-segmentation-drywall",
    linkLabel: "GitHub",
  },
  {
    index: "03",
    slug: "colddraft",
    title: "ColdDraft: AI Research Discovery Engine",
    badge: "Live site",
    year: "2025",
    description:
      "Research opportunity matching platform scanning faculty directories and ranking researchers by technical alignment using TF-IDF and cosine similarity, powered by multi-threaded scraping, Llama 3 agent pipelines, and FastAPI.",
    metric: "Llama 3 · FastAPI",
    image: "/images/work-colddraft.jpg",
    tags: ["Llama 3", "FastAPI", "TF-IDF", "Cosine Similarity", "Multi-threaded"],
    href: "https://cold-draft.vercel.app",
    linkLabel: "Live Site",
  },
];

export const cairnItems: CairnItem[] = [
  {
    index: "04",
    variant: "pines",
    title: "TongueSight",
    description:
      "Hybrid YOLOv8, Mask2Former, and EfficientNet-B0 diagnostic vision pipeline published at ICVGIP 2025 with 92.0% accuracy.",
    stack: "ICVGIP 2025 · YOLOv8 · Mask2Former",
    href: "https://dl.acm.org/doi/10.1145/3774521.3774545",
  },
  {
    index: "05",
    variant: "flags",
    title: "MemryX Edge YOLOv8",
    description:
      "Quantized real-time object detection deployed on MemryX accelerators hitting 45 FPS, 22 ms latency, and sub-50 MB RAM.",
    stack: "UrbanDienst · MemryX · ONNX",
    href: "#experience",
  },
  {
    index: "06",
    variant: "tent",
    title: "Tactile UMI & Gloves",
    description:
      "High-fidelity tactile sensing and motion-capture gloves for multimodal human manipulation data collection at Sentrix Robotics.",
    stack: "Sentrix Robotics · Tactile UMI · Hardware",
    href: "https://sentrixrobotics.com/",
  },
];

export const educationItems: EducationItem[] = [
  {
    degree: "BTech in Computer Science & Engineering",
    institution: "Vellore Institute of Technology, Chennai Campus",
    period: "Jul 2024 - Present",
    gpa: "GPA: 8.27 / 10.0",
  },
  {
    degree: "PCM (HSC Board)",
    institution: "SBS College, Karad",
    period: "2022 - 2024",
    gpa: "84.66%",
  },
  {
    degree: "SSC Board",
    institution: "Tilak Highschool, Karad",
    period: "2020 - 2022",
    gpa: "97.40%",
  },
];

export const stackGroups: StackGroup[] = [
  {
    category: "Physical AI & Robotics",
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
    category: "ML/DL & Vision",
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
    category: "Programming",
    items: ["Python", "C/C++", "Java", "SQL"],
  },
  {
    category: "Systems & Deployment",
    items: [
      "Raspberry Pi",
      "NVIDIA Jetson",
      "MemryX",
      "Docker",
      "FastAPI",
      "WebSockets",
      "TensorFlow Lite",
    ],
  },
];
