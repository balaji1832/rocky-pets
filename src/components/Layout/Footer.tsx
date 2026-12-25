"use client";

import Image from "next/image";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUp,
  CalendarCheck,
  Heart,
  MapPin,
  MessageCircle,
  PawPrint,
  Phone,
} from "lucide-react";
import { serviceList } from "@/components/Services/services";
import { contactNumber, phoneHref, whatsappHref } from "@/lib/contact";

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

const serviceLinks = [
  ...serviceList,
  { label: "Explore All Services", href: "/#services" },
];

export default function Footer() {
  const reduceMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer className="relative isolate w-full overflow-hidden bg-brand-dark text-white">
      {/* AMBIENT BACKGROUND GLOWS */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-16 size-[420px] rounded-full bg-brand/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 size-[360px] rounded-full bg-gold/[0.08] blur-3xl"
      />

      {/* =========================================
          MAIN FOOTER COLUMNS
      ========================================= */}

      <div className="relative z-10 mx-auto max-w-[1340px] px-5 pb-10 pt-14 sm:px-8 sm:pt-16 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.9fr_1fr] lg:gap-12">
          {/* BRAND COLUMN */}
          <div className="flex flex-col items-start">
            <Link
              href="/"
              aria-label="Rocky Pets Home"
              className="group inline-flex items-center rounded-2xl bg-white/95 px-4 py-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition-transform duration-300 hover:scale-[1.02]"
            >
              <Image
                src="/icons/logo-transparent.png"
                alt="Rocky Dog Boarding and Grooming Chennai"
                width={120}
                height={74}
                className="h-11 w-auto object-contain"
              />
            </Link>

            <h3 className="mt-6 font-heading text-2xl font-medium italic text-[#e6c984]">
              A Home Away From Home.
            </h3>

            <p className="mt-3 max-w-sm text-[13.5px] leading-[1.8] text-white/70">
              Thoughtful dog boarding and gentle pet grooming in Chennai,
              shaped around comfort, familiar routines and individual needs.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.06] px-3.5 py-1.5 text-[11px] font-medium text-white/85">
                <MapPin size={13} className="text-gold" />
                Chennai, Tamil Nadu
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.06] px-3.5 py-1.5 text-[11px] font-medium text-white/85">
                <PawPrint size={13} className="text-sage" />
                Boarding &amp; Grooming
              </span>
            </div>
          </div>

          {/* EXPLORE LINKS */}
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e6c984]">
              Explore
            </h4>
            <ul className="mt-5 flex flex-col gap-3">
              {exploreLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group inline-flex items-center gap-2 text-[13.5px] font-medium text-white/75 transition-colors duration-200 hover:text-white"
                  >
                    <span className="h-px w-0 bg-gold transition-all duration-300 group-hover:w-3.5" />
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* SERVICES LINKS */}
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e6c984]">
              Services
            </h4>
            <ul className="mt-5 flex flex-col gap-3">
              {serviceLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group inline-flex items-center gap-2 text-[13.5px] font-medium text-white/75 transition-colors duration-200 hover:text-white"
                  >
                    <span className="h-px w-0 bg-gold transition-all duration-300 group-hover:w-3.5" />
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* VISIT & BOOKING CARD */}
          <div className="flex flex-col justify-between rounded-[24px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm sm:p-6">
            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e6c984]">
                Visit &amp; Enquiries
              </h4>
              <p className="mt-3 text-[13px] leading-relaxed text-white/70">
                Tell us about your dog, the care you need and your preferred
                dates. We&apos;ll help you take the next step.
              </p>
            </div>

            <div className="mt-5 flex flex-col gap-2.5">
              <a href={phoneHref} className="inline-flex items-center gap-2 py-1 text-sm text-white/90 hover:text-white">
                <Phone size={15} className="text-gold" aria-hidden="true" />
                {contactNumber}
              </a>
              <a href={whatsappHref} className="inline-flex items-center gap-2 py-1 text-sm text-white/90 hover:text-white">
                <MessageCircle size={15} className="text-gold" aria-hidden="true" />
                Chat on WhatsApp
              </a>
              <Link
                href="/contact"
                className="
                  group inline-flex items-center justify-between
                  rounded-2xl border border-gold/30 bg-gold/12 px-4 py-3
                  text-[13px] font-semibold text-[#e6c984]
                  transition-all duration-200 hover:bg-gold hover:text-brand-dark
                "
              >
                <span className="inline-flex items-center gap-2">
                  <CalendarCheck size={15} />
                  Send an Enquiry
                </span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* =========================================
            BOTTOM BAR
        ========================================= */}

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/55 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span>&copy; 2026 Rocky Pets</span>
            <span aria-hidden="true" className="text-white/25">
              &bull;
            </span>
            <span className="inline-flex items-center gap-1.5">
              Crafted with <Heart size={12} className="text-gold" /> in Chennai
            </span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="
              group inline-flex items-center gap-2 rounded-full
              border border-white/12 bg-white/[0.05] px-4 py-2
              text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80
              transition-all duration-200 hover:border-gold/50 hover:text-white
            "
          >
            <span>Back to top</span>
            <ArrowUp
              size={13}
              className="text-gold transition-transform duration-200 group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
