"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Heart, MessageCircle, PawPrint, Sparkles, Sun } from "lucide-react";
import { useState } from "react";

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

const values = [
  {
    Icon: Heart,
    title: "Familiar Details",
    copy: "Share the routines, habits and preferences that help your dog feel more settled and understood.",
    badge: "The details that matter",
  },
  {
    Icon: Sparkles,
    title: "Comfort-Led Thinking",
    copy: "Our approach to boarding and grooming begins with comfort, patience and a pace suited to the dog.",
    badge: "Comfort comes first",
  },
  {
    Icon: Sun,
    title: "Individual Context",
    copy: "Age, breed, temperament and previous experiences all add useful context to a care conversation.",
    badge: "Every dog is different",
  },
  {
    Icon: MessageCircle,
    title: "Clear Conversations",
    copy: "Ask questions, share concerns and tell us what your dog needs before making a booking enquiry.",
    badge: "Begin with a conversation",
  },
];

export default function ApproachSection() {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const activeValue = values[activeIndex];
  const ActiveIcon = activeValue.Icon;

  return (
    <section
      id="approach"
      className="relative isolate w-full overflow-hidden bg-sage"
    >
      {/* =========================================
          TOP ORGANIC WAVE (FROM WHITE)
      ========================================= */}

      <div aria-hidden="true" className="relative z-10 w-full leading-none">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="block h-10 w-full sm:h-14 lg:h-16"
        >
          <path
            d="M0,0 L1440,0 L1440,28 C1160,64 880,10 560,34 C290,54 120,26 0,44 Z"
            fill="#ffffff"
          />
        </svg>
      </div>

      {/* SUBTLE AMBIENT GLOWS */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-24 -z-10 size-[340px] rounded-full bg-sage-light/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-24 -z-10 size-[360px] rounded-full bg-brand/15 blur-3xl"
      />

      {/* =========================================
          MAIN CONTENT GRID
      ========================================= */}

      <div className="relative z-10 mx-auto grid max-w-[1340px] items-center gap-12 px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:px-12 lg:py-20">
        {/* LEFT COLUMN — HEADING + 2x2 INTERACTIVE CARDS */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: easeOutExpo }}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-dark/80">
              How We Care for Every Guest
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-brand-dark sm:text-4xl lg:text-[46px]">
              Thoughtful Questions. Familiar Details.{" "}
              <span className="font-medium italic text-brand">More Personal Care.</span>
            </h2>
          </motion.div>

          {/* 2x2 VALUE CARDS */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5">
            {values.map(({ Icon, title, copy }, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <motion.button
                  key={title}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: reduceMotion ? 0 : idx * 0.08,
                    ease: easeOutExpo,
                  }}
                  className={`
                    group relative flex flex-col items-start rounded-[22px]
                    border p-6 text-left transition-all duration-300
                    ${
                      isSelected
                        ? "-translate-y-1 border-gold/70 bg-white shadow-[0_20px_45px_rgba(8,40,26,0.14)]"
                        : "border-white/60 bg-cream/95 shadow-[0_12px_30px_rgba(8,40,26,0.08)] hover:-translate-y-0.5 hover:bg-white"
                    }
                  `}
                >
                  <span
                    className={`
                      grid size-10 place-items-center rounded-xl
                      transition-all duration-300
                      ${
                        isSelected
                          ? "bg-brand text-gold shadow-sm"
                          : "bg-sage-light text-gold-dark group-hover:bg-brand group-hover:text-gold"
                      }
                    `}
                  >
                    <Icon size={18} strokeWidth={1.85} />
                  </span>

                  <h3 className="mt-4 font-heading text-xl font-bold text-brand-dark">
                    {title}
                  </h3>

                  <p className="mt-2 text-[13.5px] leading-[1.7] text-charcoal/80">
                    {copy}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN — CIRCULAR GARDEN VISUAL + INTERACTIVE PILL */}
        <motion.div
          initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.94, y: reduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.1, ease: easeOutExpo }}
          className="relative mx-auto flex w-full max-w-[440px] items-center justify-center lg:max-w-[490px]"
        >
          {/* OUTER DECORATIVE RING */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute -inset-3 rounded-full
              border border-cream/55 sm:-inset-4
            "
          />

          {/* FLOATING PAW ACCENT */}
          <motion.div
            aria-hidden="true"
            animate={reduceMotion ? {} : { y: [0, -7, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="
              absolute right-3 top-3 z-20 grid size-11 place-items-center
              rounded-full border border-gold/40 bg-cream text-gold-dark
              shadow-[0_10px_24px_rgba(8,40,26,0.16)] sm:right-5 sm:top-5
            "
          >
            <PawPrint size={18} strokeWidth={1.8} />
          </motion.div>

          {/* CIRCULAR PHOTO */}
          <div
            className="
              group relative aspect-square w-full overflow-hidden
              rounded-full border-[5px] border-cream/90
              bg-sage-light shadow-[0_28px_70px_rgba(8,40,26,0.22)]
            "
          >
            <Image
              src="/images/rocky-approach-indie.webp"
              alt="An Indian indie dog trotting through a sunlit Chennai garden"
              fill
              sizes="(max-width: 1023px) 88vw, 38vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-brand-dark/55 via-brand-dark/15 to-transparent"
            />

            {/* INTERACTIVE CAPTION PILL LINKED TO SELECTED CARD */}
            <div className="absolute bottom-5 left-1/2 z-20 w-max max-w-[85%] -translate-x-1/2 sm:bottom-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeValue.title}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduceMotion ? 0 : -6 }}
                  transition={{ duration: 0.25 }}
                  className="
                    flex items-center gap-2.5 rounded-full
                    border border-white/50 bg-white/92 px-4 py-2
                    shadow-[0_10px_28px_rgba(8,40,26,0.20)] backdrop-blur-md
                  "
                >
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand text-gold">
                    <ActiveIcon size={12} strokeWidth={2} />
                  </span>
                  <span className="truncate text-xs font-semibold text-brand-dark">
                    {activeValue.badge}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>

      {/* =========================================
          BOTTOM ORGANIC WAVE (INTO CREAM)
      ========================================= */}

      <div aria-hidden="true" className="relative z-10 w-full leading-none">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="block h-10 w-full sm:h-14 lg:h-16"
        >
          <path
            d="M0,44 C280,8 560,64 880,32 C1140,6 1310,36 1440,20 L1440,72 L0,72 Z"
            fill="#f8f6ef"
          />
        </svg>
      </div>
    </section>
  );
}
