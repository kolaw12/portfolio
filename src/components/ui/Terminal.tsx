"use client";

import { motion } from "framer-motion";
import { Typewriter } from "@/components/motion/Typewriter";

interface TerminalProps {
    title?: string;
    commands: { label: string; value: string; color?: string }[];
}

export function Terminal({ title = "bash — experience", commands }: TerminalProps) {
    return (
        <div className="terminal-container glass-card overflow-hidden">
            <div className="terminal-header flex items-center gap-2 px-4 py-2 bg-white/5 border-b border-white/10">
                <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                </div>
                <div className="text-[10px] text-white/40 font-mono flex-1 text-center">{title}</div>
            </div>
            <div className="terminal-body p-6 font-mono text-sm leading-relaxed overflow-x-auto">
                {commands.map((cmd, i) => (
                    <div key={i} className="mb-3">
                        <span className="text-green-400 mr-2">➜</span>
                        <span className="text-blue-400 mr-2">{cmd.label}</span>
                        <Typewriter 
                            text={cmd.value} 
                            delay={i * 0.8} 
                            speed={0.02} 
                            showCursor={false}
                            style={{ color: cmd.color || "var(--color-text-primary)" }}
                        />
                    </div>
                ))}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                    className="inline-block w-2 h-4 bg-white/50 ml-1"
                />
            </div>
        </div>
    );
}
