"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const INITIAL_LOGS = [
    "SYSTEM INITIALIZATION...",
    "DETECTING NEURAL ENGINE...",
    "GPU ACCELERATION: ENABLED",
    "LOADING BOANERGES CODES...",
    "OPTIMIZING LLM AGENTS...",
    "IDENTITY VERIFIED: BOANERGES",
    "SYNC COMPLETE."
];

const SEEN_KEY = "mk-intro-seen";

export function IntroPreloader() {
    const [loading, setLoading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [logs, setLogs] = useState<string[]>([]);

    // Play the boot sequence once per browser session, not on every refresh
    useEffect(() => {
        if (!sessionStorage.getItem(SEEN_KEY)) {
            sessionStorage.setItem(SEEN_KEY, "1");
            setLoading(true);
        }
    }, []);

    useEffect(() => {
        if (!loading) return;

        let currentLog = 0;
        const logInterval = setInterval(() => {
            if (currentLog < INITIAL_LOGS.length) {
                setLogs(prev => [...prev, INITIAL_LOGS[currentLog]]);
                currentLog++;
            }
        }, 300);

        const progressInterval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(progressInterval);
                    setTimeout(() => setLoading(false), 800);
                    return 100;
                }
                return prev + Math.random() * 15;
            });
        }, 150);

        return () => {
            clearInterval(logInterval);
            clearInterval(progressInterval);
        };
    }, [loading]);

    return (
        <AnimatePresence>
            {loading && (
                <motion.div
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                    style={{
                        position: "fixed",
                        inset: 0,
                        zIndex: 9999,
                        background: "#000",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: 40,
                        color: "var(--color-accent-primary)",
                        fontFamily: "var(--font-mono)"
                    }}
                >
                    <div style={{ maxWidth: 400, width: "100%" }}>
                        {/* Branding */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            style={{ 
                                fontSize: "1.5rem", 
                                fontWeight: 700, 
                                marginBottom: 40, 
                                textAlign: "center",
                                letterSpacing: "0.2em",
                                color: "#fff"
                            }}
                        >
                            BOANERGES CODES
                        </motion.div>

                        {/* Progress bar */}
                        <div style={{ 
                            height: 2, 
                            width: "100%", 
                            background: "rgba(255,255,255,0.1)", 
                            marginBottom: 20,
                            position: "relative",
                            overflow: "hidden"
                        }}>
                            <motion.div 
                                style={{ 
                                    height: "100%", 
                                    width: `${progress}%`, 
                                    background: "var(--color-accent-primary)",
                                    boxShadow: "0 0 10px var(--color-accent-primary)"
                                }} 
                            />
                        </div>

                        {/* Logs */}
                        <div style={{ height: 160, fontSize: "var(--text-xs)", opacity: 0.7 }}>
                            {logs.map((log, i) => (
                                <div key={i} style={{ marginBottom: 4 }}>
                                    <span style={{ marginRight: 8 }}>[{i + 1}]</span>
                                    {log}
                                </div>
                            ))}
                        </div>

                        {/* Loading percentage */}
                        <div style={{ textAlign: "right", fontSize: "0.8rem", marginTop: 10, opacity: 0.5 }}>
                            {Math.floor(progress)}%
                        </div>
                    </div>

                    {/* Scan line effect */}
                    <motion.div 
                        animate={{ top: ["0%", "100%", "0%"] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                        style={{
                            position: "absolute",
                            left: 0,
                            right: 0,
                            height: 1,
                            background: "rgba(var(--accent-rgb), 0.2)",
                            boxShadow: "0 0 15px rgba(var(--accent-rgb), 0.5)",
                            zIndex: 10
                        }}
                    />
                </motion.div>
            )}
        </AnimatePresence>
    );
}
