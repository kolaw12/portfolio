export interface SiteLink {
    label: string;
    href: string;
}

export interface HeroWordSegment {
    text: string;
    tone?: boolean;
    dir: number;
    rotate?: string[];
}

export type HeroLine = Array<HeroWordSegment | "W">;

export interface WorkItem {
    id: string;
    kind: string;
    title: string;
    line: string;
    stats: string[];
    stack: string;
    image?: string;
    href?: string;
    hrefLabel: string;
    cta?: string;
    wave?: boolean;
    look?: {
        palette: "aurora" | "sunset" | "mint" | "plum";
        voice: "bars" | "twin" | "gate";
    };
    seed: number;
}

export interface MoreWorkItem {
    title: string;
    note: string;
    href: string;
}

export interface ExperienceItem {
    when: string;
    org: string;
    role: string;
    line: string;
}

export interface RecognitionRow {
    mark: string;
    title: string;
    note?: string;
    href?: string;
}

export interface RecognitionGroup {
    group: "Highlights" | "Communities" | "Certifications";
    rows: RecognitionRow[];
}

export interface ServiceDetail {
    big: string;
    title: string;
    line: string;
    gets: string[];
    tools: string;
    artKey: "agents" | "vision" | "build" | "pipelines";
}

export interface LogoCellItem {
    id: string;
    name: string;
    sub: string;
    accent: string;
}

export const SITE_PROFILE = {
    name: "Moses Kolawole",
    fullName: "Kolawole Jesutofunmi Moses",
    first: "Moses",
    last: "Kolawole",
    city: "Lagos, Nigeria",
    shortCity: "Lagos",
    timezone: "Africa/Lagos",
    tzAbbr: "WAT",
    lat: 6.5244,
    lon: 3.3792,
    email: "kolawolemoses50@gmail.com",
    phone: "+234 915 158 7824",
    resume: "/resume.pdf",
    github: "https://github.com/kolaw12",
    portrait: "/images/moses-formal.jpg",
    portraitAlt: "/images/moses-casual.jpg",
    avatar: "/images/moses-voxel.jpg",
    links: [
        { label: "LinkedIn", href: "https://www.linkedin.com/in/jesutofunmi-kolawole-321696229" },
        { label: "GitHub", href: "https://github.com/kolaw12" },
        { label: "X / Twitter", href: "https://x.com/Boanerges50" },
        { label: "Instagram", href: "https://www.instagram.com/moses_webdev/" },
    ] as SiteLink[],
};

export const MAILTO_HREF = `mailto:${SITE_PROFILE.email}?subject=Hello%20Moses`;

export const NAV_ITEMS = [
    { id: "top", label: "Home" },
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "work", label: "Work" },
    { id: "recognition", label: "Achievements" },
    { id: "services", label: "Services" },
] as const;

export const HERO_ROTATE_WORDS = [
    "products",
    "RAG agents",
    "vision tools",
    "web apps",
    "pipelines",
];

export const HERO_COPY = {
    sentence: "Hi, I’m Moses. I build AI systems that think, and the products around them.",
    desktop: [
        [{ text: "Hi, I’m Moses.", dir: -1 }],
        [{ text: "I build AI systems", dir: -1 }],
        [
            { text: "that think,", dir: -1 },
            { text: "and the", tone: true, dir: -1 },
        ],
        [
            { text: "products", tone: true, dir: -1, rotate: HERO_ROTATE_WORDS },
            { text: "around them.", tone: true, dir: -1 },
        ],
    ] as HeroLine[],
    phone: [
        [{ text: "Hi, I’m Moses.", dir: -1 }],
        [{ text: "I build AI systems", dir: -1 }],
        [{ text: "that think,", dir: -1 }],
        ["W"],
        [
            { text: "and the", tone: true, dir: 1 },
            { text: "products", tone: true, dir: 1, rotate: HERO_ROTATE_WORDS },
        ],
        [{ text: "around them.", tone: true, dir: 1 }],
    ] as HeroLine[],
    lede: "ML engineer and full-stack developer based in Lagos, Nigeria.",
};

