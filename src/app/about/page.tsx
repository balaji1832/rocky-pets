import type { Metadata } from "next";

import AboutFaq from "@/components/About/AboutFaq";
import AboutHero from "@/components/About/AboutHero";
import AboutPurpose from "@/components/About/AboutPurpose";
import AboutServices from "@/components/About/AboutServices";
import AboutStory from "@/components/About/AboutStory";
import ContactSection from "@/components/Homepage/ContactSection";

export const metadata: Metadata = {
  title: "About Our Dog Boarding & Grooming",
  description:
    "Learn about Rocky's thoughtful approach to dog boarding and pet grooming in Chennai, with care shaped around comfort, routine and individuality.",
  keywords: [
    "About Rocky Pets Chennai",
    "Home Style Dog Boarding Chennai",
    "Personalised Pet Care Chennai",
    "Gentle Dog Grooming Chennai",
    "Dog Boarding Philosophy",
  ],
  openGraph: {
    title: "About Rocky | Dog Boarding & Grooming in Chennai",
    description:
      "Learn about Rocky's thoughtful approach to dog boarding and pet grooming in Chennai, with care shaped around comfort, routine and individuality.",
  },
};

export default function AboutPage() {
  return (
    <main className="w-full flex-1">
      <AboutHero />
      <AboutStory />
      <AboutServices />
      <AboutPurpose />
      <AboutFaq />
      <ContactSection />
    </main>
  );
}
