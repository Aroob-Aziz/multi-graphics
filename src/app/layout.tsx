import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Waseem Multi Graphics | Printing, Signage, CNC and Fabrication",
    template: "%s | Waseem Multi Graphics",
  },
  description:
    "Waseem Multi Graphics provides Panaflex printing, screen printing, signage, CNC woodwork, metal fabrication, etching, reflective signs, shields, T-shirt printing and customized creative solutions.",
  keywords: [
    "printing", "signage", "CNC woodwork", "metal fabrication", "Panaflex printing",
    "screen printing", "reflective signage", "etching", "engraving", "Daharki", "Pakistan",
  ],
  openGraph: {
    title: "Waseem Multi Graphics | Printing, Signage, CNC and Fabrication",
    description:
      "Complete printing, signage, CNC, fabrication and creative solutions under one roof.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <TopBar />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
