"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Plus, Sparkles } from "lucide-react";
import { useState } from "react";
import { serviceList, type Service } from "../services";
import { container, EnquiryLink, heading, ServicePhoto } from "./ServiceVisuals";

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

export default function ServiceClosing({
  service,
  faq,
  title,
  description,
}: {
  service: Service;
  faq: readonly (readonly [string, string])[];
  title: string;
  description: string;
}) {
  const reduceMotion = useReducedMotion();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* =========================================
          INTERACTIVE FAQ ACCORDION
      ========================================= */}

      <section className={`${container} grid gap-10 py-16 sm:py-24 lg:grid-cols-[0.9fr_1.5fr] lg:gap-14`}>
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: easeOutExpo }}
        >
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
            <Sparkles size={13} className="text-gold" />
            Common Questions
          </span>
          <h2 className={`${heading} mt-2.5 text-brand`}>
            Frequently asked{" "}
            <span className="font-medium italic text-gold-dark">questions</span>
          </h2>
          <p className="mt-4 max-w-sm text-[14.5px] leading-relaxed text-charcoal/75">
            Everything you need to know before planning your dog&apos;s visit
            with our Chennai team.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faq.map(([question, answer], idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={question}
                className={`
                  overflow-hidden rounded-[22px] border transition-colors duration-250
                  ${
                    isOpen
                      ? "border-gold/45 bg-white shadow-[0_12px_34px_rgba(16,59,40,0.06)]"
                      : "border-brand/[0.08] bg-white/75 hover:bg-white"
                  }
                `}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-heading text-lg font-bold text-brand sm:text-xl">
                    {question}
                  </span>
                  <span
                    className={`
                      grid size-8 shrink-0 place-items-center rounded-full
                      transition-all duration-300
                      ${
                        isOpen
                          ? "rotate-45 bg-brand text-gold"
                          : "bg-sage-light text-brand"
                      }
                    `}
                  >
                    <Plus size={16} strokeWidth={2} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.25, ease: easeOutExpo }}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-brand/[0.06] px-6 pb-5 pt-4 text-[14px] leading-[1.8] text-charcoal/80">
                        {answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================
          CLOSING LUXURY CTA BANNER
      ========================================= */}

      <section className={`${container} pb-16 sm:pb-20`}>
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: easeOutExpo }}
          className="
            relative overflow-hidden rounded-[32px]
            border border-gold/25
            bg-gradient-to-br from-brand via-brand-dark to-[#051b11]
            px-7 py-14 text-center text-cream
            shadow-[0_26px_65px_rgba(8,40,26,0.24)]
            sm:px-12 sm:py-18
          "
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 size-56 rounded-full bg-gold/15 blur-2xl"
          />

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e6c984]">
              <Sparkles size={12} className="text-gold" />
              {service.label}
            </span>

            <h2 className={`${heading} mt-4 text-white`}>{title}</h2>
            <p className="mx-auto mb-8 mt-4 max-w-xl text-[14.5px] leading-relaxed text-cream/80 sm:text-base">
              {description}
            </p>
            <EnquiryLink href={service.enquiry} light>
              {service.cta}
            </EnquiryLink>
          </div>
        </motion.div>
      </section>

      {/* =========================================
          DISCOVER MORE WAYS TO CARE
      ========================================= */}

      <section className={`${container} pb-16 pt-4 sm:pb-24`}>
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
              More From Rocky
            </span>
            <h2 className={`${heading} mt-2 text-brand`}>
              Discover More{" "}
              <span className="font-medium italic text-gold-dark">
                Ways to Care.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand">
            <Link className="underline underline-offset-4 hover:text-gold-dark" href="/about">
              About Rocky
            </Link>
            <Link className="underline underline-offset-4 hover:text-gold-dark" href="/gallery">
              Gallery
            </Link>
            <Link className="underline underline-offset-4 hover:text-gold-dark" href="/contact">
              Contact
            </Link>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-3 lg:gap-6">
          {serviceList
            .filter(({ href }) => href !== service.href)
            .map((related) => {
              const Icon = related.icon;
              return (
                <Link
                  href={related.href}
                  key={related.href}
                  className="
                    group overflow-hidden rounded-[26px] border border-brand/[0.08]
                    bg-white shadow-[0_12px_34px_rgba(16,59,40,0.05)]
                    transition-all duration-300
                    hover:-translate-y-1.5 hover:border-gold/45
                    hover:shadow-[0_22px_50px_rgba(16,59,40,0.11)]
                  "
                >
                  <div className="relative">
                    <ServicePhoto
                      src={related.image}
                      alt={related.imageAlt}
                      sizes="(min-width: 640px) 33vw, 90vw"
                      className="aspect-[4/3] group-hover:[&>img]:scale-105"
                    />
                    <span className="absolute left-3.5 top-3.5 grid size-9 place-items-center rounded-xl bg-white/90 text-brand shadow-sm backdrop-blur-md">
                      <Icon size={16} strokeWidth={1.75} />
                    </span>
                  </div>
                  <div className="p-5 sm:p-6">
                    <h3 className="flex items-center justify-between gap-2 font-heading text-xl font-bold text-brand">
                      <span>{related.label}</span>
                      <ArrowUpRight
                        size={17}
                        className="shrink-0 text-gold-dark transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-charcoal/75">
                      {related.description}
                    </p>
                  </div>
                </Link>
              );
            })}
        </div>
      </section>
    </>
  );
}
