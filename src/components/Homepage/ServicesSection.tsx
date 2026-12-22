"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Dog,
  Heart,
  House,
  PawPrint,
  Scissors,
  Sparkles,
  Waves,
} from "lucide-react";

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

const bestInServices = [
  {
    label: "Pet Servicing",
    tagline: "Daily wellness & hygiene",
    href: "/services/pet-servicing",
    icon: PawPrint,
  },
  {
    label: "Pet Boarding",
    tagline: "Cosy, cage-free suites",
    href: "/services/pet-boarding",
    icon: House,
  },
  {
    label: "Pet Grooming",
    tagline: "Gentle spa & coat care",
    href: "/services/pet-grooming",
    icon: Scissors,
  },
  {
    label: "Pet Training",
    tagline: "Positive daily guidance",
    href: "/services/pet-training",
    icon: Dog,
  },
  {
    label: "Pet Swimming",
    tagline: "Guided pool fitness",
    href: "/services/pet-swimming",
    icon: Waves,
  },
];

const relyReasons = [
  {
    title: "We love dogs",
    description:
      "Every guest is treated like family, with patient companionship and genuine warmth.",
  },
  {
    title: "Peace of mind",
    description:
      "Calm daily routines, attentive supervision, and regular updates while you're away.",
  },
  {
    title: "Convenience",
    description:
      "Flexible drop-off and pick-up windows with simple, stress-free booking.",
  },
  {
    title: "Transparency",
    description:
      "Open communication and honest care—your dog's wellbeing always comes first.",
  },
  {
    title: "Personalized care",
    description:
      "Each stay and groom is paced around your dog's temperament, diet, and habits.",
  },
  {
    title: "Dedicated team",
    description:
      "Trained caretakers and gentle groomers working together for a relaxed stay.",
  },
];

