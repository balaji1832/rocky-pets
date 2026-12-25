import type { Metadata } from "next";
import { Suspense } from "react";
import { services } from "@/components/Services/services";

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

async function SelectedBookingEnquiry({ searchParams }: Pick<PageProps<"/contact">, "searchParams">) {
  const { service } = await searchParams;
  const selected = Object.entries(services).find(([key]) => key === service)?.[1];

  return <BookingEnquiry selectedService={selected?.label} />;
}

export default function ContactPage({ searchParams }: PageProps<"/contact">) {
  return (
    <main className="w-full flex-1">
      <ContactHero />
      <ContactMethods />
      <Suspense fallback={<BookingEnquiry />}>
        <SelectedBookingEnquiry searchParams={searchParams} />
      </Suspense>
      <ContactLocation />
      <ContactFaq />
    </main>
  );
}
