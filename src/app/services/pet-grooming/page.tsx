import type { Metadata } from "next";
import ServiceDetail from "@/components/Services/ServiceDetail";

export const metadata: Metadata = {
  title: "Pet Grooming in Chennai | Rocky",
  description: "Patient, one-on-one dog grooming in a calm Chennai studio.",
};

export default function PetGroomingPage() {
  return (
    <ServiceDetail
      eyebrow="Pet grooming studio"
      title="Fresh Looks."
      accent="Happy Tails."
      description="An unhurried grooming experience with gentle coat-friendly products, patient hands and plenty of reassurance."
      image="/images/rocky-grooming.png"
      imageAlt="Freshly groomed apricot poodle"
      features={[
        "Warm bath and gentle coat cleanse",
        "Calm towel and low-stress air drying",
        "Breed-friendly styling and de-shedding",
        "Nail care, ear cleaning and sanitary trims",
      ]}
    />
  );
}
