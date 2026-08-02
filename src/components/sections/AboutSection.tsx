"use client";

import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { AnimatedText } from "@/components/motion/AnimatedText";
import { Code, Brain, Rocket, Users } from "lucide-react";
import { motion } from "framer-motion";
import { Counter } from "@/components/ui/Counter";

const STATS = [
    { number: "15+", label: "Projects Shipped" },
    { number: "8+", label: "AI/ML Systems" },
    { number: "45", label: "GitHub Repos" },
    { number: "2+", label: "Years Experience" },
];

const HIGHLIGHTS = [
    {
        icon: Brain,
        title: "AI & Machine Learning",
        description: "Deep expertise in LLMs, NLP, computer vision, and building production ML pipelines.",
    },
    {
        icon: Code,
        title: "Full-Stack Development",
        description: "End-to-end development from Python backends to React frontends with modern tooling.",
    },
    {
        icon: Rocket,
        title: "Production Engineering",
        description: "Systems that survive real-world traffic — rate limiting, error handling, and observability.",
    },
    {
        icon: Users,
        title: "Team Collaboration",
        description: "Experienced in agile workflows, code reviews, and cross-functional communication.",
    },
];

export function AboutSection() {
    return (
        <section id="about" className="section" style={{ overflow: "hidden" }}>
            <div className="section-container">
                <ScrollReveal>
                    <span className="section-label">{"// About Me"}</span>
                </ScrollReveal>

                <AnimatedText
                    text="Engineering Intelligence"
                    as="h2"
                    style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "var(--text-4xl)",
                        fontWeight: 700,
                        letterSpacing: "-0.03em",
                        lineHeight: 1.1,
                        marginBottom: 48,
                    }}
                />

                {/* Bento Grid */}
                <div className="bento-grid">
                    {/* Main Bio Cell */}
                    <motion.div 
                        className="bento-cell bento-cell-2x2 glass-card gradient-border"
                        animate={{ 
                            y: [0, -10, 0],
                        }}
                        transition={{ 
                            duration: 6, 
                            repeat: Infinity, 
                            ease: "easeInOut" 
                        }}
                    >
                        <ScrollReveal>
                            <h3 className="glow-text" style={{ marginBottom: 16, fontSize: "var(--text-xl)" }}>Moses Kolawole</h3>
                            <p style={{ color: "var(--color-text-secondary)", lineHeight: 1.8 }}>
                                I&apos;m an AI Engineer dedicated to building intelligent systems that 
                                bridge the gap between research and real-world production. 
                                My focus is on LLMs, Agentic workflows, and robust MLOps pipelines 
                                that deliver measurable value.
                            </p>
                            <div style={{ marginTop: 24, display: "flex", gap: 12, flexWrap: "wrap" }}>
                                {["Python", "TypeScript", "PyTorch", "Next.js", "Docker"].map(tech => (
                                    <span key={tech} className="tech-tag" style={{ background: "var(--color-bg-elevated)", padding: "4px 12px", borderRadius: 100, fontSize: "var(--text-xs)", border: "1px solid var(--color-border)" }}>
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </ScrollReveal>
                    </motion.div>

                    {/* Stats Cells */}
                    {STATS.slice(0, 2).map((stat, i) => (
                        <motion.div 
                            key={stat.label} 
                            className="bento-cell glass-card" 
                            style={{ textAlign: "center", display: "flex", flexDirection: "column", justifyContent: "center" }}
                            animate={{ 
                                y: [0, 5, 0],
                                rotate: [0, 1, 0]
                            }}
                            transition={{ 
                                duration: 5 + i, 
                                repeat: Infinity, 
                                ease: "easeInOut",
                                delay: i * 0.5
                            }}
                        >
                            <ScrollReveal delay={i * 0.1}>
                                <div className="glow-text" style={{ fontSize: "var(--text-3xl)", fontWeight: 700, color: "var(--color-accent-primary)" }}>
                                    <Counter value={stat.number} />
                                </div>
                                <div style={{ fontSize: "var(--text-xs)", color: "var(--color-text-secondary)", marginTop: 4 }}>{stat.label}</div>
                            </ScrollReveal>
                        </motion.div>
                    ))}

                    {/* Highlights */}
                    {HIGHLIGHTS.map((item, i) => {
                        const Icon = item.icon;
                        return (
                            <motion.div 
                                key={item.title} 
                                className="bento-cell glass-card gradient-border" 
                                style={{ padding: 24 }}
                                whileHover={{ scale: 1.02 }}
                                animate={{ 
                                    x: [0, i % 2 === 0 ? 5 : -5, 0]
                                }}
                                transition={{ 
                                    duration: 7 + i, 
                                    repeat: Infinity, 
                                    ease: "easeInOut"
                                }}
                            >
                                <ScrollReveal delay={i * 0.1}>
                                    <div style={{ width: 40, height: 40, borderRadius: 8, background: "var(--color-accent-glow)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                                        <Icon size={20} style={{ color: "var(--color-accent-primary)" }} />
                                    </div>
                                    <h4 style={{ fontSize: "var(--text-sm)", fontWeight: 600, marginBottom: 8 }}>{item.title}</h4>
                                    <p style={{ fontSize: "var(--text-xs)", color: "var(--color-text-secondary)", lineHeight: 1.5 }}>{item.description}</p>
                                </ScrollReveal>
                            </motion.div>
                        );
                    })}

                    {/* Remaining Stats */}
                    {STATS.slice(2).map((stat, i) => (
                        <motion.div 
                            key={stat.label} 
                            className="bento-cell glass-card" 
                            style={{ textAlign: "center", display: "flex", flexDirection: "column", justifyContent: "center" }}
                            animate={{ 
                                scale: [1, 1.05, 1]
                            }}
                            transition={{ 
                                duration: 8 + i, 
                                repeat: Infinity, 
                                ease: "easeInOut"
                            }}
                        >
                            <ScrollReveal delay={i * 0.1}>
                                <div className="glow-text" style={{ fontSize: "var(--text-3xl)", fontWeight: 700, color: "var(--color-accent-secondary)" }}>
                                    <Counter value={stat.number} />
                                </div>
                                <div style={{ fontSize: "var(--text-xs)", color: "var(--color-text-secondary)", marginTop: 4 }}>{stat.label}</div>
                            </ScrollReveal>
                        </motion.div>
                    ))}
                </div>
            </div>

            <style jsx>{`
                .bento-grid {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    grid-auto-rows: minmax(160px, auto);
                    gap: 16px;
                }
                .bento-cell {
                    padding: 32px;
                    display: flex;
                    flex-direction: column;
                    height: 100%;
                }
                .bento-cell-2x2 {
                    grid-column: span 2;
                    grid-row: span 2;
                    justify-content: center;
                }
                @media (max-width: 1024px) {
                    .bento-grid {
                        grid-template-columns: repeat(2, 1fr);
                    }
                }
                @media (max-width: 640px) {
                    .bento-grid {
                        grid-template-columns: 1fr;
                    }
                    .bento-cell-2x2 {
                        grid-column: span 1;
                        grid-row: span 1;
                    }
                }
            `}</style>
        </section>
    );
}
