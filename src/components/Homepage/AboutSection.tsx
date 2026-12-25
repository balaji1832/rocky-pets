"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, PawPrint, Sparkles } from "lucide-react";

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

export default function AboutSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="
        relative isolate w-full overflow-hidden bg-cream
        border-t border-brand/[0.06]
        py-16 sm:py-20 lg:py-28
      "
    >
      <div className="mx-auto grid max-w-[1340px] items-center gap-12 px-6 sm:px-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16 lg:px-12">
        {/* =========================================
            LEFT ARCH + OVERLAPPING CIRCLE VISUAL
        ========================================= */}

        <motion.div
          initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.96, y: reduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: easeOutExpo }}
          className="relative mx-auto w-full max-w-[460px] pb-6 pr-4 sm:max-w-[500px] sm:pb-8 sm:pr-8 lg:mx-0"
        >
          {/* MAIN ARCH PHOTO */}
          <div
            className="
              group relative h-[350px] w-full overflow-hidden
              rounded-t-[999px] rounded-b-xl
              border border-gold/45 bg-sage-light p-1.5
              shadow-[0_24px_60px_rgba(16,59,40,0.10)]
              sm:h-[420px] lg:h-[450px]
            "
          >
            <div className="relative h-full w-full overflow-hidden rounded-t-[999px] rounded-b-lg">
              <Image
                src="/images/rocky-about-chennai-care-v2.webp"
                alt="Illustrative portrait of a South Indian man in a sage kurta comforting a golden retriever in a Chennai courtyard"
                fill
                sizes="(max-width: 1023px) 90vw, 40vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </div>

          {/* FLOATING PAW BADGE (TOP-RIGHT OF ARCH) */}
          <motion.div
            aria-hidden="true"
            animate={
              reduceMotion
                ? {}
                : { y: [0, -6, 0] }
            }
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="
              absolute right-0 top-[14%] z-20
              grid size-11 place-items-center rounded-full
              border border-gold/40 bg-white text-brand
              shadow-[0_10px_25px_rgba(16,59,40,0.10)]
              sm:right-2 sm:size-12
            "
          >
            <PawPrint size={18} strokeWidth={1.7} className="text-gold-dark" />
          </motion.div>

          {/* OVERLAPPING CIRCULAR INSET PHOTO */}
          <motion.div
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.85, y: reduceMotion ? 0 : 18 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.18, ease: easeOutExpo }}
            className="
              group absolute -bottom-1 right-0 z-20
              size-40 overflow-hidden rounded-full
              border-[5px] border-white bg-sage-light
              shadow-[0_20px_45px_rgba(16,59,40,0.18)]
              sm:size-48 lg:size-52
            "
          >
            <Image
              src="/images/rocky-about-chennai-dogs.webp"
              alt="Illustrative portrait of an Indian indie dog and a Shih Tzu resting together on a veranda"
              fill
              sizes="(min-width: 1024px) 198px, (min-width: 640px) 182px, 150px"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </motion.div>
        </motion.div>

        {/* =========================================
            RIGHT EDITORIAL CONTENT
        ========================================= */}

        <div className="mx-auto max-w-[560px] lg:mx-0">
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: easeOutExpo }}
            className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark"
          >
            <Sparkles size={14} strokeWidth={1.8} className="text-gold" />
            <span>Comfort-First Pet Care</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: 0.08, ease: easeOutExpo }}
            className="
              mt-3 font-heading text-3xl font-bold leading-[1.1]
              tracking-[-0.03em] text-brand
              sm:text-4xl lg:text-[46px]
            "
          >
            A Familiar Feeling,{" "}
            <span className="font-medium italic text-gold-dark">Even Away From Home.</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: 0.16, ease: easeOutExpo }}
            className="mt-5 space-y-4 text-[14.5px] leading-[1.85] text-charcoal/80 sm:text-[15.5px]"
          >
            <p>
              Rocky was created for Chennai pet parents who want care that feels
              personal. Before a boarding stay or grooming appointment, the
              details that make your dog an individual deserve to be understood.
            </p>
            <p>
              From familiar routines to a gentler pace, our approach to dog
              boarding and pet grooming begins with comfort, clear conversation
              and thoughtful attention.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.24, ease: easeOutExpo }}
            className="mt-7"
          >
            <Link
              href="/about"
              className="
                group relative inline-flex items-center gap-2.5
                pb-1.5 text-sm font-semibold text-brand
                transition-colors duration-200 hover:text-gold-dark
              "
            >
              <span>About Rocky</span>
              <ArrowRight
                size={15}
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
              <span
                className="
                  absolute bottom-0 left-0 h-[1.5px] w-full
                  bg-gold/70 transition-all duration-300
                  group-hover:bg-brand
                "
              />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
