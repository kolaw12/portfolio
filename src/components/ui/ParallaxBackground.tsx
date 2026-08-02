export function ParallaxBackground() {
    return (
        <div
            className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden"
            style={{
                backgroundImage:
                    "linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
                opacity: 0.4,
            }}
        />
    );
}
