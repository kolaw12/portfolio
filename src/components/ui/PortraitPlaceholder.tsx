"use client";

import { useState } from "react";
import Image from "next/image";
import { Camera, User } from "lucide-react";

interface PortraitPlaceholderProps {
    imageSrc?: string;
    alt?: string;
    variant?: "circular" | "arch";
    size?: number;
    showLabel?: boolean;
    usePlaceholderOverride?: boolean;
    className?: string;
}

export function PortraitPlaceholder({
    imageSrc,
    alt = "Profile Portrait",
    variant = "circular",
    size = 460,
    showLabel = true,
    usePlaceholderOverride = false,
    className = "",
}: PortraitPlaceholderProps) {
    const [imageError, setImageError] = useState(false);

    // If placeholder override is requested or no imageSrc provided or image failed to load
    const showPlaceholderGraphic = usePlaceholderOverride || !imageSrc || imageError;

    return (
        <div
            className={className}
            style={{
                position: "relative",
                width: "100%",
                maxWidth: size,
                aspectRatio: variant === "circular" ? "1 / 1" : "3 / 4",
                margin: "0 auto",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}
        >
            {/* Outer Circular / Arch Background Frame */}
            <div
                style={{
                    position: "relative",
                    width: "100%",
                    height: "100%",
                    borderRadius: variant === "circular" ? "50%" : "240px 240px 24px 24px",
                    background: "radial-gradient(circle at 45% 45%, #222222 0%, #151515 70%, #0d0d0d 100%)",
                    border: "2px solid rgba(255, 255, 255, 0.08)",
                    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.6), inset 0 2px 6px rgba(255, 255, 255, 0.05)",
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                {/* Subtle concentric decorative ring */}
                <div
                    style={{
                        position: "absolute",
                        inset: 12,
                        borderRadius: variant === "circular" ? "50%" : "228px 228px 16px 16px",
                        border: "1px dashed rgba(253, 111, 0, 0.2)",
                        pointerEvents: "none",
                    }}
                />

                {showPlaceholderGraphic ? (
                    // Stylized Geometric Avatar Silhouette (NOT a stock human photo)
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            textAlign: "center",
                            padding: 24,
                            zIndex: 2,
                        }}
                    >
                        <div
                            style={{
                                width: 90,
                                height: 90,
                                borderRadius: "50%",
                                background: "rgba(253, 111, 0, 0.1)",
                                border: "1px solid rgba(253, 111, 0, 0.35)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                marginBottom: 18,
                                color: "var(--accent-orange)",
                            }}
                        >
                            <User size={48} strokeWidth={1.5} />
                        </div>

                        {showLabel && (
                            <>
                                <span
                                    style={{
                                        fontFamily: "var(--font-display)",
                                        fontWeight: 600,
                                        fontSize: "1.1rem",
                                        color: "#FFFFFF",
                                        marginBottom: 6,
                                        letterSpacing: "-0.01em",
                                    }}
                                >
                                    [Your Photo Here]
                                </span>
                                <span
                                    style={{
                                        fontSize: "0.82rem",
                                        color: "var(--color-text-secondary)",
                                        maxWidth: 220,
                                        lineHeight: 1.4,
                                        display: "inline-flex",
                                        alignItems: "center",
                                        gap: 5,
                                        justifyContent: "center",
                                    }}
                                >
                                    <Camera size={13} style={{ color: "var(--accent-orange)" }} />
                                    Replace with your photo
                                </span>
                            </>
                        )}
                    </div>
                ) : (
                    // Real Photo when user provides one
                    <Image
                        src={imageSrc}
                        alt={alt}
                        fill
                        priority
                        sizes="(max-width: 768px) 100vw, 460px"
                        onError={() => setImageError(true)}
                        style={{
                            objectFit: "cover",
                            objectPosition: "top center",
                        }}
                    />
                )}
            </div>

            {/* Bottom floating badge indicator (only in placeholder mode) */}
            {showPlaceholderGraphic && (
                <div
                    style={{
                        position: "absolute",
                        bottom: 12,
                        background: "#181818",
                        border: "1px solid rgba(253, 111, 0, 0.4)",
                        color: "var(--accent-orange)",
                        padding: "5px 14px",
                        borderRadius: "var(--radius-full)",
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        letterSpacing: "0.05em",
                        textTransform: "uppercase",
                        boxShadow: "0 4px 14px rgba(0,0,0,0.5)",
                        zIndex: 3,
                    }}
                >
                    Portrait Frame
                </div>
            )}
        </div>
    );
}
