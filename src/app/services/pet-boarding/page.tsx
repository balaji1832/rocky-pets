import type { Metadata } from "next";
import ServiceDetail from "@/components/Services/ServiceDetail";

export const metadata: Metadata = {
  title: "Pet Boarding in Chennai | Rocky",
  description: "Calm, home-like dog boarding with attentive care in Chennai.",
};

export default function PetBoardingPage() {
  return (
    <ServiceDetail
      eyebrow="Pet boarding in Chennai"
      title="Their Little Home"
      accent="While You're Away."
      description="A peaceful, home-like stay shaped around your dog's familiar meals, routines, rest and play."
      image="/images/rocky-care.png"
      imageAlt="A golden retriever receiving calm individual care"
      features={[
        "Comfortable indoor suites with natural light and soft bedding",
        "Meals served to your dog's regular home schedule",
        "Supervised play matched by temperament and size",
        "Warm photo and message updates throughout the stay",
      ]}
    />
  );
}
