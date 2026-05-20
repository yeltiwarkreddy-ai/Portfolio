import type { Metadata } from "next";
import { Saira_Condensed, Cormorant_Garamond, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { FrapCTA } from "@/components/frap-cta";

const sairaCondensed = Saira_Condensed({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-display",
});
const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-serif",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "KHUSHAL REDDY — Creative Technologist & AI Creator",
  description: "Personal portfolio of Khushal Reddy. Computer Science Engineer bridging code, AI workflows, and digital storytelling.",
  keywords: ["Khushal Reddy", "AI Creator", "Digital Marketer", "Computer Science Engineering", "Portfolio"],
  authors: [{ name: "Khushal Reddy" }],
  openGraph: {
    title: "KHUSHAL REDDY — Creative Technologist & AI Creator",
    description: "CSE graduate bridging code, AI workflows, and digital storytelling to scale digital presence.",
    url: "https://khushalreddy.dev",
    siteName: "Khushal Reddy",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <body className={`${sairaCondensed.variable} ${cormorantGaramond.variable} ${jetbrainsMono.variable} font-serif antialiased bg-canvas text-body relative overflow-x-hidden`}>
        {children}
        <FrapCTA />
      </body>
    </html>
  );
}
