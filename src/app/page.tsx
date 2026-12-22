import HeroSection from "@/components/Homepage/HeroSection";
import AboutSection from "@/components/Homepage/AboutSection";
import ServicesSection from "@/components/Homepage/ServicesSection";
import ApproachSection from "@/components/Homepage/ApproachSection";
import BoardingSection from "@/components/Homepage/BoardingSection";
import GroomingSection from "@/components/Homepage/GroomingSection";
import GallerySection from "@/components/Homepage/GallerySection";
import TestimonialsSection from "@/components/Homepage/TestimonialsSection";
import ContactSection from "@/components/Homepage/ContactSection";

export default function HomePage() {
  return (
    <main className="flex-1 w-full">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ApproachSection />
      <BoardingSection />
      <GroomingSection />
      <GallerySection />
      <TestimonialsSection />
      <ContactSection />
    </main>
  );
}
