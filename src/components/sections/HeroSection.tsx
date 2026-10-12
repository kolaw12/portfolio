"use client";

import { motion } from "framer-motion";
import { Download, Instagram, Linkedin, Github, Globe } from "lucide-react";
import { PORTFOLIO_DATA, SocialLink } from "@/data/portfolioData";
import { PortraitPlaceholder } from "@/components/ui/PortraitPlaceholder";

function getSocialIcon(platform: SocialLink["platform"]) {
    switch (platform) {
        case "instagram":
            return <Instagram size={18} />;
        case "linkedin":
            return <Linkedin size={18} />;
        case "github":
            return <Github size={18} />;
        default:
            return <Globe size={18} />;
    }
}

export function HeroSection() {
    const { hero, hireMeCta } = PORTFOLIO_DATA;

    return (
        <section
            id="hero"
            style={{
                position: "relative",
                minHeight: "calc(100vh - var(--nav-height))",
                display: "flex",
                alignItems: "center",
                paddingTop: "calc(var(--nav-height) + 24px)",
                paddingBottom: "56px",
                overflow: "hidden",
            }}
        >
            <div className="section-container">
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 450px), 1fr))",
                        alignItems: "center",
                        gap: 36,
                    }}
                >
                    {/* Left Column: Introductions, Roles, CTAs & Stats */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "flex-start",
                        }}
                    >
                        {/* Intro line: "Hi I am" in muted grey */}
                        <span
                            style={{
                                fontSize: "1.15rem",
                                fontWeight: 500,
                                color: "var(--color-text-secondary)",
                                marginBottom: 8,
                                letterSpacing: "-0.01em",
                            }}
                        >
                            {hero.greeting}
                        </span>

                        {/* Name in large bold white text */}
                        <h1
                            style={{
                                fontFamily: "var(--font-display)",
                                fontSize: "clamp(2.4rem, 5vw, 3.8rem)",
                                fontWeight: 800,
                                lineHeight: 1.15,
                                color: "#FFFFFF",
                                letterSpacing: "-0.02em",
                                marginBottom: 8,
                            }}
                        >
                            {hero.name}
                        </h1>

                        {/* Role / Title beneath in large orange bold text */}
                        <h2
                            style={{
                                fontFamily: "var(--font-display)",
                                fontSize: "clamp(1.8rem, 4.5vw, 3.4rem)",
                                fontWeight: 800,
                                lineHeight: 1.18,
                                color: "var(--accent-orange)",
                                letterSpacing: "-0.02em",
                                marginBottom: 20,
                            }}
                        >
                            {hero.role}
                        </h2>

                        {/* Mobile Portrait: Placed directly under the role on mobile for immediate visual impact */}
                        <div className="hero-portrait-mobile">
                            <PortraitPlaceholder
                                imageSrc={hero.portrait.imagePath}
                                alt={hero.portrait.altText}
                                variant="circular"
                                size={280}
                                usePlaceholderOverride={hero.portrait.usePlaceholder}
                            />
                        </div>

                        {/* Row of social icons: outlined circular buttons */}
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 14,
                                marginBottom: 24,
                            }}
                        >
                            {hero.socials.map((social) => (
                                <a
                                    key={social.platform}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    className="social-icon-btn"
                                >
                                    {getSocialIcon(social.platform)}
                                </a>
                            ))}
                        </div>

                        {/* Two buttons: "Hire Me" (solid orange) and "Download CV" (outlined) */}
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                flexWrap: "wrap",
                                gap: 14,
                                marginBottom: 32,
                            }}
                        >
                            <a href={hireMeCta.href} className="btn-primary">
                                {hireMeCta.label}
                            </a>
                            <a
                                href={hero.resumeUrl}
                                download="KOLAWOLE JESUTOFUNMI CV.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-outline"
                            >
                                <Download size={16} />
                                Download CV
                            </a>
                        </div>

                        {/* Three stat counters in a row matching reference card */}
                        <div
                            style={{
                                width: "100%",
                                maxWidth: 520,
                                background: "var(--color-bg-card)",
                                border: "1px solid var(--color-border-card)",
                                borderRadius: "var(--radius-lg)",
                                padding: "clamp(14px, 3.5vw, 20px) clamp(10px, 3vw, 24px)",
                                display: "grid",
                                gridTemplateColumns: "repeat(3, 1fr)",
                                gap: "clamp(8px, 2vw, 16px)",
                                boxShadow: "0 10px 30px rgba(0, 0, 0, 0.4)",
                            }}
                        >
                            {hero.stats.map((stat, idx) => (
                                <div
                                    key={stat.label}
                                    style={{
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "center",
                                        textAlign: "center",
                                        borderRight:
                                            idx < hero.stats.length - 1
                                                ? "1px solid rgba(255, 255, 255, 0.08)"
                                                : "none",
                                        paddingRight: idx < hero.stats.length - 1 ? "clamp(6px, 1.5vw, 12px)" : 0,
                                    }}
                                >
                                    <span
                                        style={{
                                            fontFamily: "var(--font-display)",
                                            fontSize: "clamp(1.25rem, 4.5vw, 1.85rem)",
                                            fontWeight: 800,
                                            color: "var(--accent-orange)",
                                            lineHeight: 1.2,
                                            marginBottom: 4,
                                        }}
                                    >
                                        {stat.value}
                                    </span>
                                    <span
                                        style={{
                                            fontSize: "clamp(0.72rem, 2.3vw, 0.85rem)",
                                            fontWeight: 500,
                                            color: "var(--color-text-secondary)",
                                            lineHeight: 1.3,
                                            whiteSpace: "nowrap",
                                        }}
                                    >
                                        {stat.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Column: Circular-backdrop portrait photo placeholder (Desktop only) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                        className="hero-portrait-desktop"
                        style={{
                            justifyContent: "center",
                            alignItems: "center",
                            position: "relative",
                        }}
                    >
                        <PortraitPlaceholder
                            imageSrc={hero.portrait.imagePath}
                            alt={hero.portrait.altText}
                            variant="circular"
                            size={430}
                            usePlaceholderOverride={hero.portrait.usePlaceholder}
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
