import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-parchment text-charcoal font-sans">
        {children}
      </body>
    </html>
  );
}
