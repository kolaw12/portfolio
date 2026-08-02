"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { AnimatedText } from "@/components/motion/AnimatedText";
import { TiltCard } from "@/components/motion/TiltCard";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Bot, Database, BrainCircuit, Code2, Cpu, MessageSquare, Globe, ShoppingBag, Activity, GraduationCap } from "lucide-react";

const CATEGORIES = ["All", "AI/ML", "LLM", "Full-Stack", "Automation"];

const PROJECTS = [
    {
        title: "StudyMate AI",
        description:
            "Intelligent study companion powered by LLMs — document processing, voice narration, quiz generation, and text-to-speech for learning material.",
        category: "LLM",
        tags: ["FastAPI", "React", "LLM", "TTS", "OCR"],
        icon: BrainCircuit,
        gradient: "linear-gradient(135deg, #00FF88, #059669)",
        href: "https://github.com/kolaw12/studymate-ai.git",
        github: "https://github.com/kolaw12/studymate-ai.git",
        image: "/images/studymate.png",
        metrics: { label: "Accuracy", value: "94%" },
    },
    {
        title: "Macro Estates",
        description:
            "Premium real estate platform featuring high-end property listings, advanced search filters, and a cinematic user experience.",
        category: "Full-Stack",
        tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
        icon: Globe,
        gradient: "linear-gradient(135deg, #1E3A8A, #3B82F6)",
        href: "https://metroscape1.vercel.app/",
        github: "https://github.com/kolaw12",
        image: "/images/macro-estates.png",
        metrics: { label: "Perf", value: "100/100" },
    },
    {
        title: "Elyse Residence",
        description:
            "Luxury residential landing page with sophisticated animations, property showcases, and an elegant lifestyle-focused design.",
        category: "Full-Stack",
        tags: ["Next.js", "React", "Framer Motion", "GSAP"],
        icon: Activity,
        gradient: "linear-gradient(135deg, #B45309, #F59E0B)",
        href: "https://elyse-residence-kohl.vercel.app/",
        github: "https://github.com/kolaw12",
        image: "/images/elyse-residence.png",
        metrics: { label: "Load", value: "0.8s" },
    },
    {
        title: "Best Legacy Divine School",
        description:
            "Modern educational management system for academic institutions, streamlining student enrollment, admissions, and campus communications.",
        category: "Full-Stack",
        tags: ["Next.js", "Tailwind CSS", "TypeScript", "Vercel"],
        icon: GraduationCap,
        gradient: "linear-gradient(135deg, #1E3A8A, #FACC15)",
        href: "https://best-legacy.vercel.app/",
        github: "https://github.com/kolaw12/best-legacy-school.git",
        image: "/images/best-legacy.png",
        metrics: { label: "Users", value: "1k+" },
    },
    {
        title: "AI Quiz Generator",
        description:
            "RAG-based system for generating JAMB past questions using Large Language Models and document retrieval techniques.",
        category: "AI/ML",
        tags: ["Python", "RAG", "LLM", "Pinecone", "OpenAI"],
        icon: Bot,
        gradient: "linear-gradient(135deg, #7C3AED, #4F46E5)",
        href: "https://github.com/kolaw12/ai-quiz-generator",
        github: "https://github.com/kolaw12/ai-quiz-generator",
        metrics: { label: "Retrieval", value: "98%" },
    },
    {
        title: "HealthCare Agency",
        description:
            "Comprehensive medical services platform for healthcare agencies, featuring department management and integrated health product shop.",
        category: "Full-Stack",
        tags: ["React", "Bootstrap", "Vercel", "State Management"],
        icon: Activity,
        gradient: "linear-gradient(135deg, #3B82F6, #F97316)",
        href: "https://health-care-virid.vercel.app/",
        github: "https://github.com/kolaw12/HealthCare.git",
        metrics: { label: "Uptime", value: "99.9%" },
    },
    {
        title: "MLOps Pipeline",
        description:
            "End-to-end machine learning pipeline orchestrating data ingestion, training, evaluation, and deployment with MLflow.",
        category: "AI/ML",
        tags: ["Python", "MLflow", "DVC", "Docker", "CI/CD"],
        icon: Cpu,
        gradient: "linear-gradient(135deg, #059669, #10B981)",
        href: "https://github.com/kolaw12/MLops-end-end-project",
        github: "https://github.com/kolaw12/MLops-end-end-project",
        metrics: { label: "CI/CD", value: "Fully Auto" },
    },
    {
        title: "Silkura E-commerce",
        description:
            "Premium e-commerce platform for luxury apparel, featuring dynamic collections, secure checkout with Stripe, and elegant design.",
        category: "Full-Stack",
        tags: ["Next.js", "Stripe", "Supabase", "Tailwind"],
        icon: ShoppingBag,
        gradient: "linear-gradient(135deg, #F59E0B, #B45309)",
        href: "https://silkura.vercel.app",
        github: "https://github.com/kolaw12",
        image: "/images/silkura.png",
        metrics: { label: "Conversion", value: "+15%" },
    },
    {
        title: "Aza Quest",
        description:
            "Feature-rich e-commerce platform with a focus on mobile responsiveness, seamless checkout, and dynamic product grids.",
        category: "Full-Stack",
        tags: ["Next.js", "React", "State Management", "Tailwind"],
        icon: ShoppingBag,
        gradient: "linear-gradient(135deg, #EF4444, #F97316)",
        href: "https://aza-quest.vercel.app",
        github: "https://github.com/kolaw12",
        image: "/images/aza-quest.png",
        metrics: { label: "Sales", value: "Live" },
    },
    {
        title: "DeeCoutoure",
        description:
            "Elegant fashion showcase and e-commerce site featuring curated collections and a smooth shopping experience.",
        category: "Full-Stack",
        tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
        icon: MessageSquare,
        gradient: "linear-gradient(135deg, #EC4899, #8B5CF6)",
        href: "https://dee-coutoure.vercel.app",
        github: "https://github.com/kolaw12",
        image: "/images/dee-coutoure.png",
        metrics: { label: "Design", value: "Premium" },
    },
];

