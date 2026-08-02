"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export function ParallaxBackground() {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 5000], [0, -200]);
    const y2 = useTransform(scrollY, [0, 5000], [0, -500]);
    const rotate = useTransform(scrollY, [0, 5000], [0, 45]);

    return (
        <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
            {/* Grid pattern for Light Mode texture */}
            <div 
                className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
                style={{
                    backgroundImage: `linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)`,
                    backgroundSize: '40px 40px',
                }}
            />

            <motion.div 
                style={{ y: y1, rotate }}
                className="absolute top-[10%] left-[5%] w-[400px] h-[400px] rounded-full bg-accent-primary/5 dark:bg-accent-primary/10 blur-[120px]"
            />
            <motion.div 
                style={{ y: y2, rotate: -rotate }}
                className="absolute top-[60%] right-[10%] w-[500px] h-[500px] rounded-full bg-accent-secondary/5 dark:bg-accent-secondary/10 blur-[150px]"
            />
            <motion.div 
                animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.05, 0.15, 0.05]
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-[30%] left-[40%] w-[300px] h-[300px] rounded-full bg-accent-primary/10 dark:bg-accent-primary/20 blur-[100px]"
            />
        </div>
    );
}
