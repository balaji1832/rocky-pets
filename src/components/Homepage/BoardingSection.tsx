"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Sun } from "lucide-react";

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

const points = [
  "A pre-stay conversation about routines, preferences and care needs",
  "A comfort-led approach to rest, activity and familiar daily details",
  "Shorter and longer-stay enquiries, subject to confirmed availability",
];

export default function BoardingSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="boarding"
      className="
        relative isolate w-full overflow-hidden bg-cream
        border-b border-brand/[0.06]
        py-16 sm:py-20 lg:py-24
      "
    >
      <div className="mx-auto grid max-w-[1340px] items-center gap-10 px-6 sm:px-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:px-12">
        {/* LEFT IMAGE WITH FLOATING PILL */}
        <motion.div
          initial={{ opacity: 0, x: reduceMotion ? 0 : -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: easeOutExpo }}
          className="relative mx-auto w-full max-w-[600px] pb-4 lg:mx-0"
        >
          <div
            className="
              group relative h-[310px] w-full overflow-hidden
              rounded-tl-[44px] rounded-br-[44px] rounded-tr-2xl rounded-bl-2xl
              border border-brand/10 bg-sage-light
              shadow-[0_24px_60px_rgba(16,59,40,0.12)]
              sm:h-[380px] lg:h-[420px]
            "
          >
            <Image
              src="/images/rocky-hero.png"
              alt="Several dogs relaxing together in a peaceful garden setting"
              fill
              sizes="(max-width: 1023px) 92vw, 48vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.2, ease: easeOutExpo }}
            className="
              absolute bottom-0 left-4 z-10 inline-flex items-center gap-2
              rounded-full border border-brand/10 bg-white/95 px-4 py-2
              text-xs font-semibold text-brand
              shadow-[0_10px_28px_rgba(16,59,40,0.12)] backdrop-blur-md
              sm:left-6
            "
          >
            <Sun size={14} className="text-gold-dark" />
            <span>Unhurried garden mornings</span>
          </motion.div>
        </motion.div>

        {/* RIGHT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.08, ease: easeOutExpo }}
          className="mx-auto max-w-[560px] lg:mx-0"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
            Dog Boarding in Chennai
          </p>

          <h2 className="mt-2.5 font-heading text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-brand sm:text-4xl lg:text-[44px]">
            Calm, Home-Style Dog Boarding{" "}
            <span className="mt-1 block font-medium italic text-gold-dark">
              in Chennai.
            </span>
          </h2>

          <p className="mt-5 text-[14.5px] leading-[1.8] text-charcoal/80 sm:text-[15.5px]">
            Whether you are planning a weekend away or a longer trip, Rocky
            begins by understanding the routine and comfort cues that matter
            to your dog. Availability and individual requirements are confirmed
            during the booking conversation.
          </p>

          <ul className="mt-6 space-y-3">
            {points.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-[13.5px] leading-relaxed text-charcoal/85 sm:text-[14px]"
              >
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-sage-light text-brand">
                  <Check size={12} strokeWidth={2.4} />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Link
              href="/services/pet-boarding"
              className="
                group inline-flex items-center gap-3 rounded-full
                bg-brand px-7 py-3.5 text-[13px] font-semibold text-white
                shadow-[0_10px_28px_rgba(16,59,40,0.20)]
                transition-all duration-300
                hover:-translate-y-0.5 hover:bg-brand-dark
                sm:px-8 sm:py-4 sm:text-sm
              "
            >
              <span>Enquire About Boarding</span>
              <ArrowRight
                size={15}
                className="text-gold transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
