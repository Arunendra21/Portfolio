// Single source of truth for the portfolio's content.
// Every fact here comes from LinkedIn, GitHub, Kaggle, LeetCode or the resume.

export const LINKS = {
  github: "https://github.com/Arunendra21",
  linkedin: "https://www.linkedin.com/in/arunendratripathi/",
  leetcode: "https://leetcode.com/u/9arunendratripathi4826/",
  kaggle: "https://www.kaggle.com/arunendratripathi03",
  email: "9arunendratripathi4826@gmail.com",
  resume: "/Arunendra_Tripathi_Resume.pdf",
};

export const PROFILE = {
  name: "Arunendra Tripathi",
  roles: ["AI/ML Engineer", "GenAI Developer", "Software Engineer"],
  education: {
    degree: "B.Tech in Computer Science and Engineering (AI & Data Science)",
    institution: "Indian Institute of Information Technology, Manipur",
    short: "IIIT Manipur",
    status: "7th semester",
  },
  location: "Delhi, India",
  intro:
    "Final-year CSE (AI & Data Science) student at IIIT Manipur. I build machine learning systems and LLM-powered products, and the Go, Node and React software that ships them.",
};

export const FOCUS_AREAS = [
  "Machine Learning & Deep Learning (CNNs)",
  "Generative AI & Large Language Models",
  "Retrieval-Augmented Generation (RAG)",
  "AI Agents & Agentic Workflows",
  "Full-Stack Development",
  "Backend Engineering & APIs",
];

export type ExperienceItem = {
  org: string;
  mono: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  points: string[];
  tech: string[];
};

export const RESEARCH: ExperienceItem[] = [
  {
    org: "IIIT Vadodara",
    mono: "IV",
    role: "Research Intern, Reversible Data Hiding & Image Security",
    period: "Jan 2026 – Jul 2026",
    location: "Remote",
    summary: "CNN-based prediction for reversible data hiding in images.",
    points: [
      "Built CNN-based predictors (CNNP) with Cross and Dot image partitioning and benchmarked them against DP, MEDP, GAP and BIP predictors using MSE and PSNR.",
      "Implemented Histogram Shifting and Prediction Error Expansion for reversible embedding.",
      "Worked on RDH-based contrast enhancement for medical images using superpixel segmentation, deep-learning ROI segmentation and encrypted-image steganography, with pipelines measuring capacity, quality and recovery accuracy.",
    ],
    tech: ["Python", "MATLAB", "CNNs", "Image Processing"],
  },
  {
    org: "NIT Warangal",
    mono: "NW",
    role: "Research Intern, Machine Learning",
    period: "Dec 2025 – Jan 2026",
    location: "Warangal, on-site",
    summary: "Optimisation for resource allocation in fog and cloud computing.",
    points: [
      "Studied and implemented Multi-Objective Crow Search Algorithm (CSA) variants for task scheduling and resource allocation in fog computing.",
      "Evaluated approaches on the Google Cluster Trace dataset using execution time, resource utilisation and scheduling efficiency.",
    ],
    tech: ["Python", "Optimisation", "Data Analysis"],
  },
];

export const INDUSTRY: ExperienceItem[] = [
  {
    org: "Dciphers IT Solutions",
    mono: "D",
    role: "Software Engineer Intern",
    period: "May 2026 – Jul 2026",
    location: "Noida, on-site",
    summary: "Backend and full-stack work on a Go-based Network Monitoring System.",
    points: [
      "Built backend services in Go for a Network Monitoring System: SNMP-based device discovery, real-time metric monitoring and Server-Sent Events for live updates.",
      "Worked with PostgreSQL and TimescaleDB for configuration and time-series data, behind JWT-authenticated REST APIs with role-based access.",
      "Built React + TypeScript interfaces for the NMS dashboard, a Database Access Management System and the company website's forms module.",
    ],
    tech: ["Go", "SNMP", "PostgreSQL", "TimescaleDB", "React", "TypeScript"],
  },
  {
    org: "Vandana Travel Experts",
    mono: "VT",
    role: "Full Stack Developer Intern",
    period: "Aug 2026 – Sep 2026",
    location: "Remote",
    summary: "Rebuilt a travel agency's website and its backend.",
    points: [
      "Rebuilt the company website as a responsive, modern site.",
      "Built Node.js serverless APIs backed by PostgreSQL (Neon), deployed on Vercel.",
    ],
    tech: ["Node.js", "PostgreSQL", "JavaScript", "Vercel"],
  },
];

