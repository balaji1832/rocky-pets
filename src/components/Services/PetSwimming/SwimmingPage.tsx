"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Footprints,
  HeartHandshake,
  MessageCircle,
  Waves,
} from "lucide-react";
import { services } from "../services";
import ServiceClosing from "../Shared/ServiceClosing";
import ServiceBanner from "../Shared/ServiceBanner";
import { container, EnquiryLink, heading } from "../Shared/ServiceVisuals";

const swimService = services.swimming;
const easeOutExpo = [0.22, 1, 0.36, 1] as const;

const faq = [
  [
    "Can every dog swim?",
    "Suitability varies. Tell Rocky about your dog's age, comfort in water and health history. If you have a health concern, speak to your vet before arranging a session.",
  ],
  [
    "What if my dog has never been in water?",
    "Tell the team when you enquire. Ask how a first visit would work and how they assess whether your dog is ready to continue.",
  ],
  [
    "How long does a session last?",
    "Ask Rocky about current session arrangements. The right amount of activity depends on your dog and how they respond.",
  ],
  [
    "What should I share before booking?",
    "Include past experience in water, any recent illness or injuries, and how your dog normally responds to unfamiliar activities.",
  ],
  [
    "How do I enquire about dog swimming in Chennai?",
    "Choose Pet Swimming in the enquiry form and share a preferred date. The team can discuss suitability and confirm availability.",
  ],
] as const;

const focusAreas = [
  {
    id: "beginner",
    label: "First-Time Splash",
    Icon: Waves,
    summary: "Gentle, gradual water introductions paced strictly to your dog's comfort.",
    share: "Whether your dog seeks out water, hesitates at the edge or stays dry.",
    firstStep: "Let your dog explore calmly at their own pace with patient supervision.",
    homeTip: "Praise curiosity around shallow water or bath time without rushing.",
  },
  {
    id: "suitability",
    label: "Comfort & Suitability",
    Icon: Footprints,
    summary: "Make sure swimming fits your dog's age, energy and current health.",
    share: "Age, breed, activity level and any recent illness or injuries.",
    firstStep: "Speak to your vet first if you have any health concerns before booking.",
    homeTip: "Watch how quickly your dog tires during warm outdoor play.",
  },
  {
    id: "confidence",
    label: "Play & Fitness",
    Icon: HeartHandshake,
    summary: "A refreshing change of pace for dogs who already love being in the water.",
    share: "Past swim experience and how long your dog comfortably stays active.",
    firstStep: "Pair playful water time with steady rest breaks and fresh hydration.",
    homeTip: "Keep post-swim time calm and cosy while their coat dries.",
  },
  {
    id: "visit",
    label: "Plan the Visit",
    Icon: MessageCircle,
    summary: "Clear expectations on session flow, packing and rest breaks.",
    share: "Your preferred date and any questions about supervision or towels.",
    firstStep: "Ask how the session is organised and when pauses are offered.",
    homeTip: "Bring an easy treat and familiar lead for a relaxed arrival.",
  },
];

const phases = [
  {
    num: "01",
    title: "Share water comfort",
    copy: "Tell us if your dog is a curious beginner or an eager swimmer.",
  },
  {
    num: "02",
    title: "Check suitability",
    copy: "Share age, health notes and past experiences before booking.",
  },
  {
    num: "03",
    title: "Ease in gently",
    copy: "Start with calm supervision, gradual steps and plenty of breaks.",
  },
  {
    num: "04",
    title: "Dry off & relax",
    copy: "End on a happy note with cosy rest after their refreshing splash.",
  },
];

export default function SwimmingPage() {
  const reduceMotion = useReducedMotion();
  const [activeFocus, setActiveFocus] = useState(0);
  const [activePhase, setActivePhase] = useState(0);

  const currentFocus = focusAreas[activeFocus];
  const CurrentFocusIcon = currentFocus.Icon;

  return (
    <main className="bg-cream">
      <ServiceBanner variant="swimming" />

      {/* =========================================
          COLLAGE EDITORIAL HERO
      ========================================= */}

      <section className="relative overflow-hidden bg-cream pt-16 sm:pt-20">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-[-2%] top-20 hidden select-none font-heading text-[24rem] font-bold leading-none text-brand/[0.04] lg:block"
        >
          04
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
                Dog Swimming &amp; Hydro-Play · Chennai
              </span>

              <h2 className="mt-5 font-heading text-5xl font-bold leading-[0.97] tracking-[-0.04em] text-brand sm:text-6xl xl:text-7xl">
                Ready for
                <span className="mt-1.5 block font-medium italic text-gold-dark">
                  a little splash?
                </span>
              </h2>

              <p className="mt-6 max-w-lg text-[15px] leading-[1.85] text-charcoal/80">
                For dogs who enjoy the water, a swim can be a refreshing change
                of pace. Start by talking through how your dog feels around
                water and what suits their comfort.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <EnquiryLink href={swimService.enquiry}>
                  {swimService.cta}
                </EnquiryLink>
                <a
                  href="#focus-builder"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-brand underline underline-offset-4 hover:text-gold-dark"
                >
                  <span>Explore swim guide</span>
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
                  src={swimService.image}
                  alt={swimService.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 48vw, 94vw"
                  className="object-cover object-[60%_48%]"
                />
              </div>

              {/* INSET PHOTO */}
              <div className="absolute bottom-0 left-4 h-36 w-36 overflow-hidden rounded-[26px] border-4 border-cream shadow-xl sm:left-6 sm:h-44 sm:w-44">
                <Image
                  src="/images/gallery-05-labrador-swim.png"
                  alt="Chocolate Labrador playing in water"
                  fill
                  sizes="180px"
                  className="object-cover"
                />
              </div>

              {/* FLOATING BADGE */}
              <div className="absolute bottom-4 right-4 rounded-2xl border border-gold/40 bg-brand-dark px-4 py-3 text-cream shadow-xl sm:bottom-6 sm:right-6">
                <div className="flex items-center gap-2 text-xs font-bold text-[#edd097]">
                  <Waves size={14} className="text-gold" />
                  Safe · Guided · Playful
                </div>
                <div className="mt-0.5 text-[11px] text-cream/75">
                  Confidence one splash at a time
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
              Interactive Swim Guide
            </span>
            <h2 className={`${heading} mt-2.5 text-brand`}>
              Confidence comes{" "}
              <span className="font-medium italic text-gold-dark">
                one splash at a time.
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
                        Session Preview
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
                    <EnquiryLink href={swimService.enquiry}>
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
              Before Their First Dip
            </span>
            <h2 className={`${heading} mt-2.5 text-white`}>
              A different way{" "}
              <span className="font-medium italic text-[#edd097]">to play.</span>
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
        service={swimService}
        faq={faq}
        title="Make their next adventure a splash."
        description="Tell us about their water experience, comfort and preferred dates."
      />
    </main>
  );
}
