
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Playfair_Display, Montserrat } from "next/font/google";

import "./globals.css";

import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import RouteScrollReset from "@/components/Layout/RouteScrollReset";
import WhatsAppWidget from "@/components/Layout/WhatsAppWidget";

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
    default: "Rocky Pets | Boutique Dog Care in Chennai",
    template: "%s | Rocky Pets",
  },
  description:
    "Explore gentle grooming, home-style boarding, everyday dog training and pet swimming at Rocky Pets in Chennai.",
  keywords: [
    "Rocky Pets",
    "Dog Boarding in Chennai",
    "Pet Boarding Chennai",
    "Dog Grooming Chennai",
    "Pet Grooming Chennai",
    "Dog Care Chennai",
    "Home-Style Dog Boarding Chennai",
    "Pet Care Chennai",
  ],
  openGraph: {
    type: "website",
    title: "Rocky Pets | Boutique Dog Care in Chennai",
    description:
      "Explore gentle grooming, home-style boarding, everyday dog training and pet swimming at Rocky Pets in Chennai.",
  },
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
        <RouteScrollReset />
        <Header />

        {children}

        <Footer />
        <WhatsAppWidget />
      </body>
    </html>
  );
}