export const ABOUT_COPY = {
    statement:
        "Half researcher, half engineer, all in on {AI}. I\u00A0{design} what I {build}, and ship models that survive real traffic.",
    bento: {
        focus: {
            k: "Focus",
            word: "AI & ML",
            note: "Agents, computer vision and document pipelines.",
            ask: "Turn these 40 lecture slides into a study session?",
            reply: "Done. Voice walkthrough, 18 flashcards and a timed quiz are ready.",
        },
        design: {
            k: "Also",
            word: "Fullstack",
            note: "Fast, considered web apps built end to end.",
            chips: ["Next.js", "FastAPI", "CV"],
        },
        based: {
            k: "Based",
            word: "Lagos",
            note: "Lagos State, Nigeria",
        },
    },
};

export const MARQUEE_ORGS: LogoCellItem[] = [
    { id: "nupat", name: "NUPAT", sub: "Technology", accent: "#ff5a1f" },
    { id: "oluko", name: "Oluko AI", sub: "Learning", accent: "#12b886" },
    { id: "metrogroup", name: "MetroGroup", sub: "Real Estate", accent: "#c89b3c" },
    { id: "alabian", name: "Alabian", sub: "Solutions", accent: "#2563eb" },
    { id: "oou", name: "OOU", sub: "B.Sc. CS", accent: "#0f766e" },
    { id: "dsn", name: "DSN", sub: "Data Science NG", accent: "#16a34a" },
    { id: "trail", name: "TRAIL", sub: "AI Research", accent: "#7c3aed" },
    { id: "nacos", name: "NACOS", sub: "Computer Sci", accent: "#0284c7" },
    { id: "pytorch", name: "PyTorch", sub: "Deep Learning", accent: "#ee4c2c" },
    { id: "nextjs", name: "Next.js 15", sub: "App Router", accent: "#111111" },
    { id: "fastapi", name: "FastAPI", sub: "Async APIs", accent: "#009688" },
    { id: "yolo", name: "YOLOv8", sub: "Vision", accent: "#4f46e5" },
    { id: "groq", name: "Groq + RAG", sub: "pgvector", accent: "#f55036" },
    { id: "docker", name: "Docker", sub: "MLOps", accent: "#2496ed" },
    { id: "threejs", name: "Three.js", sub: "WebGL", accent: "#18181b" },
    { id: "postgres", name: "Neon", sub: "PostgreSQL", accent: "#00c48c" },
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
    {
        when: "2026 – now",
        org: "Nupat Technology",
        role: "ML Engineer (Intern)",
        line: "Voice, media & document engineer on Oluko AI; built NGX Intelligence stock prediction ML, SignBridge AI accessibility research, and taught Python from fundamentals to Pandas.",
    },
    {
        when: "2026 – now",
        org: "Independent Studio (Lagos, Nigeria)",
        role: "Full-Stack & AI Engineer",
        line: "Delivered MetroGroup Nigeria’s Next.js 15 rebuild, Groq + Cohere + pgvector RAG chat agent, WhatsApp Cloud API bot, and DeeCoutoure’s luxury Three.js e-commerce platform.",
    },
    {
        when: "2024 – 25",
        org: "Alabian Solution (SIWES)",
        role: "Full-Stack Developer",
        line: "Engineered responsive React interfaces, Python server-side services, MySQL database schemas, and RESTful APIs with Git/GitHub delivery workflows.",
    },
    {
        when: "2025",
        org: "Olabisi Onabanjo University (Undergraduate Research)",
        role: "AI Research",
        line: "Designed a scikit-fuzzy expert system predicting soil nutrient levels for rice crops, validated directly against reference agricultural soil datasets.",
    },
];

