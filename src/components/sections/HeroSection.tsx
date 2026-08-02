"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, Sparkles, Download, Mail } from "lucide-react";
import { AnimatedText } from "@/components/motion/AnimatedText";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Typewriter } from "@/components/motion/Typewriter";

// Dynamic import for 3D scene — no SSR, keeps first load JS small
const HeroScene = dynamic(
    () => import("@/components/three/HeroScene").then((mod) => mod.HeroScene),
    { ssr: false }
);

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
            {/* 3D Neural Network Scene (dynamically loaded, no SSR) */}
            <HeroScene />

            {/* Gradient orbs (CSS fallback while 3D loads) */}
            <div
                aria-hidden="true"
                style={{
                    position: "absolute",
                    top: "10%",
                    left: "10%",
                    width: "clamp(300px, 40vw, 600px)",
                    height: "clamp(300px, 40vw, 600px)",
                    borderRadius: "50%",
                    background:
                        "radial-gradient(circle, rgba(var(--accent-rgb), 0.06) 0%, transparent 70%)",
                    filter: "blur(60px)",
                    animation: "float 8s ease-in-out infinite",
                }}
            />
            <div
                aria-hidden="true"
                style={{
                    position: "absolute",
                    bottom: "15%",
                    right: "5%",
                    width: "clamp(200px, 30vw, 500px)",
                    height: "clamp(200px, 30vw, 500px)",
                    borderRadius: "50%",
                    background:
                        "radial-gradient(circle, rgba(var(--accent2-rgb), 0.05) 0%, transparent 70%)",
                    filter: "blur(60px)",
                    animation: "float 10s ease-in-out infinite reverse",
                }}
            />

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
                            background: "var(--color-glass)",
                            backdropFilter: "blur(10px)",
                            WebkitBackdropFilter: "blur(10px)",
                            marginBottom: 24,
                            fontSize: "var(--text-sm)",
                            color: "var(--color-text-secondary)",
                        }}
                    >
                        <div className="glow-dot" />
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
                            fontWeight: 700,
                            lineHeight: 1.05,
                            letterSpacing: "-0.04em",
                            marginBottom: 24,
                            justifyContent: "flex-start",
                        }}
                    />

                    {/* Subtitle */}
                    <Typewriter
                        text="AI Engineer crafting production-grade LLM applications, machine learning pipelines, and intelligent automation that ships, scales, and survives."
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

                    {/* CTA buttons with magnetic hover */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.4, duration: 0.6 }}
                        className="flex flex-col sm:flex-row items-center justify-start gap-4"
                    >
                        <motion.div
                            animate={{ 
                                y: [0, -5, 0],
                            }}
                            transition={{ 
                                duration: 4, 
                                repeat: Infinity, 
                                ease: "easeInOut" 
                            }}
                        >
                            <MagneticButton
                                as="a"
                                href="#projects"
                                className="btn-primary"
                                strength={0.25}
                                style={{ alignItems: "center", gap: 8 }}
                            >
                                <Sparkles size={16} />
                                View Projects
                            </MagneticButton>
                        </motion.div>

                        <motion.div
                            animate={{ 
                                y: [0, 5, 0],
                            }}
                            transition={{ 
                                duration: 4.5, 
                                repeat: Infinity, 
                                ease: "easeInOut" 
                            }}
                        >
                            <MagneticButton
                                as="a"
                                href="/resume.pdf"
                                target="_blank"
                                className="btn-secondary"
                                strength={0.25}
                                style={{ alignItems: "center", gap: 8 }}
                            >
                                <Download size={16} />
                                Download CV
                            </MagneticButton>
                        </motion.div>

                        <motion.div
                            animate={{ 
                                y: [0, -4, 0],
                            }}
                            transition={{ 
                                duration: 3.5, 
                                repeat: Infinity, 
                                ease: "easeInOut" 
                            }}
                        >
                            <MagneticButton
                                as="a"
                                href="#contact"
                                className="btn-secondary"
                                strength={0.25}
                                style={{ alignItems: "center", gap: 8 }}
                            >
                                <Mail size={16} />
                                Get In Touch
                            </MagneticButton>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Right Column: Large Cinematic Profile Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, rotateY: 10 }}
                    animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                    transition={{ delay: 0.5, duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                    style={{
                        position: "relative",
                        width: "100%",
                        aspectRatio: "3/4",
                        maxWidth: 460,
                        margin: "0 auto",
                        borderRadius: "24px",
                        overflow: "hidden",
                        border: "1px solid var(--color-border)",
                        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4)",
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

                    {/* Dark gradient overlay for text legibility at bottom */}
                    <div
                        style={{
                            position: "absolute",
                            inset: 0,
                            background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 35%)",
                            pointerEvents: "none",
                        }}
                    />

                    {/* Neon AI ENGINEER Badge matching the reference frame */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1.2, duration: 0.5 }}
                        style={{
                            position: "absolute",
                            bottom: 24,
                            left: 0,
                            background: "#00FF88",
                            color: "#000",
                            padding: "8px 20px",
                            fontFamily: "var(--font-mono)",
                            fontWeight: 700,
                            fontSize: "14px",
                            letterSpacing: "1px",
                            boxShadow: "0 0 30px rgba(0, 255, 136, 0.4)",
                            display: "flex",
                            alignItems: "center",
                            borderTopRightRadius: "4px",
                            borderBottomRightRadius: "4px",
                        }}
                    >
                        {"// AI ENGINEER"}
                    </motion.div>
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
                        fontFamily: "var(--font-mono)",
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
