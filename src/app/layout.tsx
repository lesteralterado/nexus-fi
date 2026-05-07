import type { Metadata } from "next";
import { Syne, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "NexusFi | AI-Powered Financial Technology",
  description: "We build AI-powered financial software that automates capital, scales investments, and connects your money to the future.",
  keywords: ["fintech", "AI", "financial technology", "investment", "payments"],
  openGraph: {
    title: "NexusFi | The Intelligence Behind Smarter Money",
    description: "AI-powered financial software that automates capital, scales investments, and connects your money to the future.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${syne.variable} ${dmSans.variable} ${jetbrainsMono.variable} font-body bg-void text-primary antialiased`}
      >
        {children}
      </body>
    </html>
  );
}