export const SELECTED_WORK: WorkItem[] = [
    {
        id: "oluko-ai",
        kind: "Voice & Document AI",
        title: "Oluko AI",
        line: "AI-powered university study tutor turning PDFs, notes, and slides into voice lessons, flashcards, and timed quizzes.",
        stats: ["Voice, Media & Document pipelines · Showcased at 2026 UNIDEL AI Symposium"],
        stack: "Python · FastAPI · TTS · Document OCR · Next.js",
        image: "/images/olukoai-homepage.png",
        href: "https://oluko-ai.vercel.app/",
        hrefLabel: "oluko-ai.vercel.app",
        cta: "Visit",
        seed: 0.74,
    },
    {
        id: "metrogroup",
        kind: "Agentic AI & Web",
        title: "MetroGroup Nigeria",
        line: "Full Next.js 15 rebuild for a multi-subsidiary real estate group with a pgvector RAG chat agent and WhatsApp Cloud API bot.",
        stats: ["Groq + Cohere embeddings · Neon pgvector RAG · WhatsApp Cloud API"],
        stack: "Next.js 15 · Groq · Cohere · Neon pgvector · WhatsApp API",
        image: "/images/metrogroup-homepage.png",
        href: "https://www.mtscape.com",
        hrefLabel: "mtscape.com",
        cta: "Visit",
        seed: 0.9,
    },
    {
        id: "object-detector",
        kind: "Computer Vision",
        title: "CV Object Detector",
        line: "Real-time YOLOv8 inference engine that detects, labels, and localizes objects directly from browser uploads.",
        stats: ["Live YOLOv8 inference · Bounding box overlay · FastAPI backend"],
        stack: "PyTorch · YOLOv8 · OpenCV · FastAPI · React",
        image: "/images/object-detector-homepage.png",
        href: "https://cv-object-detector.onrender.com",
        hrefLabel: "cv-object-detector.onrender.com",
        cta: "Try Demo",
        seed: 0.48,
    },
    {
        id: "ngx-intelligence",
        kind: "Machine Learning",
        title: "NGX Intelligence",
        line: "Market-data ML engine predicting Buy, Hold, or Sell signals for Nigerian Exchange (NGX) equities.",
        stats: ["Feature-engineered equity signals · XGBoost & LSTM models · Backtested"],
        stack: "Python · scikit-learn · XGBoost · LSTM · Pandas",
        href: "https://github.com/kolaw12",
        hrefLabel: "GitHub",
        cta: "Explore",
        wave: true,
        look: { palette: "aurora", voice: "bars" },
        seed: 0.62,
    },
    {
        id: "azaquest",
        kind: "Full-Stack E-Commerce",
        title: "AzaQuest",
        line: "Contemporary Lagos fashion e-commerce experience with Paystack checkout, editorial drops, and an admin dashboard.",
        stats: ["Paystack payments · Custom admin dashboard · Responsive storefront"],
        stack: "Next.js 15 · TypeScript · Tailwind · Paystack",
        image: "/images/azaquest.png",
        href: "https://azaquest.vercel.app/",
        hrefLabel: "azaquest.vercel.app",
        cta: "Visit",
        seed: 0.31,
    },
];

export const MORE_WORK: MoreWorkItem[] = [
    {
        title: "Best Legacy Divine School",
        note: "School web platform & admissions portal — blds.com.ng",
        href: "https://www.blds.com.ng",
    },
    {
        title: "Elyse Residence",
        note: "Luxury hospitality & property showcase",
        href: "https://elyse-residence-kohl.vercel.app/",
    },
    {
        title: "MLOps End-to-End Pipeline",
        note: "Reproducible training, MLflow tracking & Docker deployment",
        href: "https://github.com/kolaw12/MLops-end-end-project",
    },
    {
        title: "BiblioDesk & Silkura",
        note: "Library management & luxury commerce web apps",
        href: "https://library-management-system-beta-khaki.vercel.app/",
    },
];

export const FEATURED_HIGHLIGHT = {
    kicker: "Featured Engagement",
    outlet: "MetroGroup",
    title: "Next.js 15 Rebuild, pgvector RAG & WhatsApp AI Agent",
    note: "Won via speculative demo · Three-milestone production delivery",
    href: "https://www.mtscape.com",
    ctaTop: "Visit",
    ctaSub: "Live site",
};

