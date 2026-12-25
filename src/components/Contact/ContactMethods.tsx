"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CalendarDays, House, MapPin, MessageCircle, Phone, Scissors } from "lucide-react";
import { contactNumber, phoneHref, whatsappHref } from "@/lib/contact";

const methods = [
  {
    label: "Booking Enquiry",
    title: "Share Their Details",
    description: "Tell us about your dog, preferred dates and the service you need.",
    action: "Start an Enquiry",
    href: "#booking-enquiry",
    icon: CalendarDays,
  },
  {
    label: "Dog Boarding",
    title: "Plan a Stay",
    description: "Learn about Rocky's home-style approach before requesting availability.",
    action: "Explore Boarding",
    href: "/services/pet-boarding",
    icon: House,
  },
  {
    label: "Pet Servicing",
    title: "Plan Their Groom",
    description: "Consider your dog's coat, temperament and preferred appointment date.",
    action: "Explore Grooming",
    href: "/services/pet-servicing",
    icon: Scissors,
  },
  {
    label: "Visit Rocky",
    title: "Chennai, Tamil Nadu",
    description: "Discover our pet care space in Chennai. Contact us to enquire about arranging a visit.",
    action: "View Location Details",
    href: "#visit-rocky",
    icon: MapPin,
  },
];

const easeOut = [0.22, 1, 0.36, 1] as const;

export default function ContactMethods() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1240px]">
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: easeOut }}
          className="max-w-3xl"
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-dark">Get in Touch</p>
          <h2 className="mt-3 font-heading text-[36px] font-bold leading-tight tracking-[-0.035em] text-brand sm:text-[50px]">
            We&apos;re Happy <span className="font-medium italic text-gold-dark">to Hear From You.</span>
          </h2>
          <p className="mt-3 max-w-2xl text-[13px] leading-[1.8] text-charcoal/70 sm:text-[14px]">
            Call or message us about availability, visits and the care your dog needs.
          </p>
          <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold">
            <a href={phoneHref} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand px-5 text-white hover:bg-brand-dark">
              <Phone size={16} aria-hidden="true" />
              {contactNumber}
            </a>
            <a href={whatsappHref} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-brand/20 px-5 text-brand hover:bg-sage-light">
              <MessageCircle size={16} aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>
        </motion.div>

        <div className="mt-9 grid border-y border-brand/10 sm:grid-cols-2 lg:grid-cols-4">
          {methods.map(({ label, title, description, action, href, icon: Icon }, index) => (
            <motion.article
              key={label}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: easeOut }}
              className="group border-b border-brand/10 px-1 py-7 sm:px-6 sm:[&:nth-child(odd)]:border-r lg:border-b-0 lg:border-r lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
            >
              <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-gold-dark">
                <Icon size={13} strokeWidth={1.7} />
                {label}
              </div>
              <h3 className="mt-3 break-words font-heading text-[20px] font-bold leading-tight text-brand">{title}</h3>
              <p className="mt-2 min-h-[62px] text-[11px] leading-[1.65] text-charcoal/65">{description}</p>
              <a href={href} className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-bold text-brand hover:text-gold-dark">
                {action}
                <ArrowRight size={11} className="transition-transform group-hover:translate-x-1" />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