export function ProjectsSection() {
    const [activeFilter, setActiveFilter] = useState("All");

    const filteredProjects =
        activeFilter === "All"
            ? PROJECTS
            : PROJECTS.filter((p) => p.category === activeFilter);

    return (
        <section id="projects" className="section" style={{ background: "var(--color-bg-elevated)" }}>
            <div className="section-container">
                <ScrollReveal>
                    <span className="section-label">{"// Projects"}</span>
                </ScrollReveal>

                <AnimatedText
                    text="Things I've Built"
                    as="h2"
                    style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "var(--text-4xl)",
                        fontWeight: 700,
                        letterSpacing: "-0.03em",
                        lineHeight: 1.1,
                        marginBottom: 16,
                    }}
                />

                <ScrollReveal delay={0.1}>
                    <p className="section-description" style={{ marginBottom: 40 }}>
                        A selection of projects showcasing my expertise in AI engineering,
                        from LLM applications to production ML systems.
                    </p>
                </ScrollReveal>

                {/* Filter tabs */}
                <ScrollReveal delay={0.2}>
                    <div
                        style={{
                            display: "flex",
                            gap: 8,
                            flexWrap: "wrap",
                            marginBottom: 40,
                        }}
                    >
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveFilter(cat)}
                                style={{
                                    padding: "8px 20px",
                                    borderRadius: "var(--radius-full)",
                                    border:
                                        activeFilter === cat
                                            ? "1px solid var(--color-accent-primary)"
                                            : "1px solid var(--color-border)",
                                    background:
                                        activeFilter === cat
                                            ? "var(--color-accent-glow)"
                                            : "transparent",
                                    color:
                                        activeFilter === cat
                                            ? "var(--color-accent-primary)"
                                            : "var(--color-text-secondary)",
                                    cursor: "pointer",
                                    fontSize: "var(--text-sm)",
                                    fontFamily: "var(--font-body)",
                                    fontWeight: 500,
                                    transition: "all var(--transition-base)",
                                }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </ScrollReveal>

                {/* Project grid */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
                        gap: 24,
                    }}
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project, i) => {
                            const Icon = project.icon;
                            return (
                                <motion.div
                                    key={project.title}
                                    layout
                                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    viewport={{ once: true }}
                                    animate={{ 
                                        y: [0, -8, 0],
                                    }}
                                    transition={{ 
                                        y: {
                                            duration: 5 + i, 
                                            repeat: Infinity, 
                                            ease: "easeInOut",
                                            delay: i * 0.2
                                        },
                                        opacity: { duration: 0.3, delay: i * 0.05 },
                                        scale: { duration: 0.3, delay: i * 0.05 }
                                    }}
                                >
                                    <TiltCard
                                        style={{
                                            height: "100%",
                                            display: "flex",
                                            flexDirection: "column",
                                        }}
                                        tiltDeg={6}
                                    >
                                        {/* Project header image or gradient */}
                                        <div
                                            style={{
                                                height: 180,
                                                background: project.image ? "none" : project.gradient,
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                position: "relative",
                                                overflow: "hidden",
                                            }}
                                        >
                                            {/* Metrics Badge */}
                                            {project.metrics && (
                                                <motion.div
                                                    animate={{ 
                                                        boxShadow: [
                                                            "0 0 0px rgba(var(--accent-rgb), 0)",
                                                            "0 0 15px rgba(var(--accent-rgb), 0.5)",
                                                            "0 0 0px rgba(var(--accent-rgb), 0)"
                                                        ]
                                                    }}
                                                    transition={{ duration: 2, repeat: Infinity }}
                                                    style={{
                                                        position: "absolute",
                                                        top: 12,
                                                        right: 12,
                                                        padding: "4px 10px",
                                                        borderRadius: "var(--radius-sm)",
                                                        background: "rgba(0,0,0,0.6)",
                                                        backdropFilter: "blur(4px)",
                                                        border: "1px solid rgba(255,255,255,0.1)",
                                                        zIndex: 2,
                                                        display: "flex",
                                                        flexDirection: "column",
                                                        alignItems: "flex-end",
                                                    }}
                                                >
                                                    <span style={{ fontSize: "8px", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", letterSpacing: "0.05em" }}>{project.metrics.label}</span>
                                                    <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--color-accent-primary)" }}>{project.metrics.value}</span>
                                                </motion.div>
                                            )}

                                            {project.image ? (
                                                /* eslint-disable-next-line @next/next/no-img-element */
                                                <img 
                                                    src={project.image} 
                                                    alt={project.title}
                                                    style={{
                                                        width: "100%",
                                                        height: "100%",
                                                        objectFit: "cover",
                                                        transition: "transform 0.5s ease",
                                                    }}
                                                    className="project-card-image"
                                                />
                                            ) : (
                                                <Icon
                                                    size={48}
                                                    style={{ color: "rgba(255,255,255,0.9)", zIndex: 1 }}
                                                />
                                            )}
                                            
                                            {/* Overlay gradient for text readability and glass effect */}
                                            <div
                                                style={{
                                                    position: "absolute",
                                                    inset: 0,
                                                    background: "linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 60%)",
                                                    zIndex: 1,
                                                }}
                                            />
                                            
                                            {/* Overlay grid pattern */}
                                            <div
                                                style={{
                                                    position: "absolute",
                                                    inset: 0,
                                                    backgroundImage:
                                                        "radial-gradient(rgba(255,255,255,0.1) 1px, transparent 1px)",
                                                    backgroundSize: "20px 20px",
                                                    zIndex: 1,
                                                }}
                                            />
                                        </div>

                                        {/* Content */}
                                        <div
                                            style={{
                                                padding: 24,
                                                flex: 1,
                                                display: "flex",
                                                flexDirection: "column",
                                            }}
                                        >
                                            <h3
                                                style={{
                                                    fontFamily: "var(--font-display)",
                                                    fontSize: "var(--text-xl)",
                                                    fontWeight: 600,
                                                    marginBottom: 8,
                                                    letterSpacing: "-0.01em",
                                                }}
                                            >
                                                {project.title}
                                            </h3>
                                            <p
                                                style={{
                                                    fontSize: "var(--text-sm)",
                                                    color: "var(--color-text-secondary)",
                                                    lineHeight: 1.6,
                                                    flex: 1,
                                                }}
                                            >
                                                {project.description}
                                            </p>

                                            {/* Tags */}
                                            <div
                                                style={{
                                                    display: "flex",
                                                    flexWrap: "wrap",
                                                    gap: 6,
                                                    margin: "16px 0",
                                                }}
                                            >
                                                {project.tags.map((tag) => (
                                                    <span
                                                        key={tag}
                                                        style={{
                                                            fontSize: "11px",
                                                            padding: "4px 10px",
                                                            borderRadius: "var(--radius-full)",
                                                            background: "var(--color-surface-hover)",
                                                            border: "1px solid var(--color-border)",
                                                            color: "var(--color-text-secondary)",
                                                            fontFamily: "var(--font-mono)",
                                                        }}
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>

                                            {/* Links */}
                                            <div
                                                style={{
                                                    display: "flex",
                                                    gap: 12,
                                                    paddingTop: 12,
                                                    borderTop: "1px solid var(--color-border)",
                                                }}
                                            >
                                                <a
                                                    href={project.github}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    style={{
                                                        display: "flex",
                                                        alignItems: "center",
                                                        gap: 6,
                                                        fontSize: "var(--text-sm)",
                                                        color: "var(--color-text-secondary)",
                                                        textDecoration: "none",
                                                        transition: "color var(--transition-fast)",
                                                    }}
                                                    onMouseEnter={(e) =>
                                                    (e.currentTarget.style.color =
                                                        "var(--color-accent-primary)")
                                                    }
                                                    onMouseLeave={(e) =>
                                                    (e.currentTarget.style.color =
                                                        "var(--color-text-secondary)")
                                                    }
                                                >
                                                    <Github size={16} /> Source
                                                </a>
                                                <a
                                                    href={project.href}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    style={{
                                                        display: "flex",
                                                        alignItems: "center",
                                                        gap: 6,
                                                        fontSize: "var(--text-sm)",
                                                        color: "var(--color-text-secondary)",
                                                        textDecoration: "none",
                                                        transition: "color var(--transition-fast)",
                                                    }}
                                                    onMouseEnter={(e) =>
                                                    (e.currentTarget.style.color =
                                                        "var(--color-accent-primary)")
                                                    }
                                                    onMouseLeave={(e) =>
                                                    (e.currentTarget.style.color =
                                                        "var(--color-text-secondary)")
                                                    }
                                                >
                                                    <ExternalLink size={16} /> Demo
                                                </a>
                                            </div>
                                        </div>
                                    </TiltCard>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
