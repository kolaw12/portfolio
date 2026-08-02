import Link from "next/link";

export default function NotFound() {
    return (
        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                padding: "0 24px",
            }}
        >
            <div
                style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(6rem, 15vw, 12rem)",
                    fontWeight: 700,
                    lineHeight: 1,
                    background: "linear-gradient(135deg, var(--color-accent-primary), var(--color-accent-secondary))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    marginBottom: 16,
                }}
            >
                404
            </div>
            <h1
                style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "var(--text-2xl)",
                    fontWeight: 600,
                    marginBottom: 8,
                }}
            >
                Page Not Found
            </h1>
            <p
                style={{
                    fontSize: "var(--text-lg)",
                    color: "var(--color-text-secondary)",
                    marginBottom: 32,
                }}
            >
                The page you&apos;re looking for doesn&apos;t exist.
            </p>
            <Link href="/" className="btn-primary">
                Go Home
            </Link>
        </div>
    );
}
