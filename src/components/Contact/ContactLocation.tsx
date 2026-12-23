"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Building2, MapPin } from "lucide-react";

const mapEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.1490425013817!2d80.17721647792914!3d12.898136254949913!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525f603a4ee283%3A0x1a374a2992c32c4d!2sLuxury%20Paws%20-%20Puppies%20%26%20Dogs%20Sales!5e0!3m2!1sen!2sin!4v1798042290002!5m2!1sen!2sin";

const directionsUrl = "https://maps.app.goo.gl/h6nd1MZsfZAVx6hv6";
const easeOut = [0.22, 1, 0.36, 1] as const;

export default function ContactLocation() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="visit-rocky" className="scroll-mt-28 bg-white px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, x: reduceMotion ? 0 : -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: easeOut }}
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-dark">Visit Rocky</p>
          <h2 className="mt-3 font-heading text-[38px] font-bold leading-tight tracking-[-0.035em] text-brand sm:text-[50px]">
            Find Rocky <span className="font-medium italic text-gold-dark">in Chennai.</span>
          </h2>
          <p className="mt-4 text-[13px] leading-[1.8] text-charcoal/70 sm:text-[14px]">
            Review the supplied location map and use the directions link when
            planning your journey. Please confirm the map pin before travelling.
          </p>

          <dl className="mt-7 divide-y divide-brand/10 border-y border-brand/10">
            <div className="flex gap-3 py-4">
              <Building2 size={16} className="mt-0.5 shrink-0 text-gold-dark" />
              <div><dt className="text-[9px] uppercase tracking-wider text-charcoal/55">Business Name</dt><dd className="mt-1 text-[12px] font-semibold text-brand">Rocky Dog Boarding &amp; Grooming</dd></div>
            </div>
            <div className="flex gap-3 py-4">
              <MapPin size={16} className="mt-0.5 shrink-0 text-gold-dark" />
              <div><dt className="text-[9px] uppercase tracking-wider text-charcoal/55">Location</dt><dd className="mt-1 text-[12px] font-semibold text-brand">Chennai, Tamil Nadu</dd></div>
            </div>
          </dl>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="group mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-[11px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-brand-dark"
          >
            Get Directions
            <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <p className="mt-3 max-w-sm text-[10px] leading-relaxed text-charcoal/55">
            The exact address and Google business listing require client confirmation before launch.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 24, scale: reduceMotion ? 1 : 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.08, ease: easeOut }}
          className="overflow-hidden rounded-[28px] border border-gold/55 bg-cream p-2 shadow-[0_20px_55px_rgba(16,59,40,0.08)]"
        >
          <iframe
            src={mapEmbedUrl}
            title="Google Maps location supplied for the Rocky Pets website"
            width="600"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="h-[390px] w-full rounded-[21px] sm:h-[470px]"
          />
        </motion.div>
      </div>
    </section>
  );
}
