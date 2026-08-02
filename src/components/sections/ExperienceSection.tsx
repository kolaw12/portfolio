"use client";

import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { AnimatedText } from "@/components/motion/AnimatedText";
import { Briefcase, Calendar } from "lucide-react";

const EXPERIENCES = [
    {
        role: "AI Fellow",
        company: "NUPAT AI Fellowship",
        period: "2025 - Present",
        concurrent: true,
        description:
            "Intensive research and development fellowship focused on advanced ML architectures, model training pipelines, and production-grade ML solutions.",
        highlights: [
            "Conducted research on advanced ML architectures and model optimization",
            "Developed end-to-end MLOps pipelines for medical diagnostic tools",
            "Collaborated on NLP-based educational tools for national examinations",
        ],
    },
    {
        role: "ML Engineer",
        company: "FreeLance / Projects",
        period: "2023 - Present",
        concurrent: true,
        description:
            "Building production-grade ML applications including intelligent study tools, document processors, and recommendation frameworks. Designing scalable ML pipelines and APIs.",
        highlights: [
            "Developed StudyMate AI — an ML-powered learning platform",
            "Built document intelligence pipeline with OCR and NLP",
            "Created reusable model evaluation toolkit",
        ],
    },
    {
        role: "Software Developer",
        company: "Projects & Open Source",
        period: "2022 - 2023",
        description:
            "Full-stack development with focus on Python backends, React frontends, and integrating ML capabilities into web applications.",
        highlights: [
            "Built full-stack library management system",
            "Contributed to open-source ML tools",
            "Implemented authentication & authorization systems",
        ],
    },
    {
        role: "Computer Science Student",
        company: "University",
        period: "2021 - 2025",
        description:
            "Pursuing a degree in Computer Science with focus on Machine Learning and Software Engineering fundamentals.",
        highlights: [
            "Specialized coursework in Machine Learning",
            "Research in NLP and predictive modeling",
            "Active in tech communities and hackathons",
        ],
    },
];

const AT_A_GLANCE = [
    { label: "Career started", value: "2021" },
    { label: "Current role", value: "AI Fellow — NUPAT AI Fellowship" },
    { label: "Applications shipped", value: "15+" },
    { label: "Repositories", value: "45" },
    { label: "Core stack", value: "Next.js, Python, PyTorch, Scikit-learn, MLOps" },
];

