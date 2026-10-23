"use client";

import { Mail, Phone, Instagram, Linkedin, Github, Globe } from "lucide-react";
import Image from "next/image";
import { PORTFOLIO_DATA, SocialLink } from "@/data/portfolioData";

function getSocialIcon(platform: SocialLink["platform"]) {
    switch (platform) {
        case "instagram":
            return <Instagram size={17} />;
        case "linkedin":
            return <Linkedin size={17} />;
        case "github":
            return <Github size={17} />;
        default:
            return <Globe size={17} />;
    }
}

export function Footer() {
    const { logo, navLinks, hero, footer } = PORTFOLIO_DATA;

    return (
        <footer
            style={{
                background: "var(--color-bg-base)",
                borderTop: "1px solid rgba(255, 255, 255, 0.06)",
                padding: "64px 24px 36px",
            }}
        >
            <div
                style={{
                    maxWidth: 1200,
                    margin: "0 auto",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                }}
            >
                {/* 1. Centered brand logo */}
                <a
                    href="#hero"
                    aria-label="Go to homepage"
                    style={{
                        textDecoration: "none",
                        marginBottom: 28,
                        display: "inline-flex",
                    }}
                >
                    <Image
                        src={logo.imagePath}
                        alt={logo.altText}
                        width={72}
                        height={72}
                        style={{ width: 72, height: 72, objectFit: "contain" }}
                    />
                </a>

                {/* 2. Repeated Nav Links */}
                <nav
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexWrap: "wrap",
                        gap: 28,
                        marginBottom: 32,
                    }}
                    aria-label="Footer Navigation"
                >
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            style={{
                                fontFamily: "var(--font-display)",
                                fontSize: "0.95rem",
                                fontWeight: 500,
                                color: "var(--color-text-secondary)",
                                textDecoration: "none",
                                transition: "color var(--transition-fast)",
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.color = "var(--accent-orange)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.color = "var(--color-text-secondary)";
                            }}
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                {/* 3. Social Icons Row */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 16,
                        marginBottom: 36,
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

                {/* 4. Contact Info: Email & Phone Placeholders */}
                <div className="footer-contacts">
                    <a
                        href={`mailto:${footer.email}`}
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 10,
                            color: "var(--color-text-primary)",
                            fontSize: "0.95rem",
                            textDecoration: "none",
                            fontWeight: 500,
                            transition: "color var(--transition-fast)",
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.color = "var(--accent-orange)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.color = "var(--color-text-primary)";
                        }}
                    >
                        <Mail size={18} style={{ color: "var(--accent-orange)" }} />
                        {footer.email}
                    </a>

                    <a
                        href={`tel:${footer.phone.replace(/[^0-9+]/g, "")}`}
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 10,
                            color: "var(--color-text-primary)",
                            fontSize: "0.95rem",
                            textDecoration: "none",
                            fontWeight: 500,
                            transition: "color var(--transition-fast)",
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.color = "var(--accent-orange)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.color = "var(--color-text-primary)";
                        }}
                    >
                        <Phone size={18} style={{ color: "var(--accent-orange)" }} />
                        {footer.phone}
                    </a>
                </div>

                {/* 5. Horizontal Divider Line */}
                <div
                    style={{
                        width: "100%",
                        height: 1,
                        background: "rgba(255, 255, 255, 0.08)",
                        marginBottom: 24,
                    }}
                />

                {/* 6. Bottom Credit Line */}
                <p
                    style={{
                        fontSize: "0.85rem",
                        color: "var(--color-text-muted)",
                        fontWeight: 400,
                    }}
                >
                    {footer.credit}
                </p>
            </div>
        </footer>
    );
}
