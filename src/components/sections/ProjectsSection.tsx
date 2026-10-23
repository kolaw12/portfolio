"use client";

import { useState } from "react";
import Image from "next/image";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { AnimatedText } from "@/components/motion/AnimatedText";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Bot, BrainCircuit, Cpu, MessageSquare, Globe, ShoppingBag, Activity, GraduationCap, ScanSearch, BookOpen } from "lucide-react";

const CATEGORIES = ["All", "ML", "Full-Stack", "Automation"];

const PROJECTS = [
    {
        title: "Object Detector",
        description:
            "Real-time object detection demo — upload an image and a pretrained YOLOv8 model draws bounding boxes and labels around what it finds, served through a FastAPI backend.",
        categories: ["ML"],
        tags: ["Python", "FastAPI", "YOLOv8", "PyTorch", "Docker"],
        icon: ScanSearch,
        href: "https://cv-object-detector.onrender.com",
        github: "https://github.com/kolaw12/cv-object-detector",
        image: "/images/object-detector-homepage.png",
        metrics: { label: "Classes", value: "80" },
    },
    {
        title: "OlukoAI",
        description:
            "Intelligent study companion powered by ML models — document processing, voice narration, quiz generation, and text-to-speech for learning material.",
        categories: ["ML"],
        tags: ["FastAPI", "React", "NLP", "TTS", "OCR"],
        icon: BrainCircuit,
        href: "https://oluko-ai.vercel.app/",
        github: "https://github.com/kolaw12/studymate-ai.git",
        image: "/images/olukoai-homepage.png",
        metrics: { label: "Accuracy", value: "94%" },
    },
    {
        title: "MetroGroup",
        description:
            "Premium real estate platform featuring high-end property listings, advanced search filters, and a cinematic user experience.",
        categories: ["Full-Stack"],
        tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
        icon: Globe,
        href: "https://www.mtscape.com",
        github: "https://github.com/kolaw12",
        image: "/images/metrogroup-homepage.png",
        metrics: { label: "Perf", value: "100/100" },
    },
    {
        title: "Elyse Residence",
        description:
            "Luxury residential landing page with sophisticated animations, property showcases, and an elegant lifestyle-focused design.",
        categories: ["Full-Stack"],
        tags: ["Next.js", "React", "Framer Motion", "GSAP"],
        icon: Activity,
        href: "https://elyse-residence-kohl.vercel.app/",
        github: "https://github.com/kolaw12",
        image: "/images/elyse-homepage.png",
        metrics: { label: "Load", value: "0.8s" },
    },
    {
        title: "Best Legacy Divine School",
        description:
            "Modern educational management system for academic institutions, streamlining student enrollment, admissions, and campus communications.",
        categories: ["Full-Stack"],
        tags: ["Next.js", "Tailwind CSS", "TypeScript", "Vercel"],
        icon: GraduationCap,
        href: "https://www.blds.com.ng",
        github: "https://github.com/kolaw12/best-legacy-school.git",
        image: "/images/best-legacy-homepage.png",
        metrics: { label: "Users", value: "1k+" },
    },
    {
        title: "BiblioDesk",
        description:
            "Library management dashboard for organizing books, students, borrowing, returns, defaulters, inventory availability, and outstanding fines.",
        categories: ["Full-Stack"],
        tags: ["Next.js", "TypeScript", "Dashboard", "Database"],
        icon: BookOpen,
        href: "https://library-management-system-beta-khaki.vercel.app/",
        github: "https://github.com/kolaw12",
        image: "/images/bibliodesk.png",
        metrics: { label: "System", value: "Live" },
    },
    {
        title: "AI Quiz Generator",
        description:
            "Retrieval-based system for generating JAMB past questions using document embeddings and semantic search techniques.",
        categories: ["ML"],
        tags: ["Python", "Retrieval", "Embeddings", "Pinecone", "OpenAI"],
        icon: Bot,
        href: "https://github.com/kolaw12/ai-quiz-generator",
        github: "https://github.com/kolaw12/ai-quiz-generator",
        metrics: { label: "Retrieval", value: "98%" },
    },
    {
        title: "HealthCare Agency",
        description:
            "Comprehensive medical services platform for healthcare agencies, featuring department management and integrated health product shop.",
        categories: ["Full-Stack"],
        tags: ["React", "Bootstrap", "Vercel", "State Management"],
        icon: Activity,
        href: "https://health-care-virid.vercel.app/",
        github: "https://github.com/kolaw12/HealthCare.git",
        image: "/images/healthcare-agency.png",
        metrics: { label: "Uptime", value: "99.9%" },
    },
    {
        title: "MLOps Pipeline",
        description:
            "End-to-end machine learning pipeline orchestrating data ingestion, training, evaluation, and deployment with MLflow.",
        categories: ["ML", "Automation"],
        tags: ["Python", "MLflow", "DVC", "Docker", "CI/CD"],
        icon: Cpu,
        href: "https://github.com/kolaw12/MLops-end-end-project",
        github: "https://github.com/kolaw12/MLops-end-end-project",
        metrics: { label: "CI/CD", value: "Fully Auto" },
    },
    {
        title: "Silkura E-commerce",
        description:
            "Premium e-commerce platform for luxury apparel, featuring dynamic collections, secure checkout with Stripe, and elegant design.",
        categories: ["Full-Stack"],
        tags: ["Next.js", "Stripe", "Supabase", "Tailwind"],
        icon: ShoppingBag,
        href: "https://silkura.vercel.app",
        github: "https://github.com/kolaw12",
        image: "/images/silkura.png",
        metrics: { label: "Conversion", value: "+15%" },
    },
    {
        title: "AzaQuest",
        description:
            "Modern e-commerce storefront for a Lagos clothing brand, featuring curated collections, responsive product discovery, and a streamlined shopping experience.",
        categories: ["Full-Stack"],
        tags: ["Next.js", "React", "State Management", "Tailwind"],
        icon: ShoppingBag,
        href: "https://azaquest.vercel.app/",
        github: "https://github.com/kolaw12",
        image: "/images/azaquest.png",
        metrics: { label: "Sales", value: "Live" },
    },
    {
        title: "DeeCoutoure",
        description:
            "Elegant fashion showcase and e-commerce site featuring curated collections and a smooth shopping experience.",
        categories: ["Full-Stack"],
        tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
        icon: MessageSquare,
        href: "https://dee-coutoure.vercel.app",
        github: "https://github.com/kolaw12",
        metrics: { label: "Design", value: "Premium" },
    },
];

