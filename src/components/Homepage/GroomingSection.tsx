"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

const groomingRituals = [
  {
    title: "Bath & Blow-Dry",
    description:
      "Ask about bathing and drying options suited to your dog's coat and comfort.",
  },
  {
    title: "Full Coat Styling",
    description:
      "Discuss brushing, trimming and coat-care needs before choosing an appointment.",
  },
];

export default function GroomingSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="grooming"
      className="
        relative isolate w-full overflow-hidden bg-white
        py-16 sm:py-20 lg:py-24
      "
    >
      <div className="mx-auto grid max-w-[1340px] items-center gap-12 px-6 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-12">
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: easeOutExpo }}
          className="mx-auto max-w-[580px] lg:mx-0"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
            Gentle Pet Grooming in Chennai
          </p>

          <h2 className="mt-2.5 font-heading text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-brand sm:text-4xl lg:text-[44px]">
            Healthy Coats.{" "}
            <span className="font-medium italic text-gold-dark">
              Comfortable Dogs.
            </span>
          </h2>

          <p className="mt-5 text-[14.5px] leading-[1.8] text-charcoal/80 sm:text-[15.5px]">
            Every coat and temperament is different. Tell us about your dog,
            the grooming support you are looking for and any sensitivities we
            should understand before confirming an appointment.
          </p>

          {/* 2-CARD MINI GRID */}
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {groomingRituals.map(({ title, description }) => (
              <div
                key={title}
                className="
                  rounded-2xl border border-brand/[0.08] bg-cream/70 p-5
                  transition-all duration-300
                  hover:-translate-y-0.5 hover:border-gold/45 hover:bg-cream
                "
              >
                <h3 className="font-heading text-lg font-bold text-brand">
                  {title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-charcoal/75">
                  {description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link
              href="/services/pet-servicing"
              className="
                group inline-flex items-center gap-3 rounded-full
                bg-gold px-7 py-3.5 text-[13px] font-semibold text-brand-dark
                shadow-[0_10px_28px_rgba(176,138,69,0.25)]
                transition-all duration-300
                hover:-translate-y-0.5 hover:bg-[#c39c52]
                sm:px-8 sm:py-4 sm:text-sm
              "
            >
              <span>Enquire About Grooming</span>
              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </motion.div>

        {/* RIGHT ARCH IMAGE */}
        <motion.div
          initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.95, y: reduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.1, ease: easeOutExpo }}
          className="relative mx-auto w-full max-w-[440px] lg:max-w-[470px]"
        >
          <div
            className="
              group relative h-[380px] w-full overflow-hidden
              rounded-t-[999px] rounded-b-xl
              border border-gold/45 bg-cream p-1.5
              shadow-[0_26px_65px_rgba(16,59,40,0.12)]
              sm:h-[440px] lg:h-[480px]
            "
          >
            <div className="relative h-full w-full overflow-hidden rounded-t-[999px] rounded-b-lg">
              <Image
                src="/images/rocky-home-grooming-spaniel.webp"
                alt="A freshly groomed English cocker spaniel sitting on a cream towel in a sunlit studio"
                fill
                sizes="(max-width: 1023px) 88vw, 38vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>

          {/* BOTTOM-RIGHT SPARKLE BADGE */}
          <motion.div
            aria-hidden="true"
            animate={reduceMotion ? {} : { y: [0, -6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="
              absolute -bottom-3 right-3 z-20 grid size-11 place-items-center
              rounded-full border border-gold/45 bg-cream text-gold-dark
              shadow-[0_10px_24px_rgba(16,59,40,0.12)]
              sm:right-4 sm:size-12
            "
          >
            <Sparkles size={18} strokeWidth={1.7} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
