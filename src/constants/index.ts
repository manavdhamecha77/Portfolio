// /constants/index.ts

export const SKYBLOCK_PORTFOLIO_URL =
  "https://manav-dhamecha-skyblock.vercel.app";

export const PORTFOLIO_TABS = ["projects", "certificates"] as const;
export type PortfolioTab = (typeof PORTFOLIO_TABS)[number];

export const SKILLS = [
  { name: "TypeScript", logo: "/skills/typescript.svg"},
  { name: "JavaScript", logo: "/skills/javascript.svg"},
  { name: "React", logo: "/skills/react.svg"},
  { name: "NextJS", logo: "/skills/nextjs.svg"},
  { name: "Tailwind CSS", logo: "/skills/tailwind.svg"},
  { name: "Prisma", logo: "/skills/prisma.svg"},
  { name: "Supabase", logo: "/skills/supabase.svg"},
  { name: "Firebase", logo: "/skills/firebase.svg"},
  { name: "PostgreSQL", logo: "/skills/postgresql.svg"},
  { name: "MySQL", logo: "/skills/mysql.svg"},
  { name: "Redis", logo: "/skills/redis.svg"},
  { name: "SQLite", logo: "/skills/sqlite.svg"},
  { name: "Tanstack Query", logo: "/skills/tanstack.svg"},
  { name: "Docker", logo: "/skills/docker.svg"},
  { name: "Vercel", logo: "/skills/vercel.svg"},
  { name: "Elysia.js", logo: "/skills/elysia.svg"},
  { name: "Woo Commerce", logo: "/skills/woocommerce.svg"},
  { name: "Notion", logo: "/skills/notion.svg"},
  { name: "Figma", logo: "/skills/figma.svg"},
  { name: "WordPress", logo: "/skills/wordpress.svg"},
  { name: "Python", logo: "/skills/python.svg"},
  { name: "Numpy", logo: "/skills/numpy.svg"},
  { name: "Pandas", logo: "/skills/pandas.svg"},
  { name: "Matplotlib", logo: "/skills/matplotlib.svg"},
  { name: "Tensorflow", logo: "/skills/tensorflow.svg"},
  { name: "Jupyter Notebooks", logo: "/skills/jupyter.svg"},
  { name: "Git", logo: "/skills/git.svg"},
  { name: "GitHub", logo: "/skills/github.svg"},
  { name: "VSCode", logo: "/skills/vscode.svg"},
  { name: "Postman", logo: "/skills/postman.svg"},
  { name: "Npm", logo: "/skills/npm.svg"},
  { name: "Linux", logo: "/skills/linux.svg"},
  { name: "Windows", logo: "/skills/windows.svg"},
  { name: "HTML", logo: "/skills/html.svg"},
  { name: "CSS", logo: "/skills/css.svg"},
  { name: "Bash", logo: "/skills/bash.svg"},
  { name: "Latex", logo: "/skills/latex.svg"},
  { name: "C", logo: "/skills/c.svg"},
  { name: "C++", logo: "/skills/cpp.svg"},
  { name: "PHP", logo: "/skills/php.svg"},
] as const;



export const CERTIFICATES = [
  {
    title: "Web Wonders 3.0 Winner",
    image: "/certificates/web-wonders.png",
    link: "https://certificate.givemycertificate.com/c/943fb066-852f-45d4-b302-f4860cea273a", 
    provider: "Nexus NIT Surat",
    year: 2025,
  },
  {
    title: "Python Essentials",
    image: "/certificates/python_essentials_1_50.png",
    link: "https://www.credly.com/badges/94ef0ac6-3d2e-4d67-a1d0-91c6ebe0820d",
    provider: "Cisco Networking Academy",
    year: 2025,
  },
  {
    title: "Introduction to Cybersecurity",
    image: "/certificates/introduction_to_cybersecurity_16.png",
    link: "https://www.credly.com/badges/c89f139a-dcdc-4b90-9083-08537cdb1c2c",
    provider: "Cisco Networking Academy",
    year: 2025,
  },
] as const;


