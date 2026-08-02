"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { AnimatedText } from "@/components/motion/AnimatedText";

const SKILL_CATEGORIES = [
    {
        title: "AI & Machine Learning",
        skills: [
            { name: "Python", level: 95 },
            { name: "TensorFlow / PyTorch", level: 85 },
            { name: "LLM Fine-tuning", level: 90 },
            { name: "NLP / NLU", level: 88 },
            { name: "Computer Vision", level: 75 },
            { name: "Prompt Engineering", level: 95 },
        ],
    },
    {
        title: "Backend & APIs",
        skills: [
            { name: "FastAPI", level: 92 },
            { name: "Django / Flask", level: 80 },
            { name: "REST & WebSocket", level: 90 },
            { name: "PostgreSQL / Redis", level: 85 },
            { name: "Docker & CI/CD", level: 78 },
            { name: "AWS / GCP", level: 72 },
        ],
    },
    {
        title: "Frontend & Tools",
        skills: [
            { name: "React / Next.js", level: 85 },
            { name: "TypeScript", level: 82 },
            { name: "Tailwind CSS", level: 88 },
            { name: "Git / GitHub", level: 92 },
            { name: "Figma / Design", level: 65 },
            { name: "Agile / Scrum", level: 80 },
        ],
    },
];

export function SkillsSection() {
    return (
        <section id="skills" className="section">
            <div className="section-container">
                <ScrollReveal>
                    <span className="section-label">{"// Skills"}</span>
                </ScrollReveal>

                <AnimatedText
                    text="My Technical Arsenal"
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
                    <p className="section-description" style={{ marginBottom: 48 }}>
                        Technologies and tools I use to bring ideas to life.
                    </p>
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
                            animate={{ 
                                y: [0, -10, 0],
                            }}
                            transition={{ 
                                y: {
                                    duration: 6 + catIdx, 
                                    repeat: Infinity, 
                                    ease: "easeInOut",
                                    delay: catIdx * 0.2
                                },
                                opacity: { duration: 0.5, delay: catIdx * 0.1 },
                                default: { duration: 0.5, delay: catIdx * 0.1 }
                            }}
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

                            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                                {category.skills.map((skill, i) => (
                                    <div key={skill.name}>
                                        <div
                                            style={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                marginBottom: 6,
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
                                            <span
                                                style={{
                                                    fontSize: "var(--text-xs)",
                                                    fontFamily: "var(--font-mono)",
                                                    color: "var(--color-text-muted)",
                                                }}
                                            >
                                                {skill.level}%
                                            </span>
                                        </div>
                                        <div
                                            style={{
                                                height: 4,
                                                borderRadius: "var(--radius-full)",
                                                background: "var(--color-border)",
                                                overflow: "hidden",
                                            }}
                                        >
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${skill.level}%` }}
                                                viewport={{ once: true }}
                                                transition={{ 
                                                    duration: 1.5, 
                                                    ease: "easeOut",
                                                    delay: (catIdx * 6 + i) * 0.05
                                                }}
                                                style={{
                                                    height: "100%",
                                                    borderRadius: "var(--radius-full)",
                                                    background:
                                                        "linear-gradient(90deg, var(--color-accent-primary), var(--color-accent-secondary))",
                                                }}
                                            />
                                        </div>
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
