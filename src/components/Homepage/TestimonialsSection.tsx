"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Quote,
  Sparkles,
  Star,
} from "lucide-react";
import { useEffect, useState } from "react";

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

const testimonials = [
  {
    quote:
      "Milo usually gets anxious in new places, but at Rocky he walked straight into the garden without looking back. The daily photo check-ins gave us complete peace of mind.",
    author: "Ananya Krishnan",
    pet: "Milo · Golden Retriever",
    service: "Pet Boarding",
    area: "Adyar, Chennai",
    image: "/images/rocky-hero-v2.png",
  },
  {
    quote:
      "Their grooming studio is so calm and unhurried. Coco came home smelling fresh, with the softest coat and zero stress—no loud dryers or rushing.",
    author: "Rohan Mehta",
    pet: "Coco · Miniature Poodle",
    service: "Pet Grooming",
    area: "Besant Nagar, Chennai",
    image: "/images/rocky-grooming.png",
  },
  {
    quote:
      "You can immediately feel that the caretakers genuinely love dogs. They followed Bruno's exact meal schedule and sent the sweetest updates from his afternoon naps.",
    author: "Divya Subramanian",
    pet: "Bruno · Labrador",
    service: "Overnight Stay",
    area: "Anna Nagar, Chennai",
    image: "/images/rocky-care.png",
  },
  {
    quote:
      "Clean, airy suites and gentle staff who take time to know your dog's personality. Rocky truly feels like a second home for Pepper whenever we travel.",
    author: "Vikram Nair",
    pet: "Pepper · Beagle",
    service: "Boarding & Spa",
    area: "ECR, Chennai",
    image: "/images/rocky-garden-v2.png",
  },
];