export const COMMUNITY = [
  { title: "Cloud Computing Lead, IIIT Manipur", period: "Sep 2025 – Aug 2026", detail: "Ran workshops on Git, Docker, Linux and Google Cloud fundamentals for students." },
  { title: "GirlScript Summer of Code 2025", period: "Jul 2025 – Oct 2025", detail: "Open-source contributor." },
  { title: "Hacktoberfest 2024", period: "Oct 2024", detail: "Open-source contributor." },
];

export type Project = {
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  tech: string[];
  image?: string;
  cover?: "codeorbit" | "scholarsynth" | "nms" | "clairoute" | "worsegpu" | "moneymitra";
  github?: string;
  demo?: { label: string; href: string };
  context?: string;
};

export const FEATURED_PROJECTS: Project[] = [
  {
    title: "CodeOrbit",
    cover: "codeorbit",
    tagline: "Developer productivity platform",
    description:
      "Brings a developer's LeetCode, Codeforces, CodeChef, GeeksforGeeks and GitHub profiles into one dashboard, with consistency tracking and AI-generated practice recommendations.",
    highlights: [
      "365-day activity heatmaps and a consistency score across five platforms",
      "Personalised recommendations from LLaMA 3.3 70B via the Groq API",
      "Firebase auth with scheduled profile sync",
    ],
    tech: ["Next.js", "TypeScript", "Express.js", "MongoDB", "Firebase", "Groq"],
    github: "https://github.com/Arunendra21/Codeorbit",
    demo: { label: "Live demo", href: "https://codeorbit-psi.vercel.app/" },
  },
  {
    title: "ScholarSynth",
    cover: "scholarsynth",
    tagline: "AI research paper analysis",
    description:
      "Turns an academic PDF into structured insight: objectives, methods, datasets, results and gaps, with plain-language summaries, equation explanations and Q&A over the paper.",
    highlights: [
      "Gemini 2.5 Flash extracts structured findings from uploaded PDFs",
      "KaTeX rendering for the paper's mathematics",
      "Built with a teammate for Google DeepMind's Vibe Code with Gemini 3 Pro hackathon on Kaggle",
    ],
    tech: ["React", "TypeScript", "Vite", "Gemini API", "KaTeX"],
    demo: { label: "Open app", href: "https://ai.studio/apps/drive/1KavXJLrbgQnzL56VmelhStJONZk1w8uw" },
  },
  {
    title: "Network Management System",
    cover: "nms",
    tagline: "Network discovery & monitoring",
    description:
      "Discovers devices on a network, polls them over SNMP and shows status, topology and alerts on a real-time dashboard.",
    highlights: [
      "Go API with SNMP polling, alerts, topology and reports",
      "PostgreSQL for inventory and TimescaleDB for time-series metrics",
      "Optional Zabbix integration service; services share JWT auth",
    ],
    tech: ["Go", "SNMP", "PostgreSQL", "TimescaleDB", "React", "TypeScript"],
    github: "https://github.com/Arunendra21/NetworkMoS",
    demo: { label: "Dashboard demo", href: "https://network-monitoring-system-six.vercel.app/" },
  },
  {
    title: "clairoute",
    cover: "clairoute",
    tagline: "Cost-aware LLM router · on PyPI",
    description:
      "A small Python library that sends each prompt to the cheapest model likely to handle it, and escalates to a stronger model only when the cheap answer looks weak.",
    highlights: [
      "Difficulty scoring plus a cascade that escalates on weak answers",
      "Works with Claude models and free local models through Ollama",
      "Zero-dependency core, packaged and published to PyPI",
    ],
    tech: ["Python", "LLMs", "Anthropic API", "Ollama"],
    github: "https://github.com/Arunendra21/clairoute",
    demo: { label: "PyPI", href: "https://pypi.org/project/clairoute/" },
  },
  {
    title: "WorseGPUAllocator",
    cover: "worsegpu",
    tagline: "GPU memory allocation simulator",
    description:
      "A dependency-free Python simulator of GPU memory allocation strategies and their failure modes (fragmentation, oversizing, leaks and CPU fallback) that runs without CUDA hardware.",
    highlights: [
      "Deterministic seeding and event tracing for reproducible runs",
      "Invariant checks validate allocator state after every operation",
      "CLI benchmarks, unit tests, ruff and mypy",
    ],
    tech: ["Python", "unittest", "mypy"],
    github: "https://github.com/Arunendra21/worse-gpu-allocator",
  },
  {
    title: "MoneyMitra",
    cover: "moneymitra",
    tagline: "Voice agent with consented memory",
    description:
      "A financial voice agent that remembers returning callers between calls, but only after they explicitly agree, and can forget them on request.",
    highlights: [
      "LiveKit pipeline with Deepgram speech-to-text, Gemini and Murf text-to-speech",
      "Caller memory in SQLite through function tools, not prompt stuffing",
      "Consent gate before saving and a delete-my-data tool",
    ],
    tech: ["Python", "LiveKit", "Gemini", "Deepgram", "SQLite"],
    github: "https://github.com/Arunendra21/moneymitra-voice-agent",
  },
];

