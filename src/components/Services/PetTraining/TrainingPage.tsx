"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Target,
  Compass,
  Dog,
  Footprints,
  HeartHandshake,
} from "lucide-react";
import { services } from "../services";
import ServiceClosing from "../Shared/ServiceClosing";
import ServiceBanner from "../Shared/ServiceBanner";
import { container, EnquiryLink, heading } from "../Shared/ServiceVisuals";

const service = services.training;
const easeOutExpo = [0.22, 1, 0.36, 1] as const;

const faq = [
  [
    "At what age can my dog begin training?",
    "Early skills can start at home. For in-person sessions, share your puppy's age and ask Rocky what is suitable before arranging a visit.",
  ],
  [
    "Can adult dogs learn new habits?",
    "Yes. Their past experiences help shape where to start. Tell us what already works and where you would like help.",
  ],
  [
    "How long does dog training take?",
    "Progress varies by dog, goal and opportunities to practise. Ask the team what a realistic starting plan might look like.",
  ],
  [
    "Should we practise at home?",
    "Short, consistent practice can help a dog use familiar skills in everyday settings. Ask what to practise and how to tell when they need a break.",
  ],
  [
    "How do I enquire about training in Chennai?",
    "Select Pet Training and describe a daily situation you would like to improve. Include your dog's age and previous training experience.",
  ],
] as const;

const focusAreas = [
  {
    id: "lead",
    label: "Lead Manners",
    Icon: Footprints,
    summary: "Enjoy calmer walks on busy streets and familiar neighbourhood routes.",
    share: "Where walks feel hardest and what usually pulls your dog's focus.",
    firstStep: "Start with short, low-distraction reps and consistent cues.",
    homeTip: "Reward calm check-ins near the door before stepping outside.",
  },
  {
    id: "recall",
    label: "Recall & Settling",
    Icon: Compass,
    summary: "Build reliable responses and an easier time relaxing when guests visit.",
    share: "When they already respond well and when distractions take over.",
    firstStep: "Pair one clear cue with calm rewards in a quiet space first.",
    homeTip: "Keep practice upbeat and end while your dog is still eager.",
  },
  {
    id: "puppy",
    label: "Puppy Foundations",
    Icon: Dog,
    summary: "Set up household routines, confidence and gentle early habits.",
    share: "Your puppy's age, sleep schedule and what you want to tackle first.",
    firstStep: "Break learning into tiny, playful moments throughout the day.",
    homeTip: "Celebrate small wins and give plenty of restful breaks.",
  },
  {
    id: "confidence",
    label: "Confidence Building",
    Icon: HeartHandshake,
    summary: "Help hesitant dogs navigate new sounds, spaces and everyday moments.",
    share: "Situations that feel overwhelming and what comforts your dog most.",
    firstStep: "Move at your dog's comfort threshold—never rushed.",
    homeTip: "Let curiosity lead before asking for a new behaviour.",
  },
];

const phases = [
  {
    num: "01",
    title: "Spot one moment",
    copy: "Describe one everyday situation you want to make calmer and clearer.",
  },
  {
    num: "02",
    title: "Set a first goal",
    copy: "Discuss your dog's past experience and choose a realistic starting step.",
  },
  {
    num: "03",
    title: "Match the sessions",
    copy: "Ask which guided activities and training options fit your goals.",
  },
  {
    num: "04",
    title: "Build consistency",
    copy: "Take home simple, short practice habits that stick between visits.",
  },
];

export default function TrainingPage() {
  const reduceMotion = useReducedMotion();
  const [activeFocus, setActiveFocus] = useState(0);
  const [activePhase, setActivePhase] = useState(0);

  const currentFocus = focusAreas[activeFocus];
  const CurrentFocusIcon = currentFocus.Icon;

  return (
    <main className="bg-cream">
      <ServiceBanner variant="training" />

      {/* =========================================
          COLLAGE EDITORIAL HERO
      ========================================= */}

      <section className="relative overflow-hidden bg-cream pt-16 sm:pt-20">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-[-2%] top-20 hidden select-none font-heading text-[24rem] font-bold leading-none text-brand/[0.04] lg:block"
        >
          01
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
                Canine Coaching · Chennai
              </span>

              <h2 className="mt-5 font-heading text-5xl font-bold leading-[0.97] tracking-[-0.04em] text-brand sm:text-6xl xl:text-7xl">
                Everyday skills.
                <span className="mt-1.5 block font-medium italic text-gold-dark">
                  Lasting trust.
                </span>
              </h2>

              <p className="mt-6 max-w-lg text-[15px] leading-[1.85] text-charcoal/80">
                A calmer walk, a more reliable recall or an easier time settling
                at home. Start with a real moment you and your dog can work on
                together—patiently, clearly and at their pace.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <EnquiryLink href={service.enquiry}>{service.cta}</EnquiryLink>
                <a
                  href="#focus-builder"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-brand underline underline-offset-4 hover:text-gold-dark"
                >
                  <span>Pick a training focus</span>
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
                  className="object-cover object-[50%_24%]"
                />
              </div>

              {/* INSET PUPPY PHOTO */}
              <div className="absolute bottom-0 left-4 h-36 w-36 overflow-hidden rounded-[26px] border-4 border-cream shadow-xl sm:left-6 sm:h-44 sm:w-44">
                <Image
                  src="/images/gallery-08-puppy-play.png"
                  alt="Two puppies learning and playing outdoors"
                  fill
                  sizes="180px"
                  className="object-cover"
                />
              </div>

              {/* FLOATING BADGE */}
              <div className="absolute bottom-4 right-4 rounded-2xl border border-gold/40 bg-brand-dark px-4 py-3 text-cream shadow-xl sm:bottom-6 sm:right-6">
                <div className="flex items-center gap-2 text-xs font-bold text-[#edd097]">
                  <Target size={14} className="text-gold" />
                  Positive · Patient · Practical
                </div>
                <div className="mt-0.5 text-[11px] text-cream/75">
                  Built around daily life in Chennai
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
              Interactive Focus Guide
            </span>
            <h2 className={`${heading} mt-2.5 text-brand`}>
              Which everyday skill{" "}
              <span className="font-medium italic text-gold-dark">
                matters most right now?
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

            {/* LIVE STARTING PLAN PANEL */}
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
                        Starting Plan Preview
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
              Every dog has{" "}
              <span className="font-medium italic text-[#edd097]">
                their own pace.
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
        title="Start with one small step."
        description="Tell us about your dog and what you’d like to work on together."
      />
    </main>
  );
}
