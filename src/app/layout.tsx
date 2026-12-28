import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PERSONAL_INFO } from "@/data/portfolio";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${PERSONAL_INFO.name} — AI & ML Engineering Student`,
  description:
    "Personal portfolio of Adwaith Reddy Goguri, a second-year B.Tech Artificial Intelligence and Machine Learning student at Anurag University. Featuring CoverWise and BusinessBuddy, programming skills in Python and C, and AI-assisted development.",
  keywords: [
    "Adwaith Reddy Goguri",
    "Anurag University",
    "AI and ML Student",
    "CoverWise",
    "BusinessBuddy",
    "Python",
    "C",
    "AI-Assisted Development",
    "Portfolio",
  ],
  authors: [{ name: PERSONAL_INFO.name }],
  openGraph: {
    title: `${PERSONAL_INFO.name} — Portfolio`,
    description:
      "Second-year B.Tech AI & ML student at Anurag University. Featuring CoverWise and BusinessBuddy.",
    type: "website",
    locale: "en_IN",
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
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-bg-primary font-sans text-text-primary antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-bg-primary"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}

