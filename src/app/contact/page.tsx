import type { Metadata } from "next";

import BookingEnquiry from "@/components/Contact/BookingEnquiry";
import ContactFaq from "@/components/Contact/ContactFaq";
import ContactHero from "@/components/Contact/ContactHero";
import ContactLocation from "@/components/Contact/ContactLocation";
import ContactMethods from "@/components/Contact/ContactMethods";

export const metadata: Metadata = {
  title: "Dog Boarding & Grooming Enquiries",
  description:
    "Send Rocky Pets a dog boarding or pet grooming enquiry in Chennai. Share your preferred dates and your dog's care needs with our team.",
  keywords: [
    "Contact Rocky Pets Chennai",
    "Book Dog Boarding Chennai",
    "Pet Grooming Appointment Chennai",
    "Dog Boarding Enquiry Chennai",
    "Pet Care Centre Chennai Location",
  ],
  openGraph: {
    title: "Contact Rocky | Dog Boarding & Grooming Enquiries",
    description:
      "Send Rocky Pets a dog boarding or pet grooming enquiry in Chennai. Share your preferred dates and your dog's care needs with our team.",
  },
};

export default function ContactPage() {
  return (
    <main className="w-full flex-1">
      <ContactHero />
      <ContactMethods />
      <BookingEnquiry />
      <ContactLocation />
      <ContactFaq />
    </main>
  );
}