export const MORE_PROJECTS: Project[] = [
  {
    title: "Reversible Data Hiding paper reproductions",
    tagline: "Research",
    description: "32 peer-reviewed RDH / RDHEI papers (IEEE, Elsevier, Springer) reproduced as working Python implementations, one public repository each.",
    highlights: [],
    tech: ["Python", "NumPy", "Image Processing"],
    github: "https://github.com/Arunendra21?tab=repositories&q=rdh",
  },
  {
    title: "IMDB Sentiment Analysis",
    tagline: "Deep learning",
    description: "SimpleRNN classifier in Keras with a full training pipeline; 80.30% accuracy on the 25,000-review IMDB test set, served as a Streamlit app.",
    highlights: [],
    tech: ["TensorFlow", "Keras", "Streamlit"],
    github: "https://github.com/Arunendra21/imdb-sentiment-analysis-rnn",
    demo: { label: "Streamlit app", href: "https://imdb-sentiment-analysis-rnn-tcdwkfqmtpcqnxvesaxbqd.streamlit.app/" },
  },
  {
    title: "Next-Word Prediction",
    tagline: "Deep learning",
    description: "LSTM and GRU language models trained on Shakespeare's Hamlet with early stopping, in a public Colab notebook.",
    highlights: [],
    tech: ["TensorFlow", "LSTM", "GRU"],
    github: "https://github.com/Arunendra21/next-word-prediction-lstm-gru",
    demo: { label: "Colab", href: "https://colab.research.google.com/drive/1cg0Rs1vcje7qMKQfhyAW7jn8cPVKLbq3" },
  },
  {
    title: "WarmLine",
    tagline: "GenAI",
    description: "Multilingual, emotion-aware voice companion for older adults that replies in the speaker's language and writes a short daily update for family.",
    highlights: [],
    tech: ["JavaScript", "Node.js", "Web Speech API", "LLMs"],
    github: "https://github.com/Arunendra21/warmline",
  },
];

