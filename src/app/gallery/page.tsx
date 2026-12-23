import type { Metadata } from "next";

import GalleryExperience from "@/components/Gallery/GalleryExperience";
import GalleryHero from "@/components/Gallery/GalleryHero";

export const metadata: Metadata = {
  title: "Dog Boarding & Grooming Gallery",
  description:
    "Explore a visual introduction to Rocky Pets in Chennai, featuring dog boarding, pet grooming, playful moments and restful stays.",
  keywords: [
    "Rocky Pets Chennai Gallery",
    "Dog Boarding Chennai Photos",
    "Pet Grooming Chennai Gallery",
    "Pet Resort Chennai Photos",
  ],
  openGraph: {
    title: "Rocky Gallery | Dog Boarding & Grooming in Chennai",
    description:
      "Explore a visual introduction to Rocky Pets in Chennai, featuring dog boarding, pet grooming, playful moments and restful stays.",
  },
};

export default function GalleryPage() {
  return (
    <main className="w-full flex-1">
      <GalleryHero />
      <GalleryExperience />
    </main>
  );
}
