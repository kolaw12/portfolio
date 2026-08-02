import type { Metadata } from "next";
import "./globals.css";
import { ThemeScript } from "@/components/theme/ThemeScript";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { NoiseOverlay } from "@/components/ui/NoiseOverlay";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { AIAgent } from "@/components/ui/AIAgent";
import { ParallaxBackground } from "@/components/ui/ParallaxBackground";
import { IntroPreloader } from "@/components/ui/IntroPreloader";
import { ParticleField } from "@/components/ui/ParticleField";
import { Toaster } from "sonner";

export const metadata: Metadata = {
    title: "Moses Kolawole | AI Engineer Portfolio",
    description:
        "Portfolio of Moses Kolawole — AI Engineer specializing in building intelligent systems, LLMs, and production-grade AI solutions. View projects, skills, and get in touch.",
    keywords: ["AI Engineer", "Machine Learning", "LLM", "Portfolio", "Moses Kolawole", "MK"],
    authors: [{ name: "Moses Kolawole" }],
    openGraph: {
        title: "Moses Kolawole | AI Engineer",
        description: "Building intelligent systems that ship, scale, and survive.",
        type: "website",
        locale: "en_US",
    },
    twitter: {
        card: "summary_large_image",
        title: "Moses Kolawole | AI Engineer",
        description: "Building intelligent systems that ship, scale, and survive.",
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
                <meta name="theme-color" content="#050505" />
                <link rel="icon" href="/favicon.ico" />
            </head>
            <body suppressHydrationWarning>
                <a href="#main-content" className="skip-to-content">
                    Skip to content
                </a>
                <ScrollProgress />
                <NoiseOverlay />
                <CursorGlow />
                <Navigation />
                <AIAgent />
                <ParallaxBackground />
                <IntroPreloader />
                <ParticleField />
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