export const SKILLS: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "C++", "JavaScript", "TypeScript", "Go"] },
  { group: "AI / ML & GenAI", items: ["Machine Learning", "Deep Learning", "TensorFlow", "PyTorch", "LLMs & RAG", "LangChain / LangGraph"] },
  { group: "Development", items: ["React.js", "Next.js", "Node.js", "Express.js", "REST APIs"] },
  { group: "Databases & Tools", items: ["PostgreSQL", "MongoDB", "Git & GitHub", "Linux", "Docker"] },
];

export const OPEN_SOURCE_PRS = [
  { repo: "redis/redis-py", title: "Reject async connection URLs missing the scheme separator", href: "https://github.com/redis/redis-py/pull/4246" },
  { repo: "podman-container-tools/container-libs", title: "Fix full-width punctuation in registries.conf docs", href: "https://github.com/podman-container-tools/container-libs/pull/1050" },
  { repo: "medusajs/medusa", title: "Honor decimalPlaces of 0 in MathBN.convert", href: "https://github.com/medusajs/medusa/pull/16342" },
  { repo: "documenso/documenso", title: "Render adjacent email template variables correctly", href: "https://github.com/documenso/documenso/pull/3153" },
  { repo: "hookdeck/outpost", title: "Retry failed Hookdeck deliveries on non-2xx responses", href: "https://github.com/hookdeck/outpost/pull/1202" },
  { repo: "Redential/redential-cli", title: "Recognise Go, Python and Ruby test files", href: "https://github.com/Redential/redential-cli/pull/66" },
];

export type Badge = {
  title: string;
  issuer: string;
  date?: string;
  image?: string;
  href?: string;
  note?: string;
  stat?: string;
};

export const HIGHLIGHTS: Badge[] = [
  {
    title: "Kaggle Competition Bronze Medal",
    issuer: "Biohub: Cell Tracking During Development",
    date: "Sep 2026",
    note: "Ranked 287th of 3,947 teams (team of four)",
    stat: "Top 8%",
    href: "https://www.kaggle.com/certification/competitions/arunendratripathi03/biohub-cell-tracking-during-development",
  },
  {
    title: "National Semifinalist",
    issuer: "Flipkart",
    note: "Flipkart's national engineering challenge for students",
    stat: "GRiD 7.0",
  },
];

export const LEETCODE_BADGES: Badge[] = [
  { title: "100 Days Badge 2026", issuer: "LeetCode", date: "Aug 2026", image: "/badges/leetcode-100-days-2026.webp", href: LINKS.leetcode },
  { title: "50 Days Badge 2026", issuer: "LeetCode", date: "Apr 2026", image: "/badges/leetcode-50-days-2026.webp", href: LINKS.leetcode },
  { title: "50 Days Badge 2025", issuer: "LeetCode", date: "Sep 2025", image: "/badges/leetcode-50-days-2025.webp", href: LINKS.leetcode },
];

export const CERTIFICATIONS: Badge[] = [
  {
    title: "Gemini Certified University Student",
    issuer: "Google for Education",
    date: "Dec 2025",
    image: "/badges/gemini-certified-student.webp",
    href: "https://edu.google.accredible.com/f3fcb7a1-814d-4075-8021-058cfbc8cdd3",
  },
  {
    title: "Oracle Certified Professional, AI Vector Search",
    issuer: "Oracle",
    date: "Aug 2025",
  },
  {
    title: "Introduction to Generative AI",
    issuer: "Google Cloud Skills Boost",
    date: "Aug 2025",
  },
  {
    title: "Claude Code in Action",
    issuer: "Anthropic",
    date: "Apr 2026",
    href: "https://verify.skilljar.com/c/ymmqqrwu7gpa",
  },
];

// Snapshot used if the live LeetCode request fails at build time.
export const LEETCODE_FALLBACK = { total: 251, easy: 126, medium: 94, hard: 31, activeDays: 173 };
