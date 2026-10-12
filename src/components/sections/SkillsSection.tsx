"use client";

import { motion } from "framer-motion";
import { Code2, Cpu, Scan, Zap, Layers, Terminal } from "lucide-react";
import { PORTFOLIO_DATA, SkillItem } from "@/data/portfolioData";

function SkillIconRenderer({ iconKey }: { iconKey: SkillItem["iconKey"] | string }) {
    switch (iconKey) {
        case "python":
            return (
                <span style={{ fontSize: "1.25rem", fontWeight: 800, color: "var(--accent-orange)", letterSpacing: "-0.03em" }}>
                    Py
                </span>
            );
        case "cv":
            return <Scan size={30} style={{ color: "var(--accent-orange)" }} strokeWidth={2} />;
        case "fastapi":
            return <Zap size={30} style={{ color: "var(--accent-orange)" }} strokeWidth={2} />;
        case "react":
            return (
                <svg width="32" height="32" viewBox="-11.5 -10.23174 23 20.46348" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="0" cy="0" r="2.05" fill="#FD6F00"/>
                    <g stroke="#FD6F00" strokeWidth="1">
                        <ellipse rx="11" ry="4.2"/>
                        <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
                        <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
                    </g>
                </svg>
            );
        case "docker":
            return <Terminal size={28} style={{ color: "var(--accent-orange)" }} strokeWidth={2} />;
        case "figma":
            return (
                <svg width="30" height="30" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#FD6F00"/>
                    <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#FD6F00"/>
                    <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FD6F00"/>
                    <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#FD6F00"/>
                    <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#FD6F00"/>
                </svg>
            );
        case "xd":
            return (
                <span style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--accent-orange)", letterSpacing: "-0.05em" }}>
                    Xd
                </span>
            );
        case "photoshop":
            return (
                <span style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--accent-orange)", letterSpacing: "-0.05em" }}>
                    Ps
                </span>
            );
        default:
            return <Code2 size={28} style={{ color: "var(--accent-orange)" }} strokeWidth={2} />;
    }
}

export function SkillsSection() {
    const { skills } = PORTFOLIO_DATA;
    const radius = 54;
    const strokeWidth = 7;
    const circumference = 2 * Math.PI * radius;

    return (
        <section id="skills" className="section" style={{ paddingTop: "40px", paddingBottom: "70px" }}>
            <div className="section-container">
                {/* 5 Circular Progress Rings in a row */}
                <div className="skills-container">
                    {skills.items.map((skill, index) => {
                        const strokeDashoffset = circumference - (skill.percentage / 100) * circumference;

                        return (
                            <motion.div
                                key={skill.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                style={{
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    minWidth: 120,
                                }}
                            >
                                {/* Circular Ring with centered icon */}
                                <div
                                    style={{
                                        position: "relative",
                                        width: 136,
                                        height: 136,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        marginBottom: 16,
                                    }}
                                >
                                    <svg
                                        width="136"
                                        height="136"
                                        viewBox="0 0 136 136"
                                        style={{
                                            transform: "rotate(-90deg)",
                                            overflow: "visible",
                                        }}
                                    >
                                        {/* Background Track */}
                                        <circle
                                            cx="68"
                                            cy="68"
                                            r={radius}
                                            fill="transparent"
                                            stroke="#222222"
                                            strokeWidth={strokeWidth}
                                        />

                                        {/* Orange Progress Arc */}
                                        <motion.circle
                                            cx="68"
                                            cy="68"
                                            r={radius}
                                            fill="transparent"
                                            stroke="var(--accent-orange)"
                                            strokeWidth={strokeWidth}
                                            strokeDasharray={circumference}
                                            initial={{ strokeDashoffset: circumference }}
                                            whileInView={{ strokeDashoffset }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 1.2, delay: 0.2 + index * 0.1, ease: "easeOut" }}
                                            strokeLinecap="round"
                                        />
                                    </svg>

                                    {/* Centered Dark Inner Circle with Tool Icon */}
                                    <div
                                        style={{
                                            position: "absolute",
                                            width: 88,
                                            height: 88,
                                            borderRadius: "50%",
                                            background: "radial-gradient(circle, #202020 0%, #151515 100%)",
                                            border: "1px solid rgba(255, 255, 255, 0.06)",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            boxShadow: "inset 0 2px 4px rgba(0,0,0,0.5)",
                                        }}
                                    >
                                        <SkillIconRenderer iconKey={skill.iconKey} />
                                    </div>
                                </div>

                                {/* Percentage & Tool Name beneath */}
                                <span
                                    style={{
                                        fontFamily: "var(--font-display)",
                                        fontSize: "1.25rem",
                                        fontWeight: 700,
                                        color: "#FFFFFF",
                                        marginBottom: 4,
                                    }}
                                >
                                    {skill.percentage}%
                                </span>
                                <span
                                    style={{
                                        fontSize: "0.95rem",
                                        fontWeight: 500,
                                        color: "var(--color-text-secondary)",
                                        textAlign: "center",
                                    }}
                                >
                                    {skill.name}
                                </span>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
