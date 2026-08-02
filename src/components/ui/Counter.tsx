"use client";

import { useEffect, useState, useRef } from "react";
import { useInView, animate } from "framer-motion";

interface CounterProps {
    value: string; // e.g. "15+"
}

export function Counter({ value }: CounterProps) {
    const [displayValue, setDisplayValue] = useState("0");
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (!isInView) return;

        // Parse number from string (e.g. "15+" -> 15)
        const number = parseInt(value.replace(/[^0-9]/g, ""));
        const suffix = value.replace(/[0-9]/g, "");

        if (isNaN(number)) {
            setDisplayValue(value);
            return;
        }

        const controls = animate(0, number, {
            duration: 2,
            ease: "easeOut",
            onUpdate(value) {
                setDisplayValue(Math.floor(value) + suffix);
            },
        });

        return () => controls.stop();
    }, [isInView, value]);

    return <span ref={ref}>{displayValue}</span>;
}
