"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  CalendarDays,
  Clock,
  House,
  Trees,
} from "lucide-react";
import { services } from "../services";
import ServiceClosing from "../Shared/ServiceClosing";
import ServiceBanner from "../Shared/ServiceBanner";
import { container, EnquiryLink, heading } from "../Shared/ServiceVisuals";

const service = services.boarding;
const easeOutExpo = [0.22, 1, 0.36, 1] as const;

const faq = [
  [
    "How do I book dog boarding in Chennai?",
    "Send your preferred dates and your dog's details using the Pet Boarding enquiry option. Your stay is booked once the team confirms it.",
  ],
  [
    "What should I share before their stay?",
    "Tell us about meals, rest, temperament, health needs, any medication and an emergency contact. The team can confirm what to bring.",
  ],
  [
    "Can I enquire about several days?",
    "Yes. Include your proposed check-in and check-out dates so the team can discuss availability for the full stay.",
  ],
  [
    "Can I visit Rocky before booking?",
    "Ask the team whether a visit can be arranged for your preferred day.",
  ],
  [
    "What are the vaccination and admission requirements?",
    "Check with Rocky ahead of your stay for current requirements and which records you need to bring.",
  ],
  [
    "How much does dog boarding cost?",
    "Request a quote for your dates and share any specific care requirements so the team can advise.",
  ],
] as const;

const focusAreas = [
  {
    id: "comfort",
    label: "Suite Comfort",
    Icon: House,
    summary: "Calm, cosy indoor resting spaces matched to how your dog unwinds.",
    share: "Where your dog sleeps at home and what comforts help them settle.",
    firstStep: "Give unhurried time to sniff and explore their space quietly.",
    homeTip: "Pack a familiar blanket or favourite toy if confirmed by the team.",
  },
  {
    id: "routine",
    label: "Daily Routine",
    Icon: Clock,
    summary: "Structured mealtimes, gentle walks and afternoon rest kept familiar.",
    share: "Exact feeding times, usual food and how active their day looks.",
    firstStep: "Mirror your dog's home schedule from their very first morning.",
    homeTip: "Write down any small cues for meals, walks or bedtime.",
  },
  {
    id: "play",
    label: "Garden Play",
    Icon: Trees,
    summary: "Supervised outdoor time matched calmly by temperament and energy.",
    share: "How your dog greets other dogs and enjoys outdoor breaks.",
    firstStep: "Balance gentle play sessions with peaceful shade and fresh water.",
    homeTip: "Let us know if your dog prefers solo strolls or quiet company.",
  },
  {
    id: "care",
    label: "Care Needs",
    Icon: CalendarDays,
    summary: "Thoughtful attention to medication, age notes and check-in plans.",
    share: "Any health needs, medication timings and an emergency contact.",
    firstStep: "Confirm admission requirements and care notes before arrival.",
    homeTip: "Double-check vaccination records ahead of your travel dates.",
  },
];

const phases = [
  {
    num: "01",
    title: "Share travel dates",
    copy: "Send preferred check-in and check-out dates for your upcoming trip.",
  },
  {
    num: "02",
    title: "Describe their day",
    copy: "Tell us about your dog's meals, rest rhythm and individual needs.",
  },
  {
    num: "03",
    title: "Confirm details",
    copy: "Discuss availability, care arrangements, admission notes and costs.",
  },
  {
    num: "04",
    title: "Settle right in",
    copy: "Once confirmed by our team, we welcome your dog like family.",
  },
];