export const PROJECTS = [
  {
    title: "SeatLock",
    desc: "Cinema seat booking with atomic holds to prevent double bookings.",
    image: "/projects/seatlock.png",
    live: "",
    repo: "https://github.com/manavdhamecha77/SeatLock",
    tech: ["Go", "Redis", "HTML", "CSS", "Mutexes", "Atomic Operations"],
  },
  {
    title: "Orbit",
    desc: "Offline Android chatbot with local LLM, OCR, and speech recognition.",
    image: "/projects/orbit.png",
    imageFit: "contain",
    live: "",
    repo: "https://github.com/manavdhamecha77/Orbit",
    tech: ["Flutter", "Android", "llama.cpp", "GGUF", "Tesseract", "Vosk"],
  },
  {
    title: "Minecraft Portfolio",
    desc: "Interactive 3D portfolio set on a Minecraft-inspired floating island.",
    image: "/projects/minecraft-portfolio.png",
    live: SKYBLOCK_PORTFOLIO_URL,
    repo: "https://github.com/manavdhamecha77/Minecraft-Portfolio",
    tech: ["JavaScript", "WebGL", "HTML", "CSS", "GLSL", "Pointer Lock API"],
  },
  {
    title: "Prometheus",
    desc: "AI-powered intelligence platform for smart energy grid management.",
    image: "/projects/prometheus.png",
    live: "",
    repo: "https://github.com/Purv-Kabaria/Prometheus-Adani",
    tech: ["NextJS", "TypeScript", "Python", "Pytorch", "Ollama", "Qwen2.5:3b", "MCP", "Docker", "SQLite"],
  },
  {
    title: "Incognito Chat",
    desc: "Ephemeral private self-destructive chat rooms.",
    image: "/projects/incognito-chat.png",
    live: "https://incognito-chat-iota.vercel.app/",
    repo: "https://github.com/manavdhamecha77/Incognito-Chat",
    tech: ["NextJS", "React", "TypeScript", "Tailwind CSS", "Elysia.js", "Upstash Redis", "Upstash Realtime", "Zod"],
  },
  {
    title: "Market Microstructure",
    desc: "HFT crypto analytics with AI-based market surveillance.",
    image: "/projects/market-microstructure.png",
    live: "https://trading-hub.live/",
    repo: "https://github.com/Arshad-13/genesis2025",
    tech: ["Python", "FastAPI", "C++", "AWS", "timescaledb", "Docker", "DeepLOB CNN Model", "Postgresql", "gRPC"],
  },
  {
    title: "DayFlow-HRMS",
    desc: "An enterprise HRMS platform for modern teams.",
    image: "/projects/dayflow.png",
    live: "https://day-flow-hrms.vercel.app/",
    repo: "https://github.com/aayush-decoder/DayFlow-HRMS",
    tech: ["NextJS", "TypeScript", "Tailwind CSS", "Prisma ORM","Postgresql", "JWT", "Nodemailer", "PDFkit"],
  },
  {
    title: "Craft Connect",
    desc: "AI-powered marketplace platform.",
    image: "/projects/craft-connect.png",
    live: "https://craft-connect-ruby.vercel.app/",
    repo: "https://github.com/manavdhamecha77/Craft-Connect",
    tech: ["NextJS", "TypeScript", "Tailwind CSS", "Firebase Auth","Firestore", "Gemini 2.0 Flash API"],
  },
  {
    title: "Trendora",
    desc: "Fashion, reimagined for the internet.",
    image: "/projects/trendora.png",
    live: "https://namaste-dev.vercel.app/",
    repo: "https://github.com/GAURAVSVNIT/Namaste.dev",
    tech: ["NextJS", "JavaScript", "Firebase", "Leffa Model", "Razorpay API", "Readyplayerme API", "Gemini 2.0 Flash"],
  },
  {
    title: "DineEase",
    desc: "Hotel management system built with Django.",
    image: "/projects/dine-ease.png",
    live: "https://dineease-3ky2.onrender.com/",
    repo: "https://github.com/manavdhamecha77/Hotel-Management",
    tech: ["Python", "Django", "HTML", "Tailwind CSS", "SQLite", "Render"],
  },
] as const;

export const EXPERIENCE = [
  {
    title: "Resarch Intern",
    company: "Gujarat Traffic Intelligence & Road Safety Platform (G-TRISP)",
    logo: "/logos/svnit.png",
    type: "Internship",
    location: null,
    period: {
      start: "Apr 2026",
      end: "Jul 2026",
    },
    bullets: [
      "Fine-tuned BMD-45 YOLOv12 models on HPC/SLURM for a custom 7-class Indian traffic surveillance taxonomy.",
      "Improved recall by 65.7% and mAP@50:95 by 47.2% over baseline on an unseen test set, with automated false-positive and false-negative analysis.",
      "Built a model-assisted, semi-automated annotation pipeline to reduce dataset labeling and verification time.",
    ],
    tech: ["Python", "YOLOv12", "RT-DETR", "OpenCV", "CVAT", "HPC/SLURM"],
  },
  {
    title: "Software Engineer Intern",
    company: "Fastrac",
    logo: "/logos/fastrac.svg", 
    type: "Internship",
    location: "Remote / India",
    period: {
      start: "May 2025",
      end: "July 2025",
    },
    bullets: [
      "Built a production-grade WooCommerce shipping plugin supporting multi-delivery workflows and real-time rate computation.",
      "Automated shipment creation, tracking, and cancellation through integration with 3+ external APIs, removing manual operational dependency.",
      "Reduced checkout latency and admin handling time via bulk actions, rate comparison, and caching optimizations."
    ],
    tech: ["PHP", "WooCommerce Plugin Development", "REST APIs"], 
  },
] as const;

