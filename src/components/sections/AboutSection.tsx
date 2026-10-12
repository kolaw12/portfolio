"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { PortraitPlaceholder } from "@/components/ui/PortraitPlaceholder";

export function AboutSection() {
    const { about } = PORTFOLIO_DATA;

    return (
        <section id="about" className="section">
            <div className="section-container">
                {/* Centered Heading with Subtext */}
                <div className="section-header">
                    <h2 className="section-title">{about.title}</h2>
                    <p className="section-subtitle">{about.subtitle}</p>
                </div>

                {/* 2-Column Layout: Left Photo Frame, Right Bio Paragraph & CTA */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))",
                        alignItems: "center",
                        gap: "clamp(32px, 5vw, 56px)",
                    }}
                >
                    {/* Left: Arch backdrop photo placeholder */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        style={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            width: "100%",
                        }}
                    >
                        <PortraitPlaceholder
                            imageSrc={about.portrait.imagePath}
                            alt={about.portrait.altText}
                            variant="arch"
                            size={440}
                            className="about-portrait-frame"
                            usePlaceholderOverride={about.portrait.usePlaceholder}
                        />
                    </motion.div>

                    {/* Right: Bio Paragraph and Download CV button */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "flex-start",
                        }}
                    >
                        <p
                            style={{
                                fontSize: "1.05rem",
                                color: "var(--color-text-primary)",
                                lineHeight: 1.85,
                                marginBottom: 36,
                                maxWidth: 580,
                                opacity: 0.9,
                            }}
                        >
                            {about.bio}
                        </p>

                        <a
                            href={about.resumeUrl}
                            download="KOLAWOLE JESUTOFUNMI CV.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary"
                            style={{
                                padding: "14px 32px",
                                fontSize: "0.95rem",
                            }}
                        >
                            <Download size={18} />
                            Download CV
                        </a>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
