
import type { Metadata } from "next";
import { Figtree, Source_Serif_4 } from "next/font/google";

import Navbar from "@/components/layout/Navbar";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import Footer from "@/components/footer/Footer";

import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
});

export const metadata: Metadata = {
  title: "Kulungile – It Is Well Dietitians",
  description: "Evidence-based nutrition care for a healthier you.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${figtree.variable} ${sourceSerif.variable}`}>
      <body>
        <Navbar />

        <main>{children}</main>

        <WhatsAppButton />

        <Footer />
      </body>
    </html>
  );
}
