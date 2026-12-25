import { Dog, House, Scissors, Waves } from "lucide-react";

export const services = {
  servicing: {
    label: "Pet Servicing",
    href: "/services/pet-servicing",
    enquiry: "/contact?service=servicing#booking-enquiry",
    icon: Scissors,
    description: "Gentle grooming and everyday coat care at your dog's pace.",
    image: "/images/services/grooming.webp",
    imageAlt: "An apricot poodle with a freshly brushed coat in soft window light",
    cta: "Enquire about grooming",
  },
  boarding: {
    label: "Pet Boarding",
    href: "/services/pet-boarding",
    enquiry: "/contact?service=boarding#booking-enquiry",
    icon: House,
    description: "A comfortable stay with familiar routines and time to settle.",
    image: "/images/services/boarding.webp",
    imageAlt: "Golden retriever resting its head on a linen cushion",
    cta: "Enquire about boarding",
  },
  training: {
    label: "Pet Training",
    href: "/services/pet-training",
    enquiry: "/contact?service=training#booking-enquiry",
    icon: Dog,
    description: "Build everyday skills and confidence, one small step at a time.",
    image: "/images/services/training.webp",
    imageAlt: "A dog sitting beside a trainer during a garden practice session",
    cta: "Enquire about training",
  },
  swimming: {
    label: "Pet Swimming",
    href: "/services/pet-swimming",
    enquiry: "/contact?service=swimming#booking-enquiry",
    icon: Waves,
    description: "An introduction to the water at a pace that suits your dog.",
    image: "/images/services/swimming.webp",
    imageAlt: "A yellow Labrador swimming through rippling blue-green water",
    cta: "Enquire about swimming",
  },
};

export type Service = (typeof services)[keyof typeof services];
export const serviceList = Object.values(services);
