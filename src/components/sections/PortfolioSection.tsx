"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export function PortfolioSection() {
    const { portfolio } = PORTFOLIO_DATA;
    const [activeTab, setActiveTab] = useState("All");

    const filteredProjects =
        activeTab === "All"
            ? portfolio.projects
            : portfolio.projects.filter(
                  (project) => project.category.toLowerCase() === activeTab.toLowerCase()
              );

    return (
        <section id="portfolio" className="section">
            <div className="section-container">
                {/* Centered Heading */}
                <div className="section-header" style={{ marginBottom: 40 }}>
                    <h2 className="section-title">{portfolio.title}</h2>
                </div>

                {/* Filter Tab Bar */}
                <div
                    style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: "clamp(8px, 2vw, 12px)",
                        marginBottom: 44,
                    }}
                >
                    {portfolio.categories.map((cat) => {
                        const isActive = activeTab === cat;
                        return (
                            <button
                                key={cat}
                                onClick={() => setActiveTab(cat)}
                                style={{
                                    padding: "clamp(8px, 2vw, 10px) clamp(16px, 3.5vw, 24px)",
                                    borderRadius: "var(--radius-md)",
                                    fontSize: "clamp(0.82rem, 2vw, 0.92rem)",
                                    fontFamily: "var(--font-display)",
                                    fontWeight: 600,
                                    cursor: "pointer",
                                    border: isActive
                                        ? "1px solid var(--accent-orange)"
                                        : "1px solid var(--color-border-card)",
                                    background: isActive
                                        ? "var(--accent-orange)"
                                        : "var(--color-bg-card)",
                                    color: isActive
                                        ? "#FFFFFF"
                                        : "var(--color-text-secondary)",
                                    transition: "all var(--transition-fast)",
                                    boxShadow: isActive
                                        ? "0 4px 14px rgba(253, 111, 0, 0.25)"
                                        : "none",
                                }}
                            >
                                {cat}
                            </button>
                        );
                    })}
                </div>

                {/* 3-Column Grid (1 column on mobile) of Project Cards */}
                <motion.div
                    layout
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))",
                        gap: "clamp(24px, 4vw, 32px)",
                    }}
                >
                    <AnimatePresence>
                        {filteredProjects.map((project, index) => (
                            <motion.div
                                key={`${project.id}-${index}`}
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.35, delay: index * 0.05 }}
                                style={{
                                    display: "flex",
                                    flexDirection: "column",
                                }}
                            >
                                {/* Screenshot / Mockup Preview Container */}
                                <div
                                    style={{
                                        position: "relative",
                                        width: "100%",
                                        height: 240,
                                        borderRadius: "var(--radius-lg)",
                                        overflow: "hidden",
                                        background: "radial-gradient(circle at 50% 50%, #252525 0%, #151515 100%)",
                                        border: "1px solid var(--color-border-card)",
                                        boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
                                        marginBottom: 16,
                                    }}
                                    className="group"
                                >
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 360px"
                                        style={{
                                            objectFit: "cover",
                                            transition: "transform 0.4s ease",
                                        }}
                                        className="group-hover:scale-105"
                                    />

                                    {/* Desktop Hover Overlay with Link */}
                                    <div
                                        style={{
                                            position: "absolute",
                                            inset: 0,
                                            background: "rgba(0, 0, 0, 0.55)",
                                            opacity: 0,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            transition: "opacity var(--transition-base)",
                                        }}
                                        className="hover:!opacity-100"
                                    >
                                        <a
                                            href={project.demoUrl || "#"}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="btn-primary"
                                            style={{
                                                padding: "10px 20px",
                                                fontSize: "0.85rem",
                                            }}
                                        >
                                            View Project <ExternalLink size={15} />
                                        </a>
                                    </div>
                                </div>

                                {/* Labels beneath mockup matching reference */}
                                <div
                                    style={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                        padding: "0 4px",
                                    }}
                                >
                                    {/* Project Name (bold link with indicator) */}
                                    <a
                                        href={project.demoUrl || "#"}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                            display: "inline-flex",
                                            alignItems: "center",
                                            gap: 6,
                                            fontFamily: "var(--font-display)",
                                            fontSize: "1.05rem",
                                            fontWeight: 700,
                                            color: "#FFFFFF",
                                            letterSpacing: "-0.01em",
                                            textDecoration: "none",
                                            transition: "color var(--transition-fast)",
                                        }}
                                    >
                                        {project.title}
                                        <ExternalLink size={14} style={{ color: "var(--accent-orange)" }} />
                                    </a>

                                    {/* Category Label beneath */}
                                    <span
                                        style={{
                                            fontSize: "0.88rem",
                                            color: "var(--color-text-secondary)",
                                            fontWeight: 500,
                                        }}
                                    >
                                        {project.category}
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}
