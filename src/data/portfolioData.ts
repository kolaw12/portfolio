/**
 * =========================================================================
 * PORTFOLIO DATA - MOSES KOLAWOLE
 * =========================================================================
 * ML Engineer & Computer Vision Specialist
 */

export interface NavLink {
    label: string;
    href: string;
}

export interface StatItem {
    value: string;
    label: string;
}

export interface SocialLink {
    platform: "instagram" | "linkedin" | "github" | "behance" | "twitter";
    url: string;
    label: string;
}

export interface ServiceItem {
    id: string;
    title: string;
    description: string;
    icon: string;
}

export interface SkillItem {
    name: string;
    percentage: number;
    iconKey: "python" | "cv" | "fastapi" | "react" | "docker" | "figma" | "xd" | "photoshop" | "code";
    customIconUrl?: string;
}

export interface ProjectItem {
    id: string;
    title: string;
    category: string;
    image: string;
    demoUrl?: string;
    githubUrl?: string;
}

export interface ContactInfo {
    email: string;
    phone: string;
    location?: string;
}

export const PORTFOLIO_DATA = {
    // -------------------------------------------------------------------------
    // 1. BRAND & LOGO
    // -------------------------------------------------------------------------
    logo: {
        imagePath: "/images/mk-logo.png",
        altText: "Moses Kolawole logo",
    },

    // -------------------------------------------------------------------------
    // 2. NAVIGATION LINKS
    // -------------------------------------------------------------------------
    navLinks: [
        { label: "Home", href: "#hero" },
        { label: "Services", href: "#services" },
        { label: "About Me", href: "#about" },
        { label: "Skills", href: "#skills" },
        { label: "Portfolio", href: "#portfolio" },
        { label: "Contact Me", href: "#contact" },
    ] as NavLink[],

    hireMeCta: {
        label: "Hire Me",
        href: "#contact",
    },

    // -------------------------------------------------------------------------
    // 3. HERO SECTION
    // -------------------------------------------------------------------------
    hero: {
        greeting: "Hi I am",
        name: "Moses Kolawole",
        role: "ML Engineer & Computer Vision Specialist",
        resumeUrl: "/resume.pdf",
        
        // Portrait photo configuration
        portrait: {
            imagePath: "/images/hero-profile.png",
            altText: "Moses Kolawole",
            usePlaceholder: false,
        },

        // 3 Key Stats
        stats: [
            { value: "3+", label: "Experiences" },
            { value: "15+", label: "Project done" },
            { value: "10+", label: "Happy Clients" },
        ] as StatItem[],

        // Social Links
        socials: [
            { platform: "github", url: "https://github.com/kolaw12", label: "GitHub" },
            { platform: "linkedin", url: "https://www.linkedin.com/in/jesutofunmi-kolawole-321696229", label: "LinkedIn" },
            { platform: "twitter", url: "https://x.com/Boanerges50", label: "Twitter" },
            { platform: "instagram", url: "https://www.instagram.com/moses_webdev/", label: "Instagram" },
        ] as SocialLink[],
    },

    // -------------------------------------------------------------------------
    // 4. SERVICES SECTION
    // -------------------------------------------------------------------------
    services: {
        title: "Services",
        subtitle: "Production-grade machine learning systems, robust computer vision pipelines, and full-stack applications built to scale.",
        items: [
            {
                id: "service-1",
                title: "Computer Vision",
                description: "Real-time object detection, image segmentation, and video analytics using YOLOv8, OpenCV, and PyTorch.",
                icon: "Layers",
            },
            {
                id: "service-2",
                title: "MLOps & Pipelines",
                description: "End-to-end model training, data ingestion, MLflow tracking, Docker containers, and CI/CD pipelines.",
                icon: "Cpu",
            },
            {
                id: "service-3",
                title: "Fullstack Development",
                description: "Modern web apps, intuitive dashboards, and interactive user interfaces built with Next.js, React, and TypeScript.",
                icon: "Layout",
            },
            {
                id: "service-4",
                title: "AI & Document Intelligence",
                description: "Document processing, OCR, semantic embeddings, and conversational AI assistants with FastAPI.",
                icon: "Sparkles",
            },
            {
                id: "service-5",
                title: "Backend & Cloud APIs",
                description: "High-throughput asynchronous REST & WebSocket backend services built with FastAPI, PostgreSQL, and Redis.",
                icon: "Terminal",
            },
            {
                id: "service-6",
                title: "Model Optimization",
                description: "Model quantization, latency reduction, edge deployment, and performance tuning for production environments.",
                icon: "Code",
            },
        ] as ServiceItem[],
    },

    // -------------------------------------------------------------------------
    // 5. ABOUT ME SECTION
    // -------------------------------------------------------------------------
    about: {
        title: "About Me",
        subtitle: "Bridging Research with Production Machine Learning Systems",
        bio: `I'm an ML Engineer specializing in computer vision, dedicated to building machine learning systems that bridge the gap between research and real-world production. My focus is on image and video model training, deployment, and robust MLOps pipelines that deliver measurable value. With a strong software engineering foundation across Python, PyTorch, FastAPI, Next.js, and cloud systems, I build intelligent systems that ship, scale, and survive real-world traffic.`,
        resumeUrl: "/resume.pdf",
        portrait: {
            imagePath: "/images/hero-profile.png",
            altText: "Moses Kolawole",
            usePlaceholder: false,
        },
    },

    // -------------------------------------------------------------------------
    // 6. SKILLS SECTION
    // -------------------------------------------------------------------------
    skills: {
        title: "Skills",
        items: [
            {
                name: "Python / PyTorch",
                percentage: 95,
                iconKey: "python",
            },
            {
                name: "Computer Vision",
                percentage: 92,
                iconKey: "cv",
            },
            {
                name: "FastAPI / Backend",
                percentage: 90,
                iconKey: "fastapi",
            },
            {
                name: "React / Next.js",
                percentage: 88,
                iconKey: "react",
            },
            {
                name: "MLOps / Docker",
                percentage: 85,
                iconKey: "docker",
            },
        ] as SkillItem[],
    },

    // -------------------------------------------------------------------------
    // 7. PORTFOLIO SECTION
    // -------------------------------------------------------------------------
    portfolio: {
        title: "Portfolio",
        categories: [
            "All",
            "Machine Learning",
            "Full-Stack",
            "Computer Vision",
        ],
        projects: [
            {
                id: "proj-1",
                title: "Object Detector",
                category: "Computer Vision",
                image: "/images/object-detector-homepage.png",
                demoUrl: "https://cv-object-detector.onrender.com",
                githubUrl: "https://github.com/kolaw12/cv-object-detector",
            },
            {
                id: "proj-2",
                title: "OlukoAI",
                category: "Machine Learning",
                image: "/images/olukoai-homepage.png",
                demoUrl: "https://oluko-ai.vercel.app/",
                githubUrl: "https://github.com/kolaw12/studymate-ai.git",
            },
            {
                id: "proj-3",
                title: "MetroGroup",
                category: "Full-Stack",
                image: "/images/metrogroup-homepage.png",
                demoUrl: "https://www.mtscape.com",
                githubUrl: "https://github.com/kolaw12",
            },
            {
                id: "proj-4",
                title: "Elyse Residence",
                category: "Full-Stack",
                image: "/images/elyse-homepage.png",
                demoUrl: "https://elyse-residence-kohl.vercel.app/",
                githubUrl: "https://github.com/kolaw12",
            },
            {
                id: "proj-5",
                title: "Best Legacy Divine School",
                category: "Full-Stack",
                image: "/images/best-legacy-homepage.png",
                demoUrl: "https://www.blds.com.ng",
                githubUrl: "https://github.com/kolaw12/best-legacy-school.git",
            },
            {
                id: "proj-6",
                title: "Silkura E-commerce",
                category: "Full-Stack",
                image: "/images/silkura.png",
                demoUrl: "https://silkura.vercel.app",
                githubUrl: "https://github.com/kolaw12",
            },
            {
                id: "proj-7",
                title: "AI Quiz Generator",
                category: "Machine Learning",
                image: "/images/studymate.png",
                demoUrl: "https://github.com/kolaw12/ai-quiz-generator",
                githubUrl: "https://github.com/kolaw12/ai-quiz-generator",
            },
            {
                id: "proj-8",
                title: "HealthCare Agency",
                category: "Full-Stack",
                image: "/images/healthcare-agency.png",
                demoUrl: "https://health-care-virid.vercel.app/",
                githubUrl: "https://github.com/kolaw12/HealthCare.git",
            },
            {
                id: "proj-9",
                title: "MLOps Pipeline",
                category: "Machine Learning",
                image: "/images/elyse-residence.png",
                demoUrl: "https://github.com/kolaw12/MLops-end-end-project",
                githubUrl: "https://github.com/kolaw12/MLops-end-end-project",
            },
            {
                id: "proj-10",
                title: "AzaQuest",
                category: "Full-Stack",
                image: "/images/azaquest.png",
                demoUrl: "https://azaquest.vercel.app/",
                githubUrl: "https://github.com/kolaw12",
            },
            {
                id: "proj-11",
                title: "BiblioDesk",
                category: "Full-Stack",
                image: "/images/bibliodesk.png",
                demoUrl: "https://library-management-system-beta-khaki.vercel.app/",
                githubUrl: "https://github.com/kolaw12",
            },
        ] as ProjectItem[],
    },

    // -------------------------------------------------------------------------
    // 8. CONTACT SECTION
    // -------------------------------------------------------------------------
    contact: {
        title: "Contact me",
        subtitle: "Cultivating Connections: Reach Out And Connect With Me",
        servicesOptions: [
            "Computer Vision & Object Detection",
            "Machine Learning & MLOps Pipeline",
            "Full-Stack Web Development",
            "AI Integration & LLM Systems",
            "Backend API & Cloud Architecture",
            "Consulting / Contract Work",
        ],
    },

    // -------------------------------------------------------------------------
    // 9. FOOTER SECTION
    // -------------------------------------------------------------------------
    footer: {
        email: "kolawolemoses50@gmail.com",
        phone: "+234 915 158 7824",
        credit: "Designed by Moses Kolawole — Boanerges codes",
    },
};