export default function TestimonialsSection() {
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = testimonials.length;
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  const goTo = (index: number) => {
    setActiveIndex((index + total) % total);
  };

  useEffect(() => {
    if (reduceMotion || isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused, reduceMotion, total]);

  const current = testimonials[activeIndex];
  const prevItem = testimonials[prevIndex];
  const nextItem = testimonials[nextIndex];

  return (
    <section
      id="testimonials"
      className="
        relative isolate w-full overflow-hidden bg-white
        border-t border-brand/[0.06]
        py-16 sm:py-20 lg:py-28
      "
    >
      {/* AMBIENT GLOWS */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sage-light/45 blur-3xl"
      />

      <div className="mx-auto max-w-[1340px] px-6 sm:px-10 lg:px-12">
        {/* =========================================
            HEADER
        ========================================= */}

        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: easeOutExpo }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/10 bg-cream px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
            <Sparkles size={12} className="text-gold" />
            <span>Pet Parent Stories</span>
          </div>

          <h2 className="mt-3 font-heading text-3xl font-bold tracking-[-0.03em] text-brand sm:text-4xl lg:text-[46px]">
            Loved by{" "}
            <span className="font-medium italic text-gold-dark">
              Chennai Pet Parents.
            </span>
          </h2>

          <p className="mt-3 text-[14.5px] leading-relaxed text-charcoal/75 sm:text-[15px]">
            Real notes from families who trust Rocky with their dogs&apos;
            stays, grooming rituals, and everyday happiness.
          </p>
        </motion.div>

        {/* =========================================
            3-CARD SPOTLIGHT STAGE
        ========================================= */}

        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative mt-12 flex items-center justify-center lg:mt-14"
        >
          {/* LEFT PEEKING CARD (DESKTOP) */}
          <motion.button
            type="button"
            onClick={() => goTo(prevIndex)}
            aria-label={`View review by ${prevItem.author}`}
            whileHover={reduceMotion ? undefined : { scale: 0.94, x: 6 }}
            className="
              hidden w-[300px] shrink-0 -rotate-3 cursor-pointer flex-col
              justify-between rounded-[28px] border border-brand/[0.08]
              bg-cream/90 p-6 text-left opacity-65
              shadow-[0_14px_35px_rgba(16,59,40,0.06)]
              transition-opacity duration-300 hover:opacity-95
              lg:flex xl:-mr-10 xl:w-[330px]
            "
          >
            <div>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={12} className="fill-gold text-gold" />
                ))}
              </div>
              <p className="mt-4 line-clamp-4 font-heading text-base italic leading-relaxed text-brand/85">
                &ldquo;{prevItem.quote}&rdquo;
              </p>
            </div>

            <div className="mt-6 flex items-center gap-3 border-t border-brand/10 pt-4">
              <div className="relative size-10 overflow-hidden rounded-full border border-gold/40">
                <Image
                  src={prevItem.image}
                  alt={prevItem.pet}
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="truncate text-xs font-bold text-brand">
                  {prevItem.author}
                </div>
                <div className="truncate text-[11px] text-charcoal/65">
                  {prevItem.pet}
                </div>
              </div>
            </div>
          </motion.button>

          {/* CENTER ACTIVE LUXURY SPOTLIGHT CARD */}
          <div className="relative z-20 w-full max-w-[680px]">
            <div
              className="
                relative overflow-hidden rounded-[32px]
                border border-gold/30
                bg-gradient-to-br from-brand via-brand-dark to-[#051b11]
                p-7 text-white shadow-[0_30px_80px_rgba(8,40,26,0.28)]
                sm:p-10 lg:p-11
              "
            >
              {/* AMBIENT GOLD GLOW */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 size-52 rounded-full bg-gold/15 blur-2xl"
              />

              <Quote
                aria-hidden="true"
                size={76}
                strokeWidth={1.2}
                className="pointer-events-none absolute right-6 top-6 text-gold/15 sm:right-8 sm:top-8"
              />

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.author}
                  initial={{
                    opacity: 0,
                    y: reduceMotion ? 0 : 14,
                    scale: reduceMotion ? 1 : 0.98,
                  }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{
                    opacity: 0,
                    y: reduceMotion ? 0 : -12,
                    scale: reduceMotion ? 1 : 0.98,
                  }}
                  transition={{ duration: 0.38, ease: easeOutExpo }}
                  className="relative z-10"
                >
                  {/* TOP ROW: PET PORTRAIT + SERVICE PILL */}
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="relative size-14 overflow-hidden rounded-full border-2 border-gold/70 shadow-md sm:size-16">
                        <Image
                          src={current.image}
                          alt={current.pet}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              size={13}
                              className="fill-[#e6c984] text-[#e6c984]"
                            />
                          ))}
                        </div>
                        <div className="mt-1 font-heading text-lg font-bold text-white">
                          {current.author}
                        </div>
                        <div className="text-xs text-white/70">
                          {current.pet} · {current.area}
                        </div>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-gold/12 px-3.5 py-1.5 text-[11px] font-semibold text-[#e6c984]">
                      <Heart size={12} className="text-gold" />
                      {current.service}
                    </span>
                  </div>

                  {/* EDITORIAL QUOTE */}
                  <blockquote className="mt-7 font-heading text-xl font-medium leading-[1.5] tracking-[-0.015em] text-white/95 sm:text-2xl">
                    &ldquo;{current.quote}&rdquo;
                  </blockquote>
                </motion.div>
              </AnimatePresence>

              {/* AUTO-ADVANCE PROGRESS BAR */}
              {!reduceMotion && !isPaused && (
                <div
                  aria-hidden="true"
                  className="mt-7 h-[2px] w-full overflow-hidden rounded-full bg-white/10"
                >
                  <motion.div
                    key={activeIndex}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 5.5, ease: "linear" }}
                    style={{ transformOrigin: "0% 50%" }}
                    className="h-full w-full bg-gradient-to-r from-gold via-[#e6c984] to-sage"
                  />
                </div>
              )}
            </div>
          </div>

          {/* RIGHT PEEKING CARD (DESKTOP) */}
          <motion.button
            type="button"
            onClick={() => goTo(nextIndex)}
            aria-label={`View review by ${nextItem.author}`}
            whileHover={reduceMotion ? undefined : { scale: 0.94, x: -6 }}
            className="
              hidden w-[300px] shrink-0 rotate-3 cursor-pointer flex-col
              justify-between rounded-[28px] border border-brand/[0.08]
              bg-cream/90 p-6 text-left opacity-65
              shadow-[0_14px_35px_rgba(16,59,40,0.06)]
              transition-opacity duration-300 hover:opacity-95
              lg:flex xl:-ml-10 xl:w-[330px]
            "
          >
            <div>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={12} className="fill-gold text-gold" />
                ))}
              </div>
              <p className="mt-4 line-clamp-4 font-heading text-base italic leading-relaxed text-brand/85">
                &ldquo;{nextItem.quote}&rdquo;
              </p>
            </div>

            <div className="mt-6 flex items-center gap-3 border-t border-brand/10 pt-4">
              <div className="relative size-10 overflow-hidden rounded-full border border-gold/40">
                <Image
                  src={nextItem.image}
                  alt={nextItem.pet}
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="truncate text-xs font-bold text-brand">
                  {nextItem.author}
                </div>
                <div className="truncate text-[11px] text-charcoal/65">
                  {nextItem.pet}
                </div>
              </div>
            </div>
          </motion.button>
        </div>

        {/* =========================================
            BOTTOM CONTROLS (ARROWS + DOTS)
        ========================================= */}

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() => goTo(activeIndex - 1)}
            className="
              grid size-10 place-items-center rounded-full
              border border-brand/15 bg-cream text-brand
              transition-all duration-200 hover:border-brand hover:bg-brand hover:text-white
            "
          >
            <ChevronLeft size={17} />
          </button>

          <div
            className="flex items-center gap-2 rounded-full border border-brand/10 bg-cream/80 px-3.5 py-2"
            role="tablist"
            aria-label="Select testimonial"
          >
            {testimonials.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.author}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show review by ${item.author}`}
                  onClick={() => goTo(idx)}
                  className={`
                    h-2 rounded-full transition-all duration-300
                    ${
                      isActive
                        ? "w-7 bg-brand"
                        : "w-2 bg-brand/25 hover:bg-gold"
                    }
                  `}
                />
              );
            })}
          </div>

          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() => goTo(activeIndex + 1)}
            className="
              grid size-10 place-items-center rounded-full
              border border-brand/15 bg-cream text-brand
              transition-all duration-200 hover:border-brand hover:bg-brand hover:text-white
            "
          >
            <ChevronRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}
