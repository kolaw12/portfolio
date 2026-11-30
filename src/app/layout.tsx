import type { Metadata } from "next";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: "Moses Kolawole | AI & ML Engineer, Full-Stack Developer",
  description:
    "Moses Kolawole is an AI & machine learning engineer and full-stack developer in Lagos building agentic AI, computer vision pipelines, and production web products.",
  keywords: [
    "Moses Kolawole",
    "Kolawole Jesutofunmi Moses",
    "ML Engineer",
    "AI Engineer",
    "Computer Vision",
    "Agentic AI",
    "RAG",
    "Full-Stack Developer",
    "PyTorch",
    "Next.js",
    "Lagos",
  ],
  authors: [{ name: "Moses Kolawole" }],
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Moses Kolawole | AI & ML Engineer, Full-Stack Developer",
    description:
      "AI & ML engineer and full-stack developer based in Lagos building agentic AI, computer vision, and production web products.",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Moses Kolawole | AI & ML Engineer, Full-Stack Developer",
    description:
      "AI & ML engineer and full-stack developer based in Lagos building agentic AI, computer vision, and production web products.",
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
        <meta name="theme-color" content="#0b0b0c" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#141313",
              border: "1px solid #f2efea24",
              color: "#f2efea",
              fontFamily: "var(--font)",
            },
          }}
        />
      </body>
    </html>
  );
}
