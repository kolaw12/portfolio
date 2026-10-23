import type { Metadata } from "next";
import "./globals.css";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Toaster } from "sonner";

export const metadata: Metadata = {
    title: "Moses Kolawole | ML Engineer Portfolio",
    description:
        "Portfolio of Moses Kolawole — ML Engineer specializing in computer vision, model training pipelines, and production full-stack systems.",
    keywords: [
        "Moses Kolawole",
        "ML Engineer",
        "Computer Vision",
        "Deep Learning",
        "MLOps",
        "Fullstack Developer",
        "Python",
        "PyTorch",
        "Next.js",
    ],
    authors: [{ name: "Moses Kolawole" }],
    manifest: "/manifest.json",
    icons: {
        icon: "/favicon.ico",
        apple: "/apple-touch-icon.png",
    },
    openGraph: {
        title: "Moses Kolawole | ML Engineer Portfolio",
        description:
            "Portfolio of Moses Kolawole — ML Engineer specializing in computer vision.",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Moses Kolawole | ML Engineer Portfolio",
        description:
            "Portfolio of Moses Kolawole — ML Engineer specializing in computer vision.",
    },
    robots: { index: true, follow: true },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className="dark" style={{ colorScheme: "dark" }}>
            <head>
                <meta name="theme-color" content="#121212" />
            </head>
            <body>
                <a href="#main-content" className="skip-to-content">
                    Skip to content
                </a>
                <ScrollProgress />
                <Navigation />
                <main id="main-content">{children}</main>
                <Footer />
                <Toaster
                    position="bottom-right"
                    toastOptions={{
                        style: {
                            background: "var(--color-bg-card)",
                            border: "1px solid var(--color-border-card)",
                            color: "var(--color-text-primary)",
                            fontFamily: "var(--font-body)",
                        },
                    }}
                />
            </body>
        </html>
    );
}
