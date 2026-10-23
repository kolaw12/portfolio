"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export function Navigation() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Prevent body scrolling when mobile navigation drawer is active
    useEffect(() => {
        if (mobileOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [mobileOpen]);

    const { logo, navLinks, hireMeCta } = PORTFOLIO_DATA;

    return (
        <>
            <motion.header
                initial={{ y: -60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 100,
                    height: "var(--nav-height)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: scrolled
                        ? "rgba(18, 18, 18, 0.95)"
                        : "rgba(18, 18, 18, 0.75)",
                    backdropFilter: "blur(14px)",
                    WebkitBackdropFilter: "blur(14px)",
                    borderBottom: scrolled
                        ? "1px solid rgba(255, 255, 255, 0.08)"
                        : "1px solid transparent",
                    transition: "all var(--transition-base)",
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
                    {/* Left: brand logo */}
                    <a
                        href="#hero"
                        aria-label="Go to homepage"
                        style={{
                            textDecoration: "none",
                            display: "inline-flex",
                            alignItems: "center",
                        }}
                    >
                        <Image
                            src={logo.imagePath}
                            alt={logo.altText}
                            width={48}
                            height={48}
                            priority
                            style={{ width: 48, height: 48, objectFit: "contain" }}
                        />
                    </a>

                    {/* Center / Right: Desktop Navigation Links */}
                    <nav
                        className="hidden md:flex items-center gap-8"
                        aria-label="Main Navigation"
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

                    {/* Right: Hire Me solid orange button */}
                    <div className="hidden md:flex items-center">
                        <a
                            href={hireMeCta.href}
                            className="btn-primary"
                            style={{
                                padding: "10px 24px",
                                fontSize: "0.9rem",
                            }}
                        >
                            {hireMeCta.label}
                        </a>
                    </div>

                    {/* Mobile Hamburger Button */}
                    <div className="flex md:hidden items-center gap-3">
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            aria-label={mobileOpen ? "Close menu" : "Open menu"}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                width: 42,
                                height: 42,
                                border: "1px solid var(--color-border-card)",
                                borderRadius: "var(--radius-md)",
                                background: "var(--color-bg-card)",
                                color: "#FFFFFF",
                                cursor: "pointer",
                            }}
                        >
                            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </div>
            </motion.header>

            {/* Mobile Navigation Drawer Overlay */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.25 }}
                        style={{
                            position: "fixed",
                            top: "var(--nav-height)",
                            left: 0,
                            right: 0,
                            bottom: 0,
                            maxHeight: "calc(100dvh - var(--nav-height))",
                            overflowY: "auto",
                            zIndex: 99,
                            background: "rgba(18, 18, 18, 0.98)",
                            backdropFilter: "blur(20px)",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 24,
                            padding: "32px 24px",
                        }}
                    >
                        {navLinks.map((link, idx) => (
                            <motion.a
                                key={link.href}
                                href={link.href}
                                onClick={() => setMobileOpen(false)}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.06 }}
                                style={{
                                    fontFamily: "var(--font-display)",
                                    fontSize: "1.4rem",
                                    fontWeight: 600,
                                    color: "#FFFFFF",
                                    textDecoration: "none",
                                    transition: "color var(--transition-fast)",
                                }}
                            >
                                {link.label}
                            </motion.a>
                        ))}

                        <motion.a
                            href={hireMeCta.href}
                            onClick={() => setMobileOpen(false)}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: navLinks.length * 0.06 }}
                            className="btn-primary"
                            style={{
                                width: "200px",
                                marginTop: 12,
                            }}
                        >
                            {hireMeCta.label}
                        </motion.a>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
