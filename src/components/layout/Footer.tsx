"use client";

import { Github, Linkedin, Twitter, Mail, Heart } from "lucide-react";

const SOCIAL_LINKS = [
    { icon: Github, label: "GitHub", href: "https://github.com/kolaw12" },
    { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/jesutofunmi-kolawole-321696229 " },
    { icon: Twitter, label: "Twitter", href: "https://x.com/Boanerges50" },
    { icon: Mail, label: "Email", href: "mailto:kolawolemoses50@gmail.com" },
];

const MARQUEE_TEXT =
    "AI Engineer • Machine Learning • LLMs • Full-Stack • Prompt Engineering • Deep Learning • NLP • Computer Vision • ";

export function Footer() {
    return (
        <footer
            style={{
                borderTop: "1px solid var(--color-border)",
                background: "var(--color-bg-elevated)",
                paddingBottom: 80, // space for mini player
            }}
        >
            {/* Marquee */}
            <div className="marquee-container" style={{ padding: "24px 0", borderBottom: "1px solid var(--color-border)" }}>
                <div className="marquee-content">
                    {[...Array(4)].map((_, i) => (
                        <span
                            key={i}
                            style={{
                                fontFamily: "var(--font-display)",
                                fontSize: "var(--text-base)",
                                fontWeight: 700,
                                color: "var(--color-text-muted)",
                                letterSpacing: "-0.02em",
                                paddingRight: 48,
                            }}
                        >
                            {MARQUEE_TEXT}
                        </span>
                    ))}
                </div>
            </div>

            {/* Footer content */}
            <div
                style={{
                    maxWidth: 1200,
                    margin: "0 auto",
                    padding: "48px 24px 24px",
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 24,
                }}
            >
                {/* Brand */}
                <div>
                    <div
                        style={{
                            fontFamily: "var(--font-display)",
                            fontSize: "1.5rem",
                            fontWeight: 700,
                            color: "var(--color-accent-primary)",
                            marginBottom: 8,
                        }}
                    >
                        MK.
                    </div>
                    <p
                        style={{
                            fontSize: "var(--text-sm)",
                            color: "var(--color-text-secondary)",
                            maxWidth: 300,
                            lineHeight: 1.6,
                        }}
                    >
                        Building intelligent systems that ship, scale, and survive.
                    </p>
                </div>

                {/* Social links */}
                <div style={{ display: "flex", gap: 12 }}>
                    {SOCIAL_LINKS.map((social) => {
                        const Icon = social.icon;
                        return (
                            <a
                                key={social.label}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={social.label}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    width: 44,
                                    height: 44,
                                    borderRadius: "var(--radius-full)",
                                    border: "1px solid var(--color-border)",
                                    color: "var(--color-text-secondary)",
                                    textDecoration: "none",
                                    transition:
                                        "border-color var(--transition-base), color var(--transition-base), transform var(--transition-spring)",
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.borderColor = "var(--color-accent-primary)";
                                    e.currentTarget.style.color = "var(--color-accent-primary)";
                                    e.currentTarget.style.transform = "scale(1.1)";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor = "var(--color-border)";
                                    e.currentTarget.style.color = "var(--color-text-secondary)";
                                    e.currentTarget.style.transform = "scale(1)";
                                }}
                            >
                                <Icon size={20} />
                            </a>
                        );
                    })}
                </div>
            </div>

            {/* Copyright */}
            <div
                style={{
                    maxWidth: 1200,
                    margin: "0 auto",
                    padding: "16px 24px 0",
                    borderTop: "1px solid var(--color-border)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 4,
                }}
            >
                <p
                    suppressHydrationWarning
                    style={{
                        fontSize: "var(--text-xs)",
                        color: "var(--color-text-muted)",
                        display: "flex",
                        alignItems: "center",
                        gap: 4,
                        fontFamily: "var(--font-mono)",
                    }}
                >
                    © {new Date().getFullYear()} Moses Kolawole — Boanerges codes
                </p>
            </div>
        </footer>
    );
}
