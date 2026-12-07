import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { SITE_META } from "@/data/portfolio";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_META.url),
  title: {
    default: `${SITE_META.name} — AI Systems & Backend Engineer`,
    template: `%s | ${SITE_META.name}`,
  },
  description: SITE_META.description,
  keywords: [
    "Sathwik Kumar Kolli",
    "AI Engineer",
    "Agentic AI Systems",
    "LLM Engineering",
    "LangGraph",
    "Microsoft Agent Framework",
    "FastAPI",
    "RAG",
    "Backend Engineer",
    "Distributed Systems",
  ],
  authors: [{ name: SITE_META.name, url: "https://github.com/kollisathwikkumar" }],
  creator: SITE_META.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    title: `${SITE_META.name} — ${SITE_META.role}`,
    description: SITE_META.description,
    siteName: `${SITE_META.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_META.name} — AI Systems Engineer`,
    description: SITE_META.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full`}
    >
      <body className="min-h-full bg-white text-[#141414] flex flex-col antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-md focus:bg-white focus:text-[#141414] focus:border focus:border-neutral-300 focus:text-sm"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