export default function BoardingPage() {
  const reduceMotion = useReducedMotion();
  const [activeFocus, setActiveFocus] = useState(0);
  const [activePhase, setActivePhase] = useState(0);

  const currentFocus = focusAreas[activeFocus];
  const CurrentFocusIcon = currentFocus.Icon;

  return (
    <main className="bg-cream">
      <ServiceBanner variant="boarding" />

      {/* =========================================
          COLLAGE EDITORIAL HERO
      ========================================= */}

      <section className="relative overflow-hidden bg-cream pt-16 sm:pt-20">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-[-2%] top-20 hidden select-none font-heading text-[24rem] font-bold leading-none text-brand/[0.04] lg:block"
        >
          03
        </span>

        <div className={`${container} pb-16 lg:pb-24`}>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
            <motion.div
              initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.7, ease: easeOutExpo }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-brand/12 bg-sage-light px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
                <Sparkles size={12} className="text-gold-dark" />
                Dog Boarding Sanctuary · Chennai
              </span>

              <h2 className="mt-5 font-heading text-5xl font-bold leading-[0.97] tracking-[-0.04em] text-brand sm:text-6xl xl:text-7xl">
                Their second home.
                <span className="mt-1.5 block font-medium italic text-gold-dark">
                  While you’re away.
                </span>
              </h2>

              <p className="mt-6 max-w-lg text-[15px] leading-[1.85] text-charcoal/80">
                When your plans take you elsewhere, the details that make your
                dog feel safe still matter. Start with their familiar routines
                and tell us what helps them settle.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <EnquiryLink href={service.enquiry}>{service.cta}</EnquiryLink>
                <a
                  href="#focus-builder"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-brand underline underline-offset-4 hover:text-gold-dark"
                >
                  <span>Explore stay comforts</span>
                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
              </div>
            </motion.div>

            {/* COLLAGE CLUSTER */}
            <motion.div
              initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.8, delay: 0.1, ease: easeOutExpo }}
              className="relative mx-auto w-full max-w-[560px] pb-12 sm:pb-16 lg:mx-0 lg:max-w-none"
            >
              <div className="relative h-[340px] w-full overflow-hidden rounded-[34px] border-4 border-white shadow-[0_26px_65px_rgba(16,59,40,0.14)] sm:h-[420px]">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 48vw, 94vw"
                  className="object-cover object-center"
                />
              </div>

              {/* INSET PHOTO */}
              <div className="absolute bottom-0 left-4 h-36 w-36 overflow-hidden rounded-[26px] border-4 border-cream shadow-xl sm:left-6 sm:h-44 sm:w-44">
                <Image
                  src="/images/gallery-03-beagle-boarding.png"
                  alt="Beagle resting peacefully indoors"
                  fill
                  sizes="180px"
                  className="object-cover"
                />
              </div>

              {/* FLOATING BADGE */}
              <div className="absolute bottom-4 right-4 rounded-2xl border border-gold/40 bg-brand-dark px-4 py-3 text-cream shadow-xl sm:bottom-6 sm:right-6">
                <div className="flex items-center gap-2 text-xs font-bold text-[#edd097]">
                  <House size={14} className="text-gold" />
                  Calm · Familiar · Cage-Free
                </div>
                <div className="mt-0.5 text-[11px] text-cream/75">
                  Routines built around your dog
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================
          INTERACTIVE FOCUS BUILDER
      ========================================= */}

      <section id="focus-builder" className="bg-white py-16 sm:py-24">
        <div className={container}>
          <div className="mb-10 max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
              Interactive Stay Guide
            </span>
            <h2 className={`${heading} mt-2.5 text-brand`}>
              A stay designed{" "}
              <span className="font-medium italic text-gold-dark">
                around their comfort.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
            {/* SELECTOR LIST */}
            <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {focusAreas.map((area, idx) => {
                const active = activeFocus === idx;
                const Icon = area.Icon;
                return (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => setActiveFocus(idx)}
                    className={`
                      flex items-center gap-4 rounded-2xl border p-4 text-left
                      transition-all duration-250 sm:p-5
                      ${
                        active
                          ? "border-gold/60 bg-cream shadow-[0_12px_28px_rgba(16,59,40,0.08)]"
                          : "border-brand/[0.08] bg-white hover:border-brand/25 hover:bg-cream/50"
                      }
                    `}
                  >
                    <span
                      className={`grid size-11 shrink-0 place-items-center rounded-xl transition-colors ${
                        active
                          ? "bg-brand text-gold"
                          : "bg-sage-light text-brand"
                      }`}
                    >
                      <Icon size={20} strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="font-heading text-lg font-bold text-brand">
                        {area.label}
                      </div>
                      <p className="break-words text-xs text-charcoal/70">
                        {area.summary}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* LIVE PREVIEW PANEL */}
            <div className="rounded-[32px] border border-brand/[0.08] bg-gradient-to-br from-sage-light/80 via-cream to-white p-7 shadow-[0_22px_55px_rgba(16,59,40,0.07)] sm:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentFocus.id}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduceMotion ? 0 : -10 }}
                  transition={{ duration: 0.28, ease: easeOutExpo }}
                >
                  <div className="flex items-center gap-3">
                    <span className="grid size-12 place-items-center rounded-2xl bg-brand text-gold">
                      <CurrentFocusIcon size={22} />
                    </span>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-dark">
                        Stay Preview
                      </span>
                      <h3 className="font-heading text-2xl font-bold text-brand sm:text-3xl">
                        {currentFocus.label}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-5 text-[15px] leading-[1.8] text-charcoal/85">
                    {currentFocus.summary}
                  </p>

                  <div className="mt-7 grid gap-4 sm:grid-cols-3">
                    {[
                      { label: "What to share", value: currentFocus.share },
                      { label: "First step", value: currentFocus.firstStep },
                      { label: "Home tip", value: currentFocus.homeTip },
                    ].map((box) => (
                      <div
                        key={box.label}
                        className="rounded-2xl border border-brand/10 bg-white/90 p-4"
                      >
                        <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold-dark">
                          {box.label}
                        </div>
                        <p className="mt-2 text-[13px] leading-relaxed text-charcoal/80">
                          {box.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8">
                    <EnquiryLink href={service.enquiry}>
                      {`Ask about ${currentFocus.label}`}
                    </EnquiryLink>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          HORIZONTAL 4-PHASE JOURNEY RIBBON
      ========================================= */}

      <section className="bg-brand-dark py-16 text-cream sm:py-24">
        <div className={container}>
          <div className="max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e6c984]">
              Plan Their Stay
            </span>
            <h2 className={`${heading} mt-2.5 text-white`}>
              Away from home,{" "}
              <span className="font-medium italic text-[#edd097]">
                still familiar.
              </span>
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {phases.map((phase, idx) => {
              const active = activePhase === idx;
              return (
                <button
                  key={phase.num}
                  type="button"
                  onClick={() => setActivePhase(idx)}
                  onMouseEnter={() => setActivePhase(idx)}
                  className={`
                    relative rounded-[24px] border p-6 text-left
                    transition-all duration-300
                    ${
                      active
                        ? "-translate-y-1 border-gold/60 bg-white/[0.1] shadow-lg"
                        : "border-white/10 bg-white/[0.04] hover:bg-white/[0.07]"
                    }
                  `}
                >
                  <span
                    className={`font-heading text-3xl font-bold transition-colors ${
                      active ? "text-[#edd097]" : "text-gold/50"
                    }`}
                  >
                    {phase.num}
                  </span>
                  <h3 className="mt-3 font-heading text-xl font-bold text-white">
                    {phase.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-cream/75">
                    {phase.copy}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <ServiceClosing
        service={service}
        faq={faq}
        title="Your plans. Their happy place."
        description="Share your travel dates and what helps your dog feel at home."
      />
    </main>
  );
}
