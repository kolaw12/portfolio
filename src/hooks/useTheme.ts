"use client";

import { useEffect, useState, useCallback } from "react";

export function useTheme() {
    const [theme, setThemeState] = useState<"dark" | "light">("dark");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const stored = localStorage.getItem("mk-theme");
        const system = window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light";
        setThemeState((stored as "dark" | "light") || system);
    }, []);

    const applyTheme = useCallback((newTheme: "dark" | "light") => {
        if (newTheme === "light") {
            document.documentElement.classList.add("light");
        } else {
            document.documentElement.classList.remove("light");
        }
        document.documentElement.setAttribute("data-theme", newTheme);
        localStorage.setItem("mk-theme", newTheme);
    }, []);

    // Sync with OS preference changes (only if no manual override)
    useEffect(() => {
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        function handleChange(e: MediaQueryListEvent) {
            const hasManualPreference = localStorage.getItem("mk-theme-manual");
            if (!hasManualPreference) {
                const newTheme = e.matches ? "dark" : "light";
                applyTheme(newTheme);
                setThemeState(newTheme);
            }
        }
        mediaQuery.addEventListener("change", handleChange);
        return () => mediaQuery.removeEventListener("change", handleChange);
    }, [applyTheme]);



    const toggleTheme = useCallback(
        async (event?: React.MouseEvent) => {
            const nextTheme = theme === "dark" ? "light" : "dark";

            // Mark as manual preference
            localStorage.setItem("mk-theme-manual", "true");

            // Animated theme switch with View Transitions API
            if (event && "startViewTransition" in document) {
                const x = event.clientX;
                const y = event.clientY;
                const endRadius = Math.hypot(
                    Math.max(x, window.innerWidth - x),
                    Math.max(y, window.innerHeight - y)
                );

                const transition = (document as any).startViewTransition(() => {
                    applyTheme(nextTheme);
                    setThemeState(nextTheme);
                });

                try {
                    await transition.ready;
                    document.documentElement.animate(
                        {
                            clipPath: [
                                `circle(0px at ${x}px ${y}px)`,
                                `circle(${endRadius}px at ${x}px ${y}px)`,
                            ],
                        },
                        {
                            duration: 500,
                            easing: "ease-in-out",
                            pseudoElement: "::view-transition-new(root)",
                        }
                    );
                } catch {
                    // View Transitions not fully supported, that's ok
                }
            } else {
                applyTheme(nextTheme);
                setThemeState(nextTheme);
            }
        },
        [theme, applyTheme]
    );

    return { theme, toggleTheme, mounted };
}
