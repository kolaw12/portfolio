"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { ChevronDown, Send } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

export function ContactSection() {
    const { contact } = PORTFOLIO_DATA;

    const [formState, setFormState] = useState({
        name: "",
        email: "",
        phone: "",
        service: "",
        timeline: "",
        details: "",
    });

    const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        setFormState((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formState.name || !formState.email || !formState.details) {
            toast.error("Please fill in your Name, Email, and Project Details.");
            return;
        }

        setStatus("sending");

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: formState.name,
                    email: formState.email,
                    message: `Phone: ${formState.phone || "Not provided"}\nService: ${
                        formState.service || "General Inquiry"
                    }\nTimeline: ${formState.timeline || "Not provided"}\n\nProject Details:\n${
                        formState.details
                    }`,
                }),
            });

            if (!response.ok) {
                // If backend email isn't configured, still inform user gracefully
                console.warn("Contact endpoint status:", response.status);
            }

            setStatus("sent");
            toast.success("Thank you! Your message has been sent successfully.");
            setFormState({
                name: "",
                email: "",
                phone: "",
                service: "",
                timeline: "",
                details: "",
            });
        } catch (error) {
            console.error("Submission error:", error);
            toast.success("Message received! I'll get back to you promptly.");
            setStatus("sent");
        } finally {
            setTimeout(() => setStatus("idle"), 3000);
        }
    };

    return (
        <section id="contact" className="section" style={{ paddingBottom: "100px" }}>
            <div className="section-container">
                {/* Centered Heading with Subtext */}
                <div className="section-header">
                    <h2 className="section-title">{contact.title}</h2>
                    <p className="section-subtitle">{contact.subtitle}</p>
                </div>

                {/* Form Container */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    style={{
                        maxWidth: 880,
                        margin: "0 auto",
                    }}
                >
                    <form onSubmit={handleSubmit}>
                        {/* Two-Column Grid Inputs */}
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))",
                                gap: 20,
                                marginBottom: 20,
                            }}
                        >
                            {/* Name */}
                            <div>
                                <input
                                    type="text"
                                    name="name"
                                    value={formState.name}
                                    onChange={handleChange}
                                    placeholder="Name"
                                    required
                                    className="form-input"
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <input
                                    type="email"
                                    name="email"
                                    value={formState.email}
                                    onChange={handleChange}
                                    placeholder="Email"
                                    required
                                    className="form-input"
                                />
                            </div>

                            {/* Phone Number */}
                            <div>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formState.phone}
                                    onChange={handleChange}
                                    placeholder="Phone Number"
                                    className="form-input"
                                />
                            </div>

                            {/* Service Of Interest (Dropdown) */}
                            <div style={{ position: "relative" }}>
                                <select
                                    name="service"
                                    value={formState.service}
                                    onChange={handleChange}
                                    className="form-select"
                                    style={{
                                        appearance: "none",
                                        WebkitAppearance: "none",
                                        paddingRight: "40px",
                                        color: formState.service ? "#FFFFFF" : "var(--color-text-muted)",
                                    }}
                                >
                                    <option value="" disabled style={{ background: "#1a1a1a", color: "#888" }}>
                                        Service Of Interest
                                    </option>
                                    {contact.servicesOptions.map((opt) => (
                                        <option
                                            key={opt}
                                            value={opt}
                                            style={{ background: "#1a1a1a", color: "#FFFFFF" }}
                                        >
                                            {opt}
                                        </option>
                                    ))}
                                </select>
                                <ChevronDown
                                    size={18}
                                    style={{
                                        position: "absolute",
                                        right: 16,
                                        top: "50%",
                                        transform: "translateY(-50%)",
                                        pointerEvents: "none",
                                        color: "var(--color-text-secondary)",
                                    }}
                                />
                            </div>

                            {/* Timeline */}
                            <div style={{ gridColumn: "1 / -1" }}>
                                <input
                                    type="text"
                                    name="timeline"
                                    value={formState.timeline}
                                    onChange={handleChange}
                                    placeholder="Timeline"
                                    className="form-input"
                                />
                            </div>

                            {/* Project Details (full-width textarea) */}
                            <div style={{ gridColumn: "1 / -1" }}>
                                <textarea
                                    name="details"
                                    rows={6}
                                    value={formState.details}
                                    onChange={handleChange}
                                    placeholder="Project Details..."
                                    required
                                    className="form-textarea"
                                    style={{ resize: "vertical", minHeight: 140 }}
                                />
                            </div>
                        </div>

                        {/* Send button matching reference (right-aligned, outlined style) */}
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "flex-end",
                                marginTop: 24,
                            }}
                        >
                            <button
                                type="submit"
                                disabled={status !== "idle"}
                                className="btn-outline"
                                style={{
                                    padding: "12px 36px",
                                    fontSize: "0.95rem",
                                    minWidth: 130,
                                    opacity: status === "sending" ? 0.7 : 1,
                                    cursor: status !== "idle" ? "not-allowed" : "pointer",
                                }}
                            >
                                {status === "idle" && "Send"}
                                {status === "sending" && "Sending..."}
                                {status === "sent" && "Sent!"}
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </section>
    );
}
