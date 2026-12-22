
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Playfair_Display, Montserrat } from "next/font/google";

import "./globals.css";

import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-rocky-heading",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-rocky-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Rocky | Dog Boarding & Grooming in Chennai",
    template: "%s | Rocky Pets",
  },
  description:
    "Discover Rocky, a home away from home for your furry friend. Thoughtful dog boarding and gentle pet grooming in Chennai.",
  keywords: [
    "Rocky Pets",
    "Dog Boarding in Chennai",
    "Pet Boarding Chennai",
    "Dog Grooming Chennai",
    "Pet Grooming Chennai",
    "Dog Care Chennai",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${montserrat.variable} min-h-screen flex flex-col bg-cream font-sans text-charcoal antialiased`}
      >
        <Header />

        {children}

        <Footer />
      </body>
    </html>
  );
}
