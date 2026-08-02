"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download, Mail } from "lucide-react";
import { AnimatedText } from "@/components/motion/AnimatedText";
import { Typewriter } from "@/components/motion/Typewriter";

export function HeroSection() {
    return (
        <section
            id="hero"
            style={{
                position: "relative",
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
                paddingTop: "var(--nav-height)",
            }}
        >
            {/* Content layout: 2-column grid on desktop */}
            <div
                style={{
                    position: "relative",
                    zIndex: 2,
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
                    alignItems: "center",
                    gap: 48,
                    width: "100%",
                    maxWidth: 1200,
                    padding: "0 24px",
                }}
            >
                {/* Left Column: Text & CTAs */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", textAlign: "left" }}>
                    {/* Status badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 8,
                            padding: "6px 16px",
                            borderRadius: "var(--radius-full)",
                            border: "1px solid var(--color-border)",
                            marginBottom: 24,
                            fontSize: "var(--text-sm)",
                            color: "var(--color-text-secondary)",
                        }}
                    >
                        <span
                            style={{
                                width: 6,
                                height: 6,
                                borderRadius: "50%",
                                background: "var(--color-accent-primary)",
                            }}
                        />
                        <span>Available for opportunities</span>
                    </motion.div>

                    {/* Headline */}
                    <AnimatedText
                        text="I Build Intelligent Systems That Matter"
                        as="h1"
                        delay={0.3}
                        style={{
                            fontFamily: "var(--font-display)",
                            fontSize: "var(--text-hero)",
                            fontWeight: 500,
                            lineHeight: 1.05,
                            letterSpacing: "-0.02em",
                            marginBottom: 24,
                            justifyContent: "flex-start",
                        }}
                    />

                    {/* Subtitle */}
                    <Typewriter
                        text="ML Engineer specializing in computer vision — crafting production-grade image and video intelligence systems, model training pipelines, and MLOps infrastructure that ships, scales, and survives."
                        as="p"
                        delay={1.2}
                        speed={0.03}
                        style={{
                            fontSize: "var(--text-xl)",
                            color: "var(--color-text-secondary)",
                            maxWidth: 500,
                            marginBottom: 40,
                            lineHeight: 1.6,
                        }}
                    />

                    {/* CTA buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.4, duration: 0.6 }}
                        className="flex flex-col sm:flex-row items-center justify-start gap-4"
                    >
                        <a href="#projects" className="btn-primary">
                            View Projects
                        </a>
                        <a href="/resume.pdf" target="_blank" className="btn-secondary" style={{ alignItems: "center", gap: 8 }}>
                            <Download size={16} />
                            Download CV
                        </a>
                        <a href="#contact" className="btn-secondary" style={{ alignItems: "center", gap: 8 }}>
                            <Mail size={16} />
                            Get In Touch
                        </a>
                    </motion.div>
                </div>

                {/* Right Column: Profile Portrait */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.7 }}
                    style={{
                        position: "relative",
                        width: "100%",
                        aspectRatio: "3/4",
                        maxWidth: 460,
                        margin: "0 auto",
                        border: "1px solid var(--color-border)",
                    }}
                >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src="/images/hero-profile.png"
                        alt="Moses Kolawole"
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            display: "block",
                        }}
                    />

                    {/* Flat index-style label */}
                    <div
                        style={{
                            position: "absolute",
                            bottom: 16,
                            left: 16,
                            background: "var(--color-bg-base)",
                            border: "1px solid var(--color-border)",
                            color: "var(--color-text-primary)",
                            padding: "6px 14px",
                            fontFamily: "var(--font-body)",
                            fontWeight: 600,
                            fontSize: "var(--text-xs)",
                            letterSpacing: "0.08em",
                            textTransform: "uppercase",
                        }}
                    >
ML Engineer
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 0.5 }}
                style={{
                    position: "absolute",
                    bottom: 40,
                    left: "50%",
                    transform: "translateX(-50%)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 8,
                    zIndex: 2,
                }}
            >
                <span
                    style={{
                        fontSize: "var(--text-xs)",
                        color: "var(--color-text-muted)",
                        fontFamily: "var(--font-body)",
                        letterSpacing: "0.1em",
                    }}
                >
                    SCROLL
                </span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                    <ArrowDown size={16} style={{ color: "var(--color-text-muted)" }} />
                </motion.div>
            </motion.div>

        </section>
    );
}
