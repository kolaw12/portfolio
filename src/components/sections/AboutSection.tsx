"use client";

import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { AnimatedText } from "@/components/motion/AnimatedText";
import { Counter } from "@/components/ui/Counter";

const STATS = [
    { number: "15+", label: "Projects Shipped" },
    { number: "8+", label: "ML Systems" },
    { number: "45", label: "GitHub Repos" },
    { number: "2+", label: "Years Experience" },
];

const HIGHLIGHTS = [
    {
        title: "Computer Vision",
        description: "Deep expertise in image and video model training, object detection, segmentation, and building production CV pipelines.",
    },
    {
        title: "Full-Stack Development",
        description: "End-to-end development from Python backends to React frontends with modern tooling.",
    },
    {
        title: "Production Engineering",
        description: "Systems that survive real-world traffic — rate limiting, error handling, and observability.",
    },
    {
        title: "Team Collaboration",
        description: "Experienced in agile workflows, code reviews, and cross-functional communication.",
    },
];

export function AboutSection() {
    return (
        <section id="about" className="section">
            <div className="section-container">
                <ScrollReveal>
                    <span className="section-label">01 — About</span>
                </ScrollReveal>

                <AnimatedText
                    text="Engineering Intelligence"
                    as="h2"
                    style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "var(--text-4xl)",
                        fontWeight: 600,
                        letterSpacing: "-0.02em",
                        lineHeight: 1.1,
                        marginBottom: 56,
                    }}
                />

                {/* Bio + Stats */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1.4fr 1fr",
                        gap: 64,
                        marginBottom: 72,
                        alignItems: "start",
                    }}
                    className="about-top-grid"
                >
                    <ScrollReveal>
                        <p
                            style={{
                                fontFamily: "var(--font-display)",
                                fontSize: "var(--text-2xl)",
                                fontWeight: 400,
                                fontStyle: "italic",
                                lineHeight: 1.5,
                                color: "var(--color-text-primary)",
                                marginBottom: 24,
                            }}
                        >
                            I&apos;m an ML Engineer specializing in computer vision, dedicated to building
                            machine learning systems that bridge the gap between research and real-world production.
                        </p>
                        <p style={{ color: "var(--color-text-secondary)", lineHeight: 1.8, marginBottom: 24, maxWidth: 520 }}>
                            My focus is on image and video model training, deployment, and robust MLOps
                            pipelines that deliver measurable value. Moses Kolawole.
                        </p>
                        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                            {["Python", "TypeScript", "PyTorch", "Next.js", "Docker"].map(tech => (
                                <span
                                    key={tech}
                                    style={{
                                        color: "var(--color-text-secondary)",
                                        padding: "4px 0",
                                        fontSize: "var(--text-xs)",
                                        borderBottom: "1px solid var(--color-border-strong)",
                                    }}
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={0.1}>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
                            {STATS.map((stat) => (
                                <div key={stat.label} style={{ borderTop: "1px solid var(--color-border-strong)", paddingTop: 12 }}>
                                    <div style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-3xl)", fontWeight: 500, color: "var(--color-text-primary)" }}>
                                        <Counter value={stat.number} />
                                    </div>
                                    <div style={{ fontSize: "var(--text-xs)", color: "var(--color-text-secondary)", marginTop: 4 }}>{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </ScrollReveal>
                </div>

                {/* Highlights — editorial numbered list */}
                <div>
                    {HIGHLIGHTS.map((item, i) => (
                        <ScrollReveal key={item.title} delay={i * 0.08}>
                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "60px 1fr 2fr",
                                    gap: 24,
                                    alignItems: "baseline",
                                    padding: "24px 0",
                                    borderTop: "1px solid var(--color-border)",
                                }}
                                className="about-highlight-row"
                            >
                                <span style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-lg)", color: "var(--color-text-muted)" }}>
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                                <h4 style={{ fontSize: "var(--text-base)", fontWeight: 600 }}>{item.title}</h4>
                                <p style={{ fontSize: "var(--text-sm)", color: "var(--color-text-secondary)", lineHeight: 1.6 }}>{item.description}</p>
                            </div>
                        </ScrollReveal>
                    ))}
                    <div style={{ borderTop: "1px solid var(--color-border)" }} />
                </div>
            </div>

            <style jsx>{`
                @media (max-width: 768px) {
                    .about-top-grid {
                        grid-template-columns: 1fr !important;
                        gap: 40px !important;
                    }
                    .about-highlight-row {
                        grid-template-columns: 40px 1fr !important;
                    }
                    .about-highlight-row p {
                        grid-column: 1 / -1;
                    }
                }
            `}</style>
        </section>
    );
}
