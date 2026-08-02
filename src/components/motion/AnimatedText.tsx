"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

interface AnimatedTextProps {
    text: string;
    className?: string;
    style?: React.CSSProperties;
    delay?: number;
    as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
}

export function AnimatedText({
    text,
    className,
    style,
    delay = 0,
    as: Tag = "span",
}: AnimatedTextProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    const words = text.split(" ");

    return (
        <Tag ref={ref} className={className} style={{ ...style, display: "flex", flexWrap: "wrap", gap: "0.25em" }}>
            {words.map((word, i) => (
                <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
                    animate={
                        isInView
                            ? { opacity: 1, y: 0, filter: "blur(0px)" }
                            : { opacity: 0, y: 20, filter: "blur(4px)" }
                    }
                    transition={{
                        duration: 0.5,
                        delay: delay + i * 0.06,
                        ease: [0.4, 0, 0.2, 1],
                    }}
                    style={{ display: "inline-block" }}
                >
                    {word}
                </motion.span>
            ))}
        </Tag>
    );
}