export const RECOGNITION_GROUPS: RecognitionGroup[] = [
    {
        group: "Highlights",
        rows: [
            {
                mark: "2026",
                title: "UNIDEL AI Symposium",
                note: "Technical presentation prep for NUPAT CEO showcasing Oluko AI",
            },
            {
                mark: "Track 07",
                title: "SignBridge AI Researcher",
                note: "Accessibility, UX & Deaf community engagement",
            },
            {
                mark: "2:1",
                title: "B.Sc. Computer Science",
                note: "Olabisi Onabanjo University · Second Class Upper",
            },
            {
                mark: "Research",
                title: "Fuzzy Soil Nutrient Expert System",
                note: "Python scikit-fuzzy model for rice cultivation",
            },
        ],
    },
    {
        group: "Communities",
        rows: [
            {
                mark: "Member",
                title: "Data Science Nigeria (DSN)",
                note: "AI & machine learning community",
            },
            {
                mark: "Member",
                title: "The Route to AI Learning (TRAIL)",
                note: "AI learning & research collective",
            },
            {
                mark: "Member",
                title: "NACOS",
                note: "National Association of Computer Science",
            },
        ],
    },
    {
        group: "Certifications",
        rows: [
            {
                mark: "2026",
                title: "Oil & Gas Asset Development",
                note: "Accepro Energy",
            },
            {
                mark: "2024",
                title: "The Route to AI Learning",
                note: "TRAIL-OOU Certification",
            },
        ],
    },
];

export const TESTIMONIAL = {
    quote:
        "Bridging research and production takes both mathematical rigor and relentless shipping discipline — turning raw models into products people actually use.",
    name: "Moses Kolawole",
    title: "ML Engineer & Full-Stack Developer",
    source: "Lagos, Nigeria · 2026",
};

export const SERVICES_LIST: ServiceDetail[] = [
    {
        big: "Agents",
        title: "Agentic AI & RAG Systems",
        line: "Multi-step LLM agents and retrieval pipelines grounded in your private data, deployed across web chat and WhatsApp.",
        gets: [
            "pgvector RAG over your docs & listings",
            "WhatsApp Cloud API & web chat agents",
            "Guardrails, tool calling & structured outputs",
        ],
        tools: "Groq · Claude API · Cohere · Neon pgvector · WhatsApp API",
        artKey: "agents",
    },
    {
        big: "Vision",
        title: "Computer Vision & ML",
        line: "Custom object detection, classical ML predictors, and inference APIs engineered to run reliably in production.",
        gets: [
            "YOLOv8 detection & OpenCV video pipelines",
            "XGBoost, scikit-learn & LSTM forecasting",
            "Validation, latency tuning & deployment",
        ],
        tools: "PyTorch · YOLOv8 · OpenCV · scikit-learn · XGBoost",
        artKey: "vision",
    },
    {
        big: "Build",
        title: "Full-Stack Web Apps",
        line: "Fast, editorial websites, e-commerce platforms, and interactive dashboards built end to end with modern React.",
        gets: [
            "Next.js 15 App Router & TypeScript",
            "Three.js, Framer Motion & GSAP craft",
            "Payments, auth, SEO & production launch",
        ],
        tools: "Next.js 15 · React · TypeScript · Tailwind · Three.js",
        artKey: "build",
    },
    {
        big: "Pipelines",
        title: "Voice, Docs & MLOps",
        line: "End-to-end document ingestion, text-to-speech workflows, containerized APIs, and reproducible model pipelines.",
        gets: [
            "PDF/slide OCR & TTS audio generation",
            "Async FastAPI & PostgreSQL microservices",
            "Docker containers & MLflow tracking",
        ],
        tools: "FastAPI · Python · Docker · PostgreSQL · MLflow",
        artKey: "pipelines",
    },
];

export const MARQUEE_BAND_ITEMS = [
    { text: "Agentic AI", em: false },
    { text: "Computer Vision", em: true },
    { text: "Full-Stack Web", em: false },
    { text: "RAG & Document AI", em: true },
    { text: "MLOps & Pipelines", em: false },
];
