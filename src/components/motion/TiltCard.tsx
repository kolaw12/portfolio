"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface TiltCardProps {
    children: ReactNode;
    className?: string;
    style?: React.CSSProperties;
    tiltDeg?: number;
    glareEnabled?: boolean;
}

/**
 * 3D perspective tilt card with magnetic hover.
 * Uses Framer Motion springs for smooth, physics-based transforms.
 * Max tilt controlled by tiltDeg prop (default 8 degrees).
 */
export function TiltCard({
    children,
    className,
    style,
    tiltDeg = 8,
    glareEnabled = true,
}: TiltCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);

    // Raw mouse position on card (0 to 1)
    const mouseX = useMotionValue(0.5);
    const mouseY = useMotionValue(0.5);

    // Spring-animated values for smooth organic movement
    const springConfig = { stiffness: 200, damping: 20, mass: 0.5 };
    const rotateX = useSpring(
        useTransform(mouseY, [0, 1], [tiltDeg, -tiltDeg]),
        springConfig
    );
    const rotateY = useSpring(
        useTransform(mouseX, [0, 1], [-tiltDeg, tiltDeg]),
        springConfig
    );

    // Glare position
    const glareX = useTransform(mouseX, [0, 1], ["-50%", "150%"]);
    const glareY = useTransform(mouseY, [0, 1], ["-50%", "150%"]);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        mouseX.set((e.clientX - rect.left) / rect.width);
        mouseY.set((e.clientY - rect.top) / rect.height);
    };

    const handleMouseLeave = () => {
        mouseX.set(0.5);
        mouseY.set(0.5);
    };

    return (
        <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                ...style,
                perspective: 800,
                transformStyle: "preserve-3d",
                rotateX,
                rotateY,
                position: "relative",
                overflow: "hidden",
            }}
            className={className}
        >
            {children}

            {/* Glare overlay */}
            {glareEnabled && (
                <motion.div
                    style={{
                        position: "absolute",
                        inset: 0,
                        pointerEvents: "none",
                        zIndex: 10,
                        background: `radial-gradient(circle at 50% 50%, rgba(255,255,255,0.08) 0%, transparent 50%)`,
                        left: glareX,
                        top: glareY,
                        width: "100%",
                        height: "100%",
                        borderRadius: "inherit",
                    }}
                    aria-hidden="true"
                />
            )}
        </motion.div>
    );
}
