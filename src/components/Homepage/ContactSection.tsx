"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

export default function ContactSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="
        relative isolate w-full overflow-hidden bg-cream
        border-t border-brand/[0.06]
        py-16 sm:py-20 lg:py-24
      "
    >
      <div className="mx-auto max-w-[1260px] px-6 sm:px-10 lg:px-12">
        <div className="relative">
          {/* LEFT ANIMATED CURVED ARROW */}
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 64 56"
            fill="none"
            animate={
              reduceMotion
                ? {}
                : { x: [0, 6, 0], y: [0, 3, 0] }
            }
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -left-16 top-12 hidden h-12 w-14 text-gold xl:block"
          >
            <motion.path
              d="M6 10 C12 30, 30 40, 56 38"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: easeOutExpo }}
            />
            <path
              d="M46 31 L57 38 L47 46"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>

          {/* RIGHT ANIMATED CURVED ARROW */}
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 64 56"
            fill="none"
            animate={
              reduceMotion
                ? {}
                : { x: [0, -6, 0], y: [0, -3, 0] }
            }
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -right-16 bottom-12 hidden h-12 w-14 text-gold xl:block"
          >
            <motion.path
              d="M58 46 C52 26, 34 16, 8 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: easeOutExpo }}
            />
            <path
              d="M18 25 L7 18 L17 10"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>

          {/* =========================================
              PLAN THEIR NEXT STAY CTA CARD
          ========================================= */}

          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: easeOutExpo }}
            className="
              relative overflow-hidden rounded-[28px]
              border border-gold/35 bg-gradient-to-br from-sage-light/90 via-white to-cream
              p-8 shadow-[0_22px_55px_rgba(16,59,40,0.08)]
              sm:rounded-[34px] sm:p-11 lg:p-14
            "
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 size-60 rounded-full bg-gold/15 blur-2xl"
            />

            <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-white/90 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark shadow-xs">
                  <Sparkles size={12} className="text-gold" />
                  <span>Plan Their Next Stay</span>
                </div>

                <h2 className="mt-4 font-heading text-2xl font-bold leading-tight tracking-[-0.03em] text-brand sm:text-3xl lg:text-4xl">
                  Give your dog a calm,{" "}
                  <span className="font-medium italic text-gold-dark">
                    home-style sanctuary.
                  </span>
                </h2>

                <p className="mt-3 text-[14px] leading-relaxed text-charcoal/75 sm:text-[15px]">
                  Whether it&apos;s an overnight stay or a gentle grooming
                  session, our team in Chennai is ready to welcome your furry
                  friend.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact"
                  className="
                    group inline-flex items-center gap-3 rounded-full
                    bg-brand px-7 py-3.5 text-[13px] font-semibold text-white
                    shadow-[0_10px_28px_rgba(16,59,40,0.20)]
                    transition-all duration-300
                    hover:-translate-y-0.5 hover:bg-brand-dark
                    sm:px-8 sm:py-4 sm:text-sm
                  "
                >
                  <span>Book a Stay</span>
                  <span className="grid size-6 place-items-center rounded-full bg-gold text-white transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight size={13} strokeWidth={2.2} />
                  </span>
                </Link>

                <Link
                  href="/services"
                  className="
                    group inline-flex items-center gap-2 rounded-full
                    border border-brand/15 bg-white/90 px-6 py-3.5
                    text-[13px] font-semibold text-brand backdrop-blur-md
                    transition-all duration-300
                    hover:-translate-y-0.5 hover:border-gold/50 hover:bg-white
                    sm:px-7 sm:py-4 sm:text-sm
                  "
                >
                  <span>Explore Services</span>
                  <ArrowUpRight
                    size={16}
                    className="text-gold-dark transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
