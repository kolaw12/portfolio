"use client";

import { useEffect, useRef } from "react";

export function CursorGlow() {
    const glowRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const glow = glowRef.current;
        if (!glow) return;

        // Check for hover capability
        if (!window.matchMedia("(hover: hover)").matches) return;

        let x = 0, y = 0;
        let targetX = 0, targetY = 0;
        let animId: number;

        function handleMouseMove(e: MouseEvent) {
            targetX = e.clientX;
            targetY = e.clientY;
        }

        function animate() {
            x += (targetX - x) * 0.08;
            y += (targetY - y) * 0.08;
            if (glow) {
                glow.style.left = x + "px";
                glow.style.top = y + "px";
            }
            animId = requestAnimationFrame(animate);
        }

        window.addEventListener("mousemove", handleMouseMove, { passive: true });
        animId = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            cancelAnimationFrame(animId);
        };
    }, []);

    return <div ref={glowRef} className="cursor-glow" />;
}