export default function ServicesSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="
        relative isolate w-full overflow-hidden bg-white
        border-t border-brand/[0.06]
        py-16 sm:py-20 lg:py-28
      "
    >
      {/* AMBIENT SIDE DECORATIONS SO WIDE SCREENS FEEL RICH */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-16 -z-10 size-[380px] rounded-full bg-sage-light/65 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 bottom-24 -z-10 size-[400px] rounded-full bg-gold/[0.07] blur-3xl"
      />

      <div className="mx-auto max-w-[1340px] px-6 sm:px-10 lg:px-12">
        {/* =========================================
            PART 1 — WE ARE BEST IN:
        ========================================= */}

        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: easeOutExpo }}
          className="flex flex-col items-center text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/10 bg-cream px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
            <Sparkles size={12} className="text-gold" />
            Our Services
          </span>

          <h2 className="mt-3 font-heading text-3xl font-bold tracking-[-0.03em] text-brand sm:text-4xl lg:text-[46px]">
            We are{" "}
            <span className="font-medium italic text-gold-dark">best in:</span>
          </h2>

          <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-charcoal/75 sm:text-[15px]">
            Thoughtful care across every stage of your dog&apos;s day—from
            restful boarding suites to gentle grooming and supervised play.
          </p>
        </motion.div>

        {/* FULL-WIDTH 5-CARD SERVICE ROW */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:mt-12 lg:grid-cols-5 lg:gap-5">
          {bestInServices.map(({ label, tagline, href, icon: Icon }, idx) => (
            <motion.div
              key={href}
              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : 20,
                scale: reduceMotion ? 1 : 0.97,
              }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.55,
                delay: reduceMotion ? 0 : idx * 0.06,
                ease: easeOutExpo,
              }}
            >
              <Link
                href={href}
                className="
                  group relative flex h-full flex-col items-center justify-between
                  rounded-[26px] border border-brand/[0.08] bg-cream/60
                  p-6 text-center shadow-[0_10px_30px_rgba(16,59,40,0.04)]
                  transition-all duration-300
                  hover:-translate-y-1.5 hover:border-gold/45
                  hover:bg-white hover:shadow-[0_20px_45px_rgba(16,59,40,0.10)]
                "
              >
                <ArrowUpRight
                  size={15}
                  className="
                    absolute right-4 top-4 text-gold/50
                    transition-all duration-300
                    group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-dark
                  "
                />

                <div
                  className="
                    grid size-20 place-items-center rounded-[22px]
                    border border-brand/[0.07] bg-sage-light/85 text-brand
                    transition-all duration-300
                    group-hover:scale-105 group-hover:bg-brand group-hover:text-white
                  "
                >
                  <Icon size={28} strokeWidth={1.6} />
                </div>

                <div className="mt-4">
                  <h3 className="font-heading text-lg font-bold text-brand transition-colors group-hover:text-gold-dark">
                    {label}
                  </h3>
                  <p className="mt-1 text-[12.5px] text-charcoal/70">
                    {tagline}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* =========================================
            PART 2 — WHY RELY ON US? (BALANCED 2-COLUMN BENTO)
        ========================================= */}

        <div className="mt-16 grid items-center gap-10 sm:mt-20 lg:mt-24 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12">
          {/* LEFT EDITORIAL VISUAL + HEADING */}
          <motion.div
            initial={{ opacity: 0, x: reduceMotion ? 0 : -22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: easeOutExpo }}
            className="flex flex-col items-start"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
              The Rocky Promise
            </span>

            <h3 className="mt-2.5 font-heading text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-brand sm:text-4xl lg:text-[42px]">
              Why{" "}
              <span className="font-medium italic text-gold-dark">
                rely on us?
              </span>
            </h3>

            <p className="mt-4 max-w-md text-[14.5px] leading-[1.8] text-charcoal/75 sm:text-[15px]">
              Designed for pet parents who value calm spaces, consistent
              routines, and people who genuinely know their dogs.
            </p>

            {/* FEATURED GARDEN PHOTO CARD */}
            <div className="group relative mt-7 h-[250px] w-full overflow-hidden rounded-[28px] border border-brand/10 bg-sage-light shadow-[0_22px_55px_rgba(16,59,40,0.12)] sm:h-[290px]">
              <Image
                src="/images/rocky-garden-v2.png"
                alt="Dogs enjoying supervised garden play at Rocky"
                fill
                sizes="(max-width: 1023px) 92vw, 38vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-dark/50 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-4 flex items-center gap-2.5 rounded-full border border-white/50 bg-white/90 px-4 py-2 text-xs font-semibold text-brand shadow-sm backdrop-blur-md">
                <Heart size={14} className="text-gold-dark" />
                <span>Trusted by Chennai Pet Parents</span>
              </div>
            </div>

            <div className="mt-7">
              <Link
                href="/services"
                className="
                  group inline-flex items-center gap-3 rounded-full
                  bg-brand px-7 py-3.5 text-[13px] font-semibold text-white
                  shadow-[0_10px_28px_rgba(16,59,40,0.20)]
                  transition-all duration-300
                  hover:-translate-y-0.5 hover:bg-brand-dark
                  sm:px-8 sm:py-4 sm:text-sm
                "
              >
                <span>Explore All Services</span>
                <span className="grid size-6 place-items-center rounded-full bg-gold text-white transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight size={13} strokeWidth={2.2} />
                </span>
              </Link>
            </div>
          </motion.div>

          {/* RIGHT 6-CARD PROMISE BENTO GRID */}
          <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
            {relyReasons.map(({ title, description }, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: reduceMotion ? 0 : idx * 0.07,
                  ease: easeOutExpo,
                }}
                className="
                  group flex flex-col justify-between rounded-[24px]
                  border border-brand/[0.08] bg-cream/60 p-5
                  shadow-[0_8px_24px_rgba(16,59,40,0.03)]
                  transition-all duration-300
                  hover:-translate-y-1 hover:border-gold/40
                  hover:bg-white hover:shadow-[0_16px_38px_rgba(16,59,40,0.08)]
                  sm:p-6
                "
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className="
                      grid size-10 shrink-0 place-items-center rounded-xl
                      border border-brand/10 bg-sage-light text-brand
                      transition-all duration-300
                      group-hover:scale-105 group-hover:bg-brand group-hover:text-gold
                    "
                  >
                    <PawPrint size={17} strokeWidth={1.8} />
                  </span>

                  <h4 className="font-heading text-lg font-bold text-brand sm:text-xl">
                    {title}
                  </h4>
                </div>

                <p className="mt-3 text-[13.5px] leading-[1.75] text-charcoal/75">
                  {description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
