"use client";

import { motion } from "framer-motion";
import {
    Layers,
    Sparkles,
    Smartphone,
    Cpu,
    Terminal,
    Code,
    Layout,
    Palette,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

function getServiceIcon(iconName: string) {
    const props = { size: 36, color: "var(--accent-orange)", strokeWidth: 1.8 };
    switch (iconName) {
        case "Sparkles":
            return <Sparkles {...props} />;
        case "Smartphone":
            return <Smartphone {...props} />;
        case "Cpu":
            return <Cpu {...props} />;
        case "Terminal":
            return <Terminal {...props} />;
        case "Code":
            return <Code {...props} />;
        case "Palette":
            return <Palette {...props} />;
        case "Layout":
            return <Layout {...props} />;
        default:
            return <Layers {...props} />;
    }
}

export function ServicesSection() {
    const { services } = PORTFOLIO_DATA;

    return (
        <section id="services" className="section">
            <div className="section-container">
                {/* Centered Heading with Subtext */}
                <div className="section-header">
                    <h2 className="section-title">{services.title}</h2>
                    <p className="section-subtitle">{services.subtitle}</p>
                </div>

                {/* 6-card grid (3 columns desktop, 1 column mobile) */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
                        gap: "clamp(20px, 3.5vw, 28px)",
                    }}
                >
                    {services.items.map((service, index) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.08 }}
                            className="portfolio-card"
                            style={{
                                padding: "clamp(28px, 6vw, 40px) clamp(18px, 5vw, 28px)",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                textAlign: "center",
                            }}
                        >
                            {/* Orange circular / duotone icon container */}
                            <div
                                style={{
                                    width: 72,
                                    height: 72,
                                    borderRadius: "50%",
                                    background: "rgba(253, 111, 0, 0.08)",
                                    border: "1px solid rgba(253, 111, 0, 0.25)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    marginBottom: 24,
                                    transition: "transform var(--transition-base)",
                                }}
                            >
                                {getServiceIcon(service.icon)}
                            </div>

                            {/* Bold Title in Vibrant Orange (matching reference) */}
                            <h3
                                style={{
                                    fontFamily: "var(--font-display)",
                                    fontSize: "1.35rem",
                                    fontWeight: 700,
                                    color: "var(--accent-orange)",
                                    marginBottom: 14,
                                    letterSpacing: "-0.01em",
                                }}
                            >
                                {service.title}
                            </h3>

                            {/* Short Description */}
                            <p
                                style={{
                                    fontSize: "0.92rem",
                                    color: "var(--color-text-secondary)",
                                    lineHeight: 1.65,
                                    maxWidth: 300,
                                }}
                            >
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
