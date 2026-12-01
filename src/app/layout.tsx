import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoSansBengali = Noto_Sans_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bengali",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TenderLens BD — e-GP PPR-2008 Compliance & BOQ Audit",
  description:
    "Static Round 1 prototype for Bangladesh SME e-GP tender compliance auditing, PPR-2008 eligibility checks, and BOQ risk costing (Aethermind 2026 · Track 2.5 · UN SDG 9.3).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${notoSansBengali.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#F8F9FA] font-sans text-[#0F172A] antialiased selection:bg-[#064E3B] selection:text-white">
        {children}
      </body>
    </html>
  );
}
