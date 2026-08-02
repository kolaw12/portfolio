"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface MagneticButtonProps {
    children: ReactNode;
    className?: string;
    style?: React.CSSProperties;
    strength?: number;
    as?: "button" | "a";
    href?: string;
    onClick?: () => void;
    [key: string]: unknown;
}

/**
 * Magnetic hover button — subtly pulls toward cursor position.
 * Uses spring physics for organic, non-linear movement.
 * Strength controls how far the button displaces (default 0.3).
 */
export function MagneticButton({
    children,
    className,
    style,
    strength = 0.3,
    as = "button",
    href,
    onClick,
    ...props
}: MagneticButtonProps) {
    const ref = useRef<HTMLElement>(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const springConfig = { stiffness: 300, damping: 15, mass: 0.2 };
    const springX = useSpring(x, springConfig);
    const springY = useSpring(y, springConfig);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        x.set((e.clientX - centerX) * strength);
        y.set((e.clientY - centerY) * strength);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    const Tag = as === "a" ? motion.a : motion.button;

    return (
        <Tag
            ref={ref as React.RefObject<HTMLButtonElement & HTMLAnchorElement>}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={onClick}
            href={href}
            className={className}
            style={{
                ...style,
                x: springX,
                y: springY,
                display: "inline-flex",
            }}
            whileTap={{ scale: 0.97 }}
            {...props}
        >
            {children}
        </Tag>
    );
}
