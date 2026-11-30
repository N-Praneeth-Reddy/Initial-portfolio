import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Praneeth N | AI/ML Engineer",
  description:
    "AI/ML Engineer specializing in agentic AI, LLM-driven workflows, RAG pipelines, and scalable backend systems. Building intelligent, production-grade AI systems.",
  keywords: [
    "AI Engineer",
    "ML Engineer",
    "LangChain",
    "LangGraph",
    "RAG",
    "Agentic AI",
    "FastAPI",
    "Python",
    "Machine Learning",
    "Praneeth",
  ],
  authors: [{ name: "Praneeth N" }],
  creator: "Praneeth N",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://praneeth.dev",
    title: "Praneeth N | AI/ML Engineer",
    description:
      "AI/ML Engineer specializing in agentic AI, LLM-driven workflows, and production-grade ML systems.",
    siteName: "Praneeth N Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Praneeth N | AI/ML Engineer",
    description:
      "AI/ML Engineer specializing in agentic AI, LLM-driven workflows, and production-grade ML systems.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className="antialiased"
        suppressHydrationWarning
      >
          <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[1000] focus:bg-[var(--color-background)] focus:p-3">
            Skip to content
          </a>
          <Navbar />
          <main id="main-content" tabIndex={-1}>{children}</main>
          <Footer />
      </body>
    </html>
  );
}