export function ProjectsSection() {
    const [activeFilter, setActiveFilter] = useState("All");

    const filteredProjects =
        activeFilter === "All"
            ? PROJECTS
            : PROJECTS.filter((p) => p.categories.includes(activeFilter));

    return (
        <section id="projects" className="section" style={{ background: "var(--color-bg-elevated)" }}>
            <div className="section-container">
                <ScrollReveal>
                    <span className="section-label">02 — Projects</span>
                </ScrollReveal>

                <AnimatedText
                    text="Things I've Built"
                    as="h2"
                    style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "var(--text-4xl)",
                        fontWeight: 600,
                        letterSpacing: "-0.02em",
                        lineHeight: 1.1,
                        marginBottom: 16,
                    }}
                />

                <ScrollReveal delay={0.1}>
                    <p className="section-description" style={{ marginBottom: 40 }}>
                        A selection of projects showcasing my expertise in ML engineering,
                        from data pipelines to production ML systems.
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
                                    background: "transparent",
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
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    viewport={{ once: true }}
                                    whileHover={{ y: -4 }}
                                    transition={{ duration: 0.3, delay: i * 0.05 }}
                                    style={{
                                        height: "100%",
                                        display: "flex",
                                        flexDirection: "column",
                                        border: "1px solid var(--color-border)",
                                        background: "var(--color-bg-card)",
                                    }}
                                >
                                    {/* Project header image or flat icon block */}
                                    <div
                                        style={{
                                            height: 180,
                                            background: "var(--color-bg-overlay)",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            position: "relative",
                                            overflow: "hidden",
                                            borderBottom: "1px solid var(--color-border)",
                                        }}
                                    >
                                        {/* Metrics label */}
                                        {project.metrics && (
                                            <div
                                                style={{
                                                    position: "absolute",
                                                    top: 12,
                                                    right: 12,
                                                    padding: "4px 10px",
                                                    background: "var(--color-bg-base)",
                                                    border: "1px solid var(--color-border)",
                                                    zIndex: 2,
                                                    display: "flex",
                                                    flexDirection: "column",
                                                    alignItems: "flex-end",
                                                }}
                                            >
                                                <span style={{ fontSize: "8px", textTransform: "uppercase", color: "var(--color-text-muted)", letterSpacing: "0.05em" }}>{project.metrics.label}</span>
                                                <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--color-accent-primary)" }}>{project.metrics.value}</span>
                                            </div>
                                        )}

                                        {project.image ? (
                                            <Image
                                                src={project.image}
                                                alt={project.title}
                                                fill
                                                sizes="(max-width: 768px) 100vw, 340px"
                                                style={{ objectFit: "cover" }}
                                            />
                                        ) : (
                                            <Icon size={40} style={{ color: "var(--color-text-muted)" }} />
                                        )}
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
                                                        border: "1px solid var(--color-border)",
                                                        color: "var(--color-text-secondary)",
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
                                                className="link-hover-accent"
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: 6,
                                                    fontSize: "var(--text-sm)",
                                                    color: "var(--color-text-secondary)",
                                                    textDecoration: "none",
                                                }}
                                            >
                                                <Github size={16} /> Source
                                            </a>
                                            <a
                                                href={project.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="link-hover-accent"
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: 6,
                                                    fontSize: "var(--text-sm)",
                                                    color: "var(--color-text-secondary)",
                                                    textDecoration: "none",
                                                }}
                                            >
                                                <ExternalLink size={16} /> Demo
                                            </a>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
