"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot } from "lucide-react";

export function AIAgent() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: "assistant", text: "Hi! I'm Moses' AI assistant. Ask me anything about his technical stack, projects, or availability." }
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);

    const handleSend = () => {
        if (!input.trim()) return;
        
        const userMsg = { role: "user", text: input };
        setMessages(prev => [...prev, userMsg]);
        setInput("");
        setIsTyping(true);

        // Simple predefined responses for the "POC"
        setTimeout(() => {
            let response = "I'm still learning about Moses, but I know he's an expert in LLMs, React, and Python! You should check his Projects section for more details.";
            
            const lowInput = input.toLowerCase();
            if (lowInput.includes("stack") || lowInput.includes("tech")) {
                response = "Moses specializes in Next.js, TypeScript, Python, and PyTorch. He's also deeply involved in RAG and Agentic workflows.";
            } else if (lowInput.includes("hire") || lowInput.includes("availability") || lowInput.includes("contact")) {
                response = "Moses is currently open to interesting AI/ML and Full-stack opportunities. You can reach him via the Contact form below!";
            } else if (lowInput.includes("project")) {
                response = "His recent work includes 'Macro Estates', 'Elyse Residence', and an 'AI Quiz Generator'. They are all showcased in the Projects section above.";
            }

            setMessages(prev => [...prev, { role: "assistant", text: response }]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <>
            {/* Floating Bubble */}
            <motion.button
                className="fixed bottom-8 right-8 z-50 w-14 h-14 rounded-full bg-accent-primary flex items-center justify-center shadow-lg shadow-accent-primary/20"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(true)}
                style={{ background: "var(--color-accent-primary)" }}
            >
                <Bot color="white" size={24} />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
            </motion.button>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        className="fixed bottom-24 right-4 sm:right-8 z-50 w-[calc(100vw-32px)] sm:w-80 h-[450px] glass-card shadow-2xl flex flex-direction-column overflow-hidden border"
                        style={{ 
                            display: "flex", 
                            flexDirection: "column",
                            borderColor: "var(--color-border)",
                            boxShadow: "var(--shadow-lg)"
                        }}
                    >
                        {/* Header */}
                        <div 
                            className="p-4 border-b flex items-center justify-between"
                            style={{ 
                                background: "var(--color-bg-overlay)",
                                borderColor: "var(--color-border)"
                            }}
                        >
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-accent-glow flex items-center justify-center">
                                    <Bot size={16} color="var(--color-accent-primary)" />
                                </div>
                                <div>
                                    <div className="text-xs font-bold" style={{ color: "var(--color-text-primary)" }}>Moses AI</div>
                                    <div className="text-[10px] text-green-500">Online</div>
                                </div>
                            </div>
                            <button onClick={() => setIsOpen(false)} style={{ color: "var(--color-text-muted)" }}>
                                <X size={18} />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs leading-relaxed">
                            {messages.map((msg, i) => (
                                <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                                    <div 
                                        className={`max-w-[85%] p-3 rounded-2xl border`}
                                        style={{
                                            background: msg.role === "user" ? "var(--color-accent-glow)" : "var(--color-bg-elevated)",
                                            borderColor: msg.role === "user" ? "var(--color-accent-primary)" : "var(--color-border)",
                                            color: "var(--color-text-primary)"
                                        }}
                                    >
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                            {isTyping && (
                                <div className="flex justify-start">
                                    <div 
                                        className="p-3 rounded-2xl animate-pulse"
                                        style={{ background: "var(--color-bg-elevated)", color: "var(--color-text-muted)" }}
                                    >
                                        Moses AI is thinking...
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Input */}
                        <div 
                            className="p-4 border-t flex gap-2"
                            style={{ 
                                background: "var(--color-bg-elevated)",
                                borderColor: "var(--color-border)"
                            }}
                        >
                            <input 
                                type="text" 
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                                placeholder="Ask about Moses..."
                                className="flex-1 bg-transparent border-none outline-none text-xs"
                                style={{ color: "var(--color-text-primary)" }}
                            />
                            <button onClick={handleSend} className="hover:scale-110 transition-transform">
                                <Send size={18} color="var(--color-accent-primary)" />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
