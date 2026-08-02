"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TypewriterProps {
    text: string;
    delay?: number;
    speed?: number;
    className?: string;
    style?: React.CSSProperties;
    as?: any;
    once?: boolean;
    showCursor?: boolean;
}

export function Typewriter({
    text,
    delay = 0,
    speed = 0.05,
    className,
    style,
    as: Tag = "span",
    once = true,
    showCursor = true
}: TypewriterProps) {
    const [displayedText, setDisplayedText] = useState("");
    const [start, setStart] = useState(false);

    useEffect(() => {
        const timeout = setTimeout(() => setStart(true), delay * 1000);
        return () => clearTimeout(timeout);
    }, [delay]);

    useEffect(() => {
        if (!start) return;

        let i = 0;
        const interval = setInterval(() => {
            if (i <= text.length) {
                setDisplayedText(text.slice(0, i));
                i++;
            } else {
                clearInterval(interval);
            }
        }, speed * 1000);

        return () => clearInterval(interval);
    }, [start, text, speed]);

    return (
        <Tag className={className} style={{ ...style, position: "relative" }}>
            {displayedText}
            {showCursor && (
                <motion.span
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    style={{
                        display: "inline-block",
                        width: "0.5em",
                        height: "1.1em",
                        background: "var(--color-accent-primary)",
                        marginLeft: "2px",
                        verticalAlign: "middle"
                    }}
                />
            )}
        </Tag>
    );
}
