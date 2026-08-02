"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { AnimatedText } from "@/components/motion/AnimatedText";

type Tier = "Core" | "Proficient" | "Familiar";

const TIER_DOTS: Record<Tier, number> = {
    Core: 3,
    Proficient: 2,
    Familiar: 1,
};

const SKILL_CATEGORIES: { title: string; skills: { name: string; tier: Tier }[] }[] = [
    {
        title: "Computer Vision & ML",
        skills: [
            { name: "Computer Vision", tier: "Core" },
            { name: "Object Detection & Segmentation", tier: "Core" },
            { name: "PyTorch / TensorFlow", tier: "Core" },
            { name: "Python", tier: "Core" },
            { name: "OpenCV / Image Processing", tier: "Proficient" },
            { name: "MLOps / Model Serving", tier: "Proficient" },
        ],
    },
    {
        title: "Backend & APIs",
        skills: [
            { name: "FastAPI", tier: "Core" },
            { name: "Django / Flask", tier: "Proficient" },
            { name: "REST & WebSocket", tier: "Core" },
            { name: "PostgreSQL / Redis", tier: "Proficient" },
            { name: "Docker & CI/CD", tier: "Proficient" },
            { name: "AWS / GCP", tier: "Familiar" },
        ],
    },
    {
        title: "Frontend & Tools",
        skills: [
            { name: "React / Next.js", tier: "Proficient" },
            { name: "TypeScript", tier: "Proficient" },
            { name: "Tailwind CSS", tier: "Core" },
            { name: "Git / GitHub", tier: "Core" },
            { name: "Figma / Design", tier: "Familiar" },
            { name: "Agile / Scrum", tier: "Proficient" },
        ],
    },
];

function TierDots({ tier }: { tier: Tier }) {
    const filled = TIER_DOTS[tier];
    return (
        <span style={{ display: "inline-flex", gap: 4 }} aria-label={tier} title={tier}>
            {[0, 1, 2].map((i) => (
                <span
                    key={i}
                    style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: i < filled ? "var(--color-accent-primary)" : "var(--color-border-strong)",
                    }}
                />
            ))}
        </span>
    );
}

export function SkillsSection() {
    return (
        <section id="skills" className="section">
            <div className="section-container">
                <ScrollReveal>
                    <span className="section-label">03 — Skills</span>
                </ScrollReveal>

                <AnimatedText
                    text="My Technical Arsenal"
                    as="h2"
                    style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "var(--text-4xl)",
                        fontWeight: 600,
                        letterSpacing: "-0.03em",
                        lineHeight: 1.1,
                        marginBottom: 16,
                    }}
                />

                <ScrollReveal delay={0.1}>
                    <p className="section-description" style={{ marginBottom: 32 }}>
                        Technologies and tools I use to bring ideas to life.
                    </p>
                </ScrollReveal>

                <ScrollReveal delay={0.15}>
                    <div
                        style={{
                            display: "flex",
                            gap: 20,
                            alignItems: "center",
                            marginBottom: 40,
                            fontSize: "var(--text-xs)",
                            color: "var(--color-text-muted)",
                            fontFamily: "var(--font-body)",
                        }}
                    >
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                            <TierDots tier="Core" /> Core
                        </span>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                            <TierDots tier="Proficient" /> Proficient
                        </span>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                            <TierDots tier="Familiar" /> Familiar
                        </span>
                    </div>
                </ScrollReveal>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                        gap: 24,
                    }}
                >
                    {SKILL_CATEGORIES.map((category, catIdx) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -4 }}
                            transition={{ duration: 0.5, delay: catIdx * 0.1 }}
                            className="glass-card"
                            style={{
                                padding: 28,
                                height: "100%",
                            }}
                        >
                            <h3
                                style={{
                                    fontFamily: "var(--font-display)",
                                    fontSize: "var(--text-lg)",
                                    fontWeight: 600,
                                    marginBottom: 24,
                                    letterSpacing: "-0.01em",
                                    color: "var(--color-accent-primary)",
                                }}
                            >
                                {category.title}
                            </h3>

                            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                                {category.skills.map((skill) => (
                                    <div
                                        key={skill.name}
                                        style={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            alignItems: "center",
                                            padding: "8px 0",
                                            borderBottom: "1px solid var(--color-border)",
                                        }}
                                    >
                                        <span
                                            style={{
                                                fontSize: "var(--text-sm)",
                                                color: "var(--color-text-primary)",
                                                fontWeight: 500,
                                            }}
                                        >
                                            {skill.name}
                                        </span>
                                        <TierDots tier={skill.tier} />
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
