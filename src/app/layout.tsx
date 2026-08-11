import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Buddha Audio — Global Buddhist Knowledge Platform",
  description:
    "Explore serene Buddhist audiobooks, Dhamma teachings, Sutta recitations, guided meditations, articles, and quotes.",
  keywords: [
    "Buddhist Audio",
    "Dhamma",
    "Suttas",
    "Meditation",
    "Audiobooks",
    "Buddhism",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-parchment text-charcoal font-sans">
        {children}
      </body>
    </html>
  );
}
