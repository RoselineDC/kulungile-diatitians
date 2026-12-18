import type { Metadata } from "next";
import { Figtree, Source_Serif_4 } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import "./globals.css";
import HeroCarousel from "@/components/layout/HeroCarousel";
import ServicesSection from "@/components/layout/ServicesSection";
import PathToBetterHealth from "@/components/layout/PathToBetterHealth";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });
const sourceSerif = Source_Serif_4({ subsets: ["latin"], variable: "--font-source-serif" });

export const metadata: Metadata = {
  title: "Kulungile Dietitians",
  description: "Evidence-based nutrition care",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${figtree.variable} ${sourceSerif.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        
        <HeroCarousel />
        <WhatsAppButton />
        <ServicesSection />
        <PathToBetterHealth />
      </body>
    </html>
  );
}