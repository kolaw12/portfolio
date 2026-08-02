"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

const NAV_LINKS = [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
];

export function Navigation() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        document.body.style.overflow = mobileOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [mobileOpen]);

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 1000,
                    height: "var(--nav-height)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backdropFilter: scrolled ? "blur(20px)" : "none",
                    WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
                    background: scrolled
                        ? "var(--color-glass-strong)"
                        : "transparent",
                    borderBottom: scrolled
                        ? "1px solid var(--color-border)"
                        : "1px solid transparent",
                    transition:
                        "background 300ms, border-color 300ms, backdrop-filter 300ms",
                }}
            >
                <div
                    style={{
                        maxWidth: 1200,
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "0 24px",
                    }}
                >
                    {/* Logo */}
                    <a
                        href="#"
                        style={{
                            fontFamily: "var(--font-display)",
                            fontSize: "1.5rem",
                            fontWeight: 700,
                            color: "var(--color-text-primary)",
                            textDecoration: "none",
                            letterSpacing: "-0.03em",
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                        }}
                    >
                        <span
                            style={{
                                color: "var(--color-accent-primary)",
                                fontSize: "1.6rem",
                            }}
                        >
                            MK.
                        </span>
                    </a>

                    {/* Desktop Nav Links */}
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 32,
                        }}
                        className="desktop-nav"
                    >
                        {NAV_LINKS.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                style={{
                                    fontFamily: "var(--font-body)",
                                    fontSize: "var(--text-sm)",
                                    color: "var(--color-text-secondary)",
                                    textDecoration: "none",
                                    transition: "color var(--transition-fast)",
                                    fontWeight: 500,
                                }}
                                onMouseEnter={(e) =>
                                    (e.currentTarget.style.color = "var(--color-accent-primary)")
                                }
                                onMouseLeave={(e) =>
                                (e.currentTarget.style.color =
                                    "var(--color-text-secondary)")
                                }
                            >
                                {link.label}
                            </a>
                        ))}
                        <ThemeToggle />
                    </div>

                    {/* Mobile menu button */}
                    <div className="mobile-nav" style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <ThemeToggle />
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            aria-label={mobileOpen ? "Close menu" : "Open menu"}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                width: 40,
                                height: 40,
                                border: "1px solid var(--color-border)",
                                borderRadius: "var(--radius-md)",
                                background: "var(--color-glass)",
                                cursor: "pointer",
                                color: "var(--color-text-primary)",
                                backdropFilter: "blur(10px)",
                            }}
                        >
                            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile menu overlay */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        style={{
                            position: "fixed",
                            inset: 0,
                            zIndex: 999,
                            background: "var(--color-bg-base)",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 32,
                            paddingTop: "var(--nav-height)",
                        }}
                    >
                        {NAV_LINKS.map((link, i) => (
                            <motion.a
                                key={link.href}
                                href={link.href}
                                onClick={() => setMobileOpen(false)}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.08, duration: 0.4 }}
                                style={{
                                    fontFamily: "var(--font-display)",
                                    fontSize: "2rem",
                                    color: "var(--color-text-primary)",
                                    textDecoration: "none",
                                    fontWeight: 600,
                                    letterSpacing: "-0.02em",
                                }}
                            >
                                {link.label}
                            </motion.a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
