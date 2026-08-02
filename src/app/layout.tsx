import type { Metadata } from "next";
import "./globals.css";
import { ThemeScript } from "@/components/theme/ThemeScript";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { NoiseOverlay } from "@/components/ui/NoiseOverlay";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { ParallaxBackground } from "@/components/ui/ParallaxBackground";
import { Toaster } from "sonner";

export const metadata: Metadata = {
    title: "Moses Kolawole | ML Engineer Portfolio",
    description:
        "Portfolio of Moses Kolawole — ML Engineer specializing in computer vision, building and shipping production machine learning systems. View projects, skills, and get in touch.",
    keywords: ["ML Engineer", "Computer Vision", "Machine Learning", "MLOps", "Portfolio", "Moses Kolawole", "MK"],
    authors: [{ name: "Moses Kolawole" }],
    openGraph: {
        title: "Moses Kolawole | ML Engineer",
        description: "ML Engineer specializing in computer vision — building systems that ship, scale, and survive.",
        type: "website",
        locale: "en_US",
    },
    twitter: {
        card: "summary_large_image",
        title: "Moses Kolawole | ML Engineer",
        description: "ML Engineer specializing in computer vision — building systems that ship, scale, and survive.",
    },
    robots: { index: true, follow: true },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <ThemeScript />
                <link rel="manifest" href="/manifest.json" />
                <meta name="theme-color" content="#121212" />
                <link rel="icon" href="/favicon.ico" />
            </head>
            <body suppressHydrationWarning>
                <a href="#main-content" className="skip-to-content">
                    Skip to content
                </a>
                <ScrollProgress />
                <NoiseOverlay />
                <Navigation />
                <ParallaxBackground />
                <main id="main-content">{children}</main>
                <Footer />
                <Toaster
                    position="bottom-right"
                    toastOptions={{
                        style: {
                            background: "var(--color-bg-elevated)",
                            border: "1px solid var(--color-border)",
                            color: "var(--color-text-primary)",
                            fontFamily: "var(--font-body)",
                        },
                    }}
                />
            </body>
        </html>
    );
}