export const EDUCATION = [
  {
    degree: "B.Tech in Artificial Intelligence",
    institute: "Sardar Vallabhbhai National Institute of Technology (SVNIT), Surat",
    logo: "/logos/svnit.png", 
    location: "Surat, India",
    period: {
      start: "2024",
      end: "2028",
    },
    grade: "CGPA: 8.57",
    class: undefined,
    board: undefined,
  },
  {
    degree: "Senior Secondary - PCM",
    class: "Class XII",
    institute: "L.P. Savani International School",
    logo: "/logos/lpsi-school.png",  
    location: "Surat, India",
    period: {
      start: "2023",
      end: "2024",
    },
    grade: "Percentage: 94.8%",
    board: "CBSE",
  },
  {
    degree: "Secondary",
    class: "Class X",
    institute: "L.P. Savani International School",
    logo: "/logos/lpsi-school.png",
    location: "Surat, India",
    period: {
      start: "2021",
      end: "2022",
    },
    grade: "Percentage: 95%",
    board: "CBSE",
  },
] as const;

export const PUBLICATIONS = [
  {
    title: "Investigating Temporal Motion Features for Pose-to-Text Indian Sign Language Translation",
    authors: "Manav Dhamecha, Praveen Kumar Chandaliya, Pruthwik Mishra",
    venue: "arXiv preprint",
    year: 2026,
    url: "https://arxiv.org/abs/2609.12993",
  },
  {
    title: "Team Horizon at BHASHA Task 1: Multilingual IndicGEC with Transformer-based Grammatical Error Correction Models",
    authors: "Manav Dhamecha, Sunil Jaat, Gaurav Damor, Pruthwik Mishra",
    venue: "BHASHA Workshop · ACL Anthology",
    year: 2025,
    url: "https://aclanthology.org/2025.bhasha-1.14/",
  },
  {
    title: "Team Horizon at BHASHA Task 2: Fine-tuning Multilingual Transformers for Indic Word Grouping",
    authors: "Manav Dhamecha, Gaurav Damor, Sunil Jaat, Pruthwik Mishra",
    venue: "BHASHA Workshop · ACL Anthology",
    year: 2025,
    url: "https://aclanthology.org/2025.bhasha-1.18/",
  },
] as const;

export const ACHIEVEMENTS = [
  {
    title: "PowerMind Hackathon 2026 Winner",
    desc: "Winner of PowerMind 2026, organized by Adani Group & CDC at NIT Surat, competing against 180+ participants.",
    image: "/achievements/powermind.jpeg",
  },
  {
    title: "Echelon 2026 Winner",
    desc: "Winner of Echelon 2026, a national 24-hour hackathon organized by ISEA & ACM at NIT Surat, competing against 40+ teams.",
    image: "/achievements/echelon.jpeg",
  },
  {
    title: "AACL-IJCNLP 2025 (Grammatical Error Correction)",
    desc: "Co-authored a research paper on Multilingual Grammatical Error Correction in Indic languages at AACL-IJCNLP 2025, IIT Bombay.",
    image: "/achievements/gec.png",
  },
  {
    title: "AACL-IJCNLP 2025 (Word Grouping)",
    desc: "Co-authored a research paper on Hindi Word Grouping for Indic NLP at AACL-IJCNLP 2025, IIT Bombay.",
    image: "/achievements/wg.png",
  },
  {
    title: "Genesis 2026 Winner",
    desc: "Winner of Genesis 2026, organized by ACM × CEV × GDSC at NIT Surat.",
    image: "/achievements/genesis.jpeg",
  },
  {
    title: "Web Wonders 3.0 Winner",
    desc: "Winner of Web Wonders 3.0, organized by Nexus, NIT Surat with 200+ participants.",
    image: "/achievements/ww.jpeg",
  },
] as const;
