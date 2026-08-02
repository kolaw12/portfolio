"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { AnimatedText } from "@/components/motion/AnimatedText";
import { motion } from "framer-motion";
import { Send, Mail, Phone, MapPin, CheckCircle } from "lucide-react";
import { toast } from "sonner";

export function ContactSection() {
    const [formState, setFormState] = useState({
        name: "",
        email: "",
        message: "",
    });
    const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formState.name || !formState.email || !formState.message) {
            toast.error("Please fill in all fields");
            return;
        }

        setStatus("sending");

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formState),
            });

            if (!response.ok) {
                throw new Error("Failed to send message");
            }

            setStatus("sent");
            toast.success("Message sent! I'll get back to you soon.");
            setFormState({ name: "", email: "", message: "" });
        } catch (error) {
            console.error("Form submission error:", error);
            toast.error("Oops! Something went wrong. Please try again.");
            setStatus("idle");
        } finally {
            setTimeout(() => setStatus("idle"), 3000);
        }
    };

    return (
        <section id="contact" className="section">
            <div className="section-container">
                <ScrollReveal>
                    <span className="section-label">05 — Contact</span>
                </ScrollReveal>

                <AnimatedText
                    text="Let's Build Something Great"
                    as="h2"
                    style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "var(--text-4xl)",
                        fontWeight: 600,
                        letterSpacing: "-0.02em",
                        lineHeight: 1.1,
                        marginBottom: 16,
                    }}
                />

                <ScrollReveal delay={0.1}>
                    <p className="section-description" style={{ marginBottom: 48 }}>
                        Have a project in mind or want to chat about ML? I&apos;m always
                        open to new opportunities and interesting conversations.
                    </p>
                </ScrollReveal>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                        gap: 40,
                        maxWidth: 900,
                    }}
                >
                    {/* Contact info */}
                    <ScrollReveal delay={0.2}>
                        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                            <div
                                className="glass-card"
                                style={{
                                    padding: 24,
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 16,
                                }}
                            >
                                <div
                                    style={{
                                        width: 48,
                                        height: 48,
                                        borderRadius: "var(--radius-md)",
                                        background: "var(--color-bg-overlay)",
                                        border: "1px solid var(--color-border)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        flexShrink: 0,
                                    }}
                                >
                                    <Mail
                                        size={20}
                                        style={{ color: "var(--color-accent-primary)" }}
                                    />
                                </div>
                                <div>
                                    <div
                                        style={{
                                            fontSize: "var(--text-sm)",
                                            color: "var(--color-text-muted)",
                                            marginBottom: 2,
                                        }}
                                    >
                                        Email
                                    </div>
                                    <a
                                        href="mailto:kolawolemoses50@gmail.com"
                                        style={{
                                            fontSize: "var(--text-base)",
                                            color: "var(--color-text-primary)",
                                            textDecoration: "none",
                                            fontWeight: 500,
                                        }}
                                    >
                                        kolawolemoses50@gmail.com
                                    </a>
                                </div>
                            </div>

                            <div
                                className="glass-card"
                                style={{
                                    padding: 24,
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 16,
                                }}
                            >
                                <div
                                    style={{
                                        width: 48,
                                        height: 48,
                                        borderRadius: "var(--radius-md)",
                                        background: "var(--color-bg-overlay)",
                                        border: "1px solid var(--color-border)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        flexShrink: 0,
                                    }}
                                >
                                    <Phone
                                        size={20}
                                        style={{ color: "var(--color-accent-primary)" }}
                                    />
                                </div>
                                <div>
                                    <div
                                        style={{
                                            fontSize: "var(--text-sm)",
                                            color: "var(--color-text-muted)",
                                            marginBottom: 2,
                                        }}
                                    >
                                        Phone
                                    </div>
                                    <a
                                        href="tel:+2349151587824"
                                        style={{
                                            fontSize: "var(--text-base)",
                                            color: "var(--color-text-primary)",
                                            textDecoration: "none",
                                            fontWeight: 500,
                                        }}
                                    >
                                        +234 915 158 7824
                                    </a>
                                </div>
                            </div>

                            <div
                                className="glass-card"
                                style={{
                                    padding: 24,
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 16,
                                }}
                            >
                                <div
                                    style={{
                                        width: 48,
                                        height: 48,
                                        borderRadius: "var(--radius-md)",
                                        background: "var(--color-bg-overlay)",
                                        border: "1px solid var(--color-border)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        flexShrink: 0,
                                    }}
                                >
                                    <MapPin
                                        size={20}
                                        style={{ color: "var(--color-accent-primary)" }}
                                    />
                                </div>
                                <div>
                                    <div
                                        style={{
                                            fontSize: "var(--text-sm)",
                                            color: "var(--color-text-muted)",
                                            marginBottom: 2,
                                        }}
                                    >
                                        Location
                                    </div>
                                    <span
                                        style={{
                                            fontSize: "var(--text-base)",
                                            color: "var(--color-text-primary)",
                                            fontWeight: 500,
                                        }}
                                    >
                                        Lagos, Nigeria 🇳🇬
                                    </span>
                                </div>
                            </div>

                            {/* Availability badge */}
                            <div
                                className="glass-card"
                                style={{
                                    padding: 20,
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 12,
                                }}
                            >
                                <span
                                    style={{
                                        width: 8,
                                        height: 8,
                                        borderRadius: "50%",
                                        background: "var(--color-accent-primary)",
                                        flexShrink: 0,
                                    }}
                                />
                                <div>
                                    <div
                                        style={{
                                            fontSize: "var(--text-sm)",
                                            color: "var(--color-accent-primary)",
                                            fontWeight: 600,
                                        }}
                                    >
                                        Currently available
                                    </div>
                                    <div
                                        style={{
                                            fontSize: "var(--text-xs)",
                                            color: "var(--color-text-muted)",
                                        }}
                                    >
                                        Open to full-time and contract roles
                                    </div>
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>

                    {/* Contact form */}
                    <ScrollReveal delay={0.3}>
                        <form
                            onSubmit={handleSubmit}
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                gap: 16,
                            }}
                        >
                            <div>
                                <label
                                    htmlFor="name"
                                    style={{
                                        fontSize: "var(--text-sm)",
                                        color: "var(--color-text-secondary)",
                                        marginBottom: 6,
                                        display: "block",
                                        fontWeight: 500,
                                    }}
                                >
                                    Name
                                </label>
                                <input
                                    id="name"
                                    type="text"
                                    value={formState.name}
                                    onChange={(e) =>
                                        setFormState((s) => ({ ...s, name: e.target.value }))
                                    }
                                    placeholder="Your name"
                                    required
                                    style={inputStyle}
                                />
                            </div>
                            <div>
                                <label
                                    htmlFor="email"
                                    style={{
                                        fontSize: "var(--text-sm)",
                                        color: "var(--color-text-secondary)",
                                        marginBottom: 6,
                                        display: "block",
                                        fontWeight: 500,
                                    }}
                                >
                                    Email
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    value={formState.email}
                                    onChange={(e) =>
                                        setFormState((s) => ({ ...s, email: e.target.value }))
                                    }
                                    placeholder="your@email.com"
                                    required
                                    style={inputStyle}
                                />
                            </div>
                            <div>
                                <label
                                    htmlFor="message"
                                    style={{
                                        fontSize: "var(--text-sm)",
                                        color: "var(--color-text-secondary)",
                                        marginBottom: 6,
                                        display: "block",
                                        fontWeight: 500,
                                    }}
                                >
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    value={formState.message}
                                    onChange={(e) =>
                                        setFormState((s) => ({ ...s, message: e.target.value }))
                                    }
                                    placeholder="Tell me about your project..."
                                    rows={5}
                                    required
                                    style={{ ...inputStyle, resize: "vertical", minHeight: 120 }}
                                />
                            </div>

                            <motion.button
                                type="submit"
                                disabled={status !== "idle"}
                                className="btn-primary"
                                whileTap={{ scale: 0.98 }}
                                style={{
                                    width: "100%",
                                    justifyContent: "center",
                                    padding: "14px 24px",
                                    fontSize: "var(--text-base)",
                                    opacity: status === "sending" ? 0.7 : 1,
                                    cursor: status !== "idle" ? "not-allowed" : "pointer",
                                }}
                            >
                                {status === "idle" && (
                                    <>
                                        <Send size={16} /> Send Message
                                    </>
                                )}
                                {status === "sending" && "Sending..."}
                                {status === "sent" && (
                                    <>
                                        <CheckCircle size={16} /> Sent!
                                    </>
                                )}
                            </motion.button>
                        </form>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
}

const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "12px 16px",
    borderRadius: "var(--radius-md)",
    border: "1px solid var(--color-border)",
    background: "var(--color-bg-card)",
    color: "var(--color-text-primary)",
    fontFamily: "var(--font-body)",
    fontSize: "var(--text-base)",
    outline: "none",
    transition: "border-color var(--transition-base)",
};
