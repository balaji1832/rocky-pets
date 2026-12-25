"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Brush,
  Droplets,
  Heart,
  Scissors,
} from "lucide-react";
import { services } from "../services";
import ServiceClosing from "../Shared/ServiceClosing";
import ServiceBanner from "../Shared/ServiceBanner";
import { container, EnquiryLink, heading } from "../Shared/ServiceVisuals";

const service = services.servicing;
const easeOutExpo = [0.22, 1, 0.36, 1] as const;

const faq = [
  [
    "How often should my dog be groomed?",
    "It depends on their coat, activity and how easily it tangles. Tell us about their usual routine and we can discuss a suitable interval.",
  ],
  [
    "Can I enquire about a grooming appointment in Chennai?",
    "Choose Pet Servicing in the enquiry form and add your preferred date. Ask the team to confirm availability before making travel plans.",
  ],
  [
    "Do different breeds need different grooming routines?",
    "Yes. A short coat and a dense or curly coat can need different brushing and trimming. Coat condition and your dog's tolerance matter too.",
  ],
  [
    "What should I share before the appointment?",
    "Let us know about past grooms, tangles, areas they dislike having handled and any sensitivities or products they need to avoid.",
  ],
  [
    "How much does grooming cost?",
    "Ask for an estimate when you enquire. Share your dog's size, coat condition and the care you'd like to discuss so the team can advise.",
  ],
] as const;

const focusAreas = [
  {
    id: "bath",
    label: "Bathing & Drying",
    Icon: Droplets,
    summary:
      "Warm, calm coat cleansing tailored around how your dog handles water and sound.",
    share: "Past bath experiences, water comfort, and any skin sensitivities.",
    firstStep: "Use gentle, coat-friendly rinses and an unhurried drying pace.",
    homeTip: "Praise calm towel rubs after walks so drying feels familiar.",
  },
  {
    id: "brush",
    label: "Brushing & Coat Care",
    Icon: Brush,
    summary:
      "Gentle detangling and undercoat upkeep to keep coats light, clean and soft.",
    share: "Where your dog sheds heavily or tends to form tricky knots.",
    firstStep: "Focus on comfort-first brushing around ears, legs and feathers.",
    homeTip: "Short, gentle brushing sessions help prevent deep tangles.",
  },
  {
    id: "trim",
    label: "Trimming & Hygiene",
    Icon: Scissors,
    summary:
      "Tidy sanitary trims, paw neatening, nail care and gentle ear attention.",
    share: "Areas your dog dislikes having touched and your preferred coat length.",
    firstStep: "Take steady breaks so delicate trimming stays calm and safe.",
    homeTip: "Occasionally hold paws gently at home with soft rewards.",
  },
  {
    id: "sensitive",
    label: "First-Time & Shy Pups",
    Icon: Heart,
    summary:
      "Slow, reassuring studio introductions designed for nervous or young dogs.",
    share: "Sounds or tools that startle them and what helps them settle.",
    firstStep: "Start with a gentle meet-and-greet paced to your dog's comfort.",
    homeTip: "Keep grooming day unhurried with a calm walk beforehand.",
  },
];

const phases = [
  {
    num: "01",
    title: "Share coat history",
    copy: "Tell us about past grooms, tangles, sensitivities and comfort areas.",
  },
  {
    num: "02",
    title: "Match the ritual",
    copy: "Discuss bathing, brushing or trimming suited to your dog's coat.",
  },
  {
    num: "03",
    title: "Confirm visit",
    copy: "Ask the team to confirm a preferred appointment date and quote.",
  },
  {
    num: "04",
    title: "Keep it soft",
    copy: "Take home simple brushing and upkeep tips between studio visits.",
  },
];

export default function ServicingPage() {
  const reduceMotion = useReducedMotion();
  const [activeFocus, setActiveFocus] = useState(0);
  const [activePhase, setActivePhase] = useState(0);

  const currentFocus = focusAreas[activeFocus];
  const CurrentFocusIcon = currentFocus.Icon;

  return (
    <main className="bg-cream">
      <ServiceBanner variant="servicing" />

      {/* =========================================
          COLLAGE EDITORIAL HERO
      ========================================= */}

      <section className="relative overflow-hidden bg-cream pt-16 sm:pt-20">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-[-2%] top-20 hidden select-none font-heading text-[24rem] font-bold leading-none text-brand/[0.04] lg:block"
        >
          02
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
                Pet Grooming &amp; Servicing · Chennai
              </span>

              <h2 className="mt-5 font-heading text-5xl font-bold leading-[0.97] tracking-[-0.04em] text-brand sm:text-6xl xl:text-7xl">
                Looking good.
                <span className="mt-1.5 block font-medium italic text-gold-dark">
                  Feeling better.
                </span>
              </h2>

              <p className="mt-6 max-w-lg text-[15px] leading-[1.85] text-charcoal/80">
                A clean coat, fewer tangles and a calm visit shaped around your
                dog&apos;s pace. Tell us how they handle baths and brushing, and
                what they need from their next groom.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <EnquiryLink href={service.enquiry}>{service.cta}</EnquiryLink>
                <a
                  href="#focus-builder"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-brand underline underline-offset-4 hover:text-gold-dark"
                >
                  <span>Pick a grooming focus</span>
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
                  src="/images/gallery-04-cocker-groomed.png"
                  alt="Freshly groomed cocker spaniel"
                  fill
                  sizes="180px"
                  className="object-cover"
                />
              </div>

              {/* FLOATING BADGE */}
              <div className="absolute bottom-4 right-4 rounded-2xl border border-gold/40 bg-brand-dark px-4 py-3 text-cream shadow-xl sm:bottom-6 sm:right-6">
                <div className="flex items-center gap-2 text-xs font-bold text-[#edd097]">
                  <Scissors size={14} className="text-gold" />
                  Calm · Gentle · Unhurried
                </div>
                <div className="mt-0.5 text-[11px] text-cream/75">
                  One-on-one coat care studio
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
              Interactive Care Guide
            </span>
            <h2 className={`${heading} mt-2.5 text-brand`}>
              Which grooming care{" "}
              <span className="font-medium italic text-gold-dark">
                does your dog need?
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
                        Visit Preview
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
              Your Journey
            </span>
            <h2 className={`${heading} mt-2.5 text-white`}>
              A little pampering,{" "}
              <span className="font-medium italic text-[#edd097]">
                their way.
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
        title="A fresh start for their next adventure."
        description="Tell us about your dog’s coat and share a preferred appointment date."
      />
    </main>
  );
}
