import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Preloader from "@/components/ui/Preloader";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  title: "NoFakeDeal | Deal Intelligence Platform",
  description: "Real-time fake discount detector and confidence scoring engine.",
  openGraph: {
    title: "NoFakeDeal | Is this deal real?",
    description: "Analyze Amazon products in real-time to detect fake discounts and inflated prices.",
    type: "website",
    siteName: "NoFakeDeal",
  },
  twitter: {
    card: "summary_large_image",
    title: "NoFakeDeal | Deal Intelligence",
    description: "Real-time e-commerce forensics.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Preloader />
        <SmoothScroll>
          <div className="noise-overlay" />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