export function ExperienceSection() {
    return (
        <section
            id="experience"
            className="section"
            style={{ background: "var(--color-bg-elevated)" }}
        >
            <div className="section-container">
                <ScrollReveal>
                    <span className="section-label">04 — Experience</span>
                </ScrollReveal>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 64, alignItems: "start" }} className="experience-layout">
                    <div>
                        <AnimatedText
                            text="Professional Journey"
                            as="h2"
                            style={{
                                fontFamily: "var(--font-display)",
                                fontSize: "var(--text-4xl)",
                                fontWeight: 600,
                                letterSpacing: "-0.02em",
                                lineHeight: 1.1,
                                marginBottom: 32,
                            }}
                        />
                        <ScrollReveal delay={0.2}>
                            <p style={{ color: "var(--color-text-secondary)", marginBottom: 40, lineHeight: 1.7 }}>
                                A chronological log of my evolution as an engineer. From university research
                                to building production ML systems, each step has been a milestone in
                                bridging complexity with usability.
                            </p>
                        </ScrollReveal>

                        {/* At a glance — plain stat list */}
                        <div>
                            {AT_A_GLANCE.map((item) => (
                                <div
                                    key={item.label}
                                    style={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        gap: 16,
                                        padding: "14px 0",
                                        borderTop: "1px solid var(--color-border)",
                                        fontSize: "var(--text-sm)",
                                    }}
                                >
                                    <span style={{ color: "var(--color-text-secondary)" }}>{item.label}</span>
                                    <span style={{ color: "var(--color-text-primary)", fontWeight: 500, textAlign: "right" }}>{item.value}</span>
                                </div>
                            ))}
                            <div style={{ borderTop: "1px solid var(--color-border)" }} />
                        </div>
                    </div>

                    {/* Timeline */}
                    <div style={{ position: "relative", paddingLeft: 32 }}>
                    {/* Vertical line */}
                    <div
                        aria-hidden="true"
                        style={{
                            position: "absolute",
                            left: 7,
                            top: 0,
                            bottom: 0,
                            width: 1,
                            background: "var(--color-border-strong)",
                        }}
                    />

                    {EXPERIENCES.map((exp, i) => (
                        <ScrollReveal key={exp.role + exp.company} delay={i * 0.15}>
                            <div
                                style={{
                                    position: "relative",
                                    marginBottom: 48,
                                }}
                            >
                                {/* Timeline dot */}
                                <div
                                    style={{
                                        position: "absolute",
                                        left: -29,
                                        top: 6,
                                        width: 14,
                                        height: 14,
                                        borderRadius: "50%",
                                        background: "var(--color-bg-elevated)",
                                        border: "2px solid var(--color-accent-primary)",
                                    }}
                                />

                                <div
                                    className="glass-card"
                                    style={{
                                        padding: 28,
                                    }}
                                >
                                    {/* Header */}
                                    <div
                                        style={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            alignItems: "flex-start",
                                            flexWrap: "wrap",
                                            gap: 8,
                                            marginBottom: 12,
                                        }}
                                    >
                                        <div>
                                            <h3
                                                style={{
                                                    fontFamily: "var(--font-display)",
                                                    fontSize: "var(--text-xl)",
                                                    fontWeight: 600,
                                                    letterSpacing: "-0.01em",
                                                }}
                                            >
                                                {exp.role}
                                            </h3>
                                            <div
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: 6,
                                                    fontSize: "var(--text-sm)",
                                                    color: "var(--color-accent-primary)",
                                                    fontWeight: 500,
                                                    marginTop: 4,
                                                }}
                                            >
                                                <Briefcase size={14} />
                                                {exp.company}
                                            </div>
                                        </div>
                                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                            <div
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: 6,
                                                    fontSize: "var(--text-xs)",
                                                    color: "var(--color-text-muted)",
                                                    padding: "4px 12px",
                                                    borderRadius: "var(--radius-full)",
                                                    border: "1px solid var(--color-border)",
                                                }}
                                            >
                                                <Calendar size={12} />
                                                {exp.period}
                                            </div>
                                            {exp.concurrent && (
                                                <span
                                                    style={{
                                                        fontSize: "var(--text-xs)",
                                                        color: "var(--color-accent-primary)",
                                                        padding: "4px 10px",
                                                        borderRadius: "var(--radius-full)",
                                                        border: "1px solid var(--color-border)",
                                                    }}
                                                    title="Overlaps with another concurrent role"
                                                >
                                                    Concurrent
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <p
                                        style={{
                                            fontSize: "var(--text-sm)",
                                            color: "var(--color-text-secondary)",
                                            lineHeight: 1.6,
                                            marginBottom: 16,
                                        }}
                                    >
                                        {exp.description}
                                    </p>

                                    {/* Highlights */}
                                    <ul
                                        style={{
                                            listStyle: "none",
                                            display: "flex",
                                            flexDirection: "column",
                                            gap: 8,
                                        }}
                                    >
                                        {exp.highlights.map((h) => (
                                            <li
                                                key={h}
                                                style={{
                                                    fontSize: "var(--text-sm)",
                                                    color: "var(--color-text-secondary)",
                                                    display: "flex",
                                                    alignItems: "baseline",
                                                    gap: 8,
                                                }}
                                            >
                                                <span
                                                    style={{
                                                        width: 4,
                                                        height: 4,
                                                        borderRadius: "50%",
                                                        background: "var(--color-accent-primary)",
                                                        flexShrink: 0,
                                                        marginTop: 7,
                                                    }}
                                                />
                                                {h}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
