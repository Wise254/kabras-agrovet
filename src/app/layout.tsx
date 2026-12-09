import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import SmoothScroller from "@/components/SmoothScroller";
import Header from "@/components/Header";
import ChatWidget from "@/components/ChatWidget";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  title: "Kabras Agrovet SmartFarm",
  description: "Smarter Farming. Better Yields. Stronger Futures.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${manrope.variable} antialiased`}>
      <SmoothScroller>
          <Header />
          <main className="min-h-screen">
            {children}
          </main>
          <ChatWidget />
          <Footer /> 
        </SmoothScroller>
      </body>
    </html>
  );
}