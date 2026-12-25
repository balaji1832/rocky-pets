"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Heart,
  House,
  PawPrint,
  Scissors,
  ShieldCheck,
  Sparkles,
  Trees,
} from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";

/* =========================================
   HERO SHOWCASE SLIDES
========================================= */

const heroSlides = [
  {
    src: "/images/rocky-carousel-boarding.webp",
    alt: "A beagle and an Indian Spitz sharing a bed in a sunlit Chennai-style home",
    badge: "Dog Boarding",
    caption: "Comfort-led stay enquiries",
    icon: House,
  },
  {
    src: "/images/rocky-carousel-grooming.webp",
    alt: "A freshly groomed Yorkshire terrier sitting on a cream towel",
    badge: "Gentle Grooming",
    caption: "Thoughtful coat-care enquiries",
    icon: Scissors,
  },
  {
    src: "/images/rocky-carousel-garden.webp",
    alt: "A reddish-brown Vizsla trotting beside a leafy Chennai veranda",
    badge: "Everyday Joy",
    caption: "Space to move and explore",
    icon: Trees,
  },
];

const carePillars = [
  {
    title: "Dog Boarding",
    description:
      "Begin with your preferred dates, your dog's routine and the details that help them feel familiar.",
    icon: House,
    href: "/services/pet-boarding",
  },
  {
    title: "Gentle Grooming",
    description:
      "Discuss coat type, temperament and sensitivities before choosing the right grooming appointment.",
    icon: Scissors,
    href: "/services/pet-servicing",
  },
  {
    title: "Attentive Care",
    description:
      "A thoughtful approach shaped by the routine, preferences and care details you share with us.",
    icon: ShieldCheck,
    href: "/about",
  },
];

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

export default function HeroSection() {
  const reduceMotion = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  /* Pointer-based subtle parallax for the hero visual */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 22 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [2.5, -2.5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-2.5, 2.5]);

  useEffect(() => {
    if (reduceMotion || isPaused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4800);
    return () => clearInterval(timer);
  }, [isPaused, reduceMotion]);

  const handlePointerMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const currentSlide = heroSlides[activeSlide];
  const SlideIcon = currentSlide.icon;

  return (
    <section id="home" className="relative isolate w-full overflow-hidden bg-cream">
      {/* =========================================
          SWEEPING ORGANIC SAGE-LIGHT BACKDROP
      ========================================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Left-to-bottom sweeping organic curve inspired by reference */}
        <svg
          viewBox="0 0 1440 820"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            d="M0,0 L290,0 C250,240 430,490 880,585 C1140,640 1320,620 1440,580 L1440,820 L0,820 Z"
            fill="#e7ede1"
          />
        </svg>

        {/* Soft gold ambient glow */}
        <div
          className="
            absolute -left-24 top-28 size-[360px] rounded-full
            bg-gold/[0.08] blur-3xl
          "
        />
      </div>

      {/* =========================================
          FLOATING EDITORIAL ACCENTS
      ========================================= */}

      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion
            ? {}
            : { y: [0, -10, 0], rotate: [0, 6, 0] }
        }
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="
          pointer-events-none absolute left-[28%] top-[13%] z-10
          hidden text-sage/75 lg:block
        "
      >
        <PawPrint size={34} strokeWidth={1.5} />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion
            ? {}
            : { y: [0, 8, 0], rotate: [0, -6, 0] }
        }
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        className="
          pointer-events-none absolute bottom-[27%] left-[33%] z-10
          hidden text-gold/70 lg:block
        "
      >
        <Sparkles size={30} strokeWidth={1.5} />
      </motion.div>

      {/* =========================================
          MAIN HERO GRID
      ========================================= */}

      <div
        className="
          relative z-20 mx-auto grid max-w-[1400px]
          items-center gap-10 px-6 pb-20 pt-28
          sm:px-10 sm:pb-24 sm:pt-32
          lg:grid-cols-[0.92fr_1.08fr] lg:gap-12 lg:px-12 lg:pb-28 lg:pt-36
          xl:px-16
        "
      >
        {/* LEFT CONTENT */}

        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeOutExpo }}
          className="mx-auto flex w-full max-w-[580px] flex-col items-start lg:mx-0"
        >
          {/* LOCATION PILL */}

          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: easeOutExpo }}
            className="
              mb-5 inline-flex items-center gap-2 rounded-full
              border border-brand/[0.1] bg-white/80 px-4 py-1.5
              text-[11px] font-semibold uppercase tracking-[0.18em] text-brand
              shadow-[0_4px_16px_rgba(16,59,40,0.05)] backdrop-blur-md
            "
          >
            <PawPrint size={14} strokeWidth={1.9} className="text-gold-dark" />
            <span>Pet Boarding &amp; Grooming in Chennai</span>
          </motion.div>

          {/* HEADLINE */}

          <h1
            className="
              font-heading text-[clamp(2.75rem,5.4vw,5.25rem)]
              font-bold leading-[1.03] tracking-[-0.045em] text-brand
            "
          >
            <motion.span
              initial={{ opacity: 0, y: reduceMotion ? 0 : 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: easeOutExpo }}
              className="block"
            >
              Their Second Home.
            </motion.span>

            <motion.span
              initial={{ opacity: 0, y: reduceMotion ? 0 : 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: easeOutExpo }}
              className="mt-1.5 block font-medium italic text-gold-dark"
            >
              Your Peace of Mind.
            </motion.span>
          </h1>

          {/* SUBTITLE */}

          <motion.p
            initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34, ease: easeOutExpo }}
            className="
              mt-5 max-w-[440px] text-[14px] font-medium
              leading-[1.8] text-charcoal/80
              sm:mt-6 sm:text-[15px] lg:text-base
            "
          >
            Thoughtful dog boarding and professional pet grooming in Chennai,
            designed around comfort, familiar routines and the individual
            details that help your dog feel understood.
          </motion.p>

          {/* INTERACTIVE CTA ROW */}

          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.44, ease: easeOutExpo }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <Link
              href="/contact"
              className="
                group inline-flex items-center gap-3 rounded-full
                bg-brand px-7 py-3.5 text-[13px] font-semibold text-white
                shadow-[0_10px_28px_rgba(16,59,40,0.22)]
                transition-all duration-300
                hover:-translate-y-0.5 hover:bg-brand-dark
                hover:shadow-[0_14px_32px_rgba(16,59,40,0.28)]
                sm:px-8 sm:py-4 sm:text-sm
              "
            >
              <span>Book Now</span>
              <span
                className="
                  grid size-6 place-items-center rounded-full
                  bg-gold text-white transition-transform duration-300
                  group-hover:translate-x-0.5
                "
              >
                <ArrowRight size={14} strokeWidth={2.2} />
              </span>
            </Link>

            <Link
              href="/#services"
              className="
                group inline-flex items-center gap-2 rounded-full
                border border-brand/15 bg-white/85 px-6 py-3.5
                text-[13px] font-semibold text-brand
                backdrop-blur-md transition-all duration-300
                hover:-translate-y-0.5 hover:border-gold/50 hover:bg-white
                sm:px-7 sm:py-4 sm:text-sm
              "
            >
              <span>Explore Our Services</span>
              <ArrowRight
                size={16}
                strokeWidth={1.8}
                className="
                  text-gold-dark transition-transform duration-300
                  group-hover:translate-x-1
                "
              />
            </Link>
          </motion.div>

          {/* TRUST / TAGLINE */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.58 }}
            className="
              mt-8 flex items-center gap-3 text-[11px] font-semibold
              tracking-wide text-brand/75 sm:mt-10 sm:text-xs
            "
          >
            <span className="h-px w-8 bg-gold" />
            <span>A Home Away From Home</span>
            <Heart size={14} strokeWidth={1.9} className="text-gold" />
          </motion.div>
        </motion.div>

        {/* =========================================
            RIGHT INTERACTIVE ORGANIC SHOWCASE
        ========================================= */}

        <motion.div
          initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.95, y: reduceMotion ? 0 : 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.18, ease: easeOutExpo }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => {
            setIsPaused(false);
            handlePointerLeave();
          }}
          onMouseMove={handlePointerMove}
          style={
            reduceMotion
              ? undefined
              : { rotateX, rotateY, transformPerspective: 1100 }
          }
          className="relative mx-auto w-full max-w-[680px] lg:mx-0"
        >
          {/* DECORATIVE ORGANIC RING */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute -left-4 -top-4 -z-10
              size-24 rounded-full border border-gold/45
              sm:-left-6 sm:-top-6 sm:size-32
            "
          />

          {/* SOFT CURVED IMAGE CONTAINER (INSPIRED BY REFERENCE CUTOUT) */}
          <div
            className="
              relative overflow-hidden
              rounded-[36px] border-[5px] border-white/90
              bg-sage-light shadow-[0_28px_70px_rgba(16,59,40,0.16)]
              sm:rounded-[48px]
              lg:rounded-tl-[110px] lg:rounded-bl-[72px]
              lg:rounded-tr-[36px] lg:rounded-br-[48px]
            "
          >
            <div className="relative h-[340px] w-full sm:h-[430px] lg:h-[500px] xl:h-[540px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.src}
                  initial={{
                    opacity: 0,
                    scale: reduceMotion ? 1 : 1.04,
                  }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{
                    opacity: 0,
                    scale: reduceMotion ? 1 : 0.98,
                  }}
                  transition={{ duration: 0.55, ease: easeOutExpo }}
                  className="absolute inset-0"
                >
                  <Image
                    src={currentSlide.src}
                    alt={currentSlide.alt}
                    fill
                    priority
                    sizes="(max-width: 1023px) 100vw, 52vw"
                    className="object-cover object-center"
                  />
                </motion.div>
              </AnimatePresence>

              {/* SUBTLE BOTTOM GRADIENT FOR LEGIBILITY */}
              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute inset-x-0 bottom-0 h-32
                  bg-gradient-to-t from-brand-dark/55 via-brand-dark/15 to-transparent
                "
              />

              {/* FLOATING TOP-LEFT STATUS PILL */}
              <div
                className="
                  absolute left-4 top-4 z-20 flex items-center gap-2.5
                  rounded-full border border-white/60 bg-white/85
                  px-3.5 py-2 shadow-[0_8px_24px_rgba(16,59,40,0.12)]
                  backdrop-blur-md sm:left-6 sm:top-6
                "
              >
                <span className="grid size-7 place-items-center rounded-full bg-brand text-white">
                  <SlideIcon size={14} strokeWidth={1.9} />
                </span>
                <div className="pr-1">
                  <div className="text-[11px] font-bold leading-tight text-brand">
                    {currentSlide.badge}
                  </div>
                  <div className="text-[10px] font-medium text-charcoal/70">
                    {currentSlide.caption}
                  </div>
                </div>
              </div>

              {/* INTERACTIVE DOT INDICATORS (MATCHING REFERENCE PHOTO DOTS) */}
              <div
                role="tablist"
                aria-label="Hero showcase slides"
                className="
                  absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2
                  items-center gap-2 rounded-full border border-white/25
                  bg-brand-dark/45 px-3 py-1.5 backdrop-blur-md sm:bottom-5
                "
              >
                {heroSlides.map((slide, index) => {
                  const isCurrent = index === activeSlide;
                  return (
                    <button
                      key={slide.src}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      aria-label={`Show ${slide.badge}`}
                      onClick={() => setActiveSlide(index)}
                      className={`
                        h-2 rounded-full transition-all duration-300
                        ${
                          isCurrent
                            ? "w-6 bg-gold shadow-[0_0_8px_rgba(176,138,69,0.8)]"
                            : "w-2 bg-white/65 hover:bg-white"
                        }
                      `}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* =========================================
          WAVY TRANSITION INTO CRISP WHITE SECTION
      ========================================= */}

      <div aria-hidden="true" className="relative z-20 -mt-12 w-full leading-none sm:-mt-16">
        <svg
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          className="block h-14 w-full sm:h-20 lg:h-24"
        >
          <path
            d="M0,48 C260,110 520,5 820,48 C1080,86 1280,58 1440,24 L1440,110 L0,110 Z"
            fill="#ffffff"
          />
        </svg>
      </div>

      {/* =========================================
          LOWER EDITORIAL PILLARS (LIKE REFERENCE)
      ========================================= */}

      <div className="relative z-20 bg-white pb-16 pt-4 sm:pb-20 sm:pt-6">
        {/* Subtle decorative paw clusters matching reference lower accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] top-2 hidden text-sage-light lg:block"
        >
          <PawPrint size={46} strokeWidth={1.5} />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[7%] top-8 hidden text-gold/25 lg:block"
        >
          <Sparkles size={34} strokeWidth={1.5} />
        </div>

        <div className="mx-auto max-w-[1260px] px-6 sm:px-10">
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
            className="mx-auto mb-10 max-w-xl text-center sm:mb-12"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
              The Rocky Standard
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-[-0.03em] text-brand sm:text-4xl">
              What Comfort-First Care Includes
            </h2>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {carePillars.map(({ title, description, icon: Icon, href }, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: reduceMotion ? 0 : idx * 0.1,
                  ease: easeOutExpo,
                }}
              >
                <Link
                  href={href}
                  className="
                    group flex h-full flex-col justify-between
                    rounded-[24px] border border-brand/[0.08]
                    bg-cream/55 p-6 transition-all duration-300
                    hover:-translate-y-1 hover:border-gold/40
                    hover:bg-white hover:shadow-[0_18px_45px_rgba(16,59,40,0.08)]
                    sm:p-7
                  "
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className="
                          grid size-11 place-items-center rounded-2xl
                          bg-sage-light text-brand transition-colors duration-300
                          group-hover:bg-brand group-hover:text-white
                        "
                      >
                        <Icon size={20} strokeWidth={1.7} />
                      </span>
                      <ArrowRight
                        size={16}
                        className="
                          text-gold opacity-60 transition-all duration-300
                          group-hover:translate-x-1 group-hover:opacity-100
                        "
                      />
                    </div>

                    <h3 className="mt-5 font-heading text-xl font-semibold text-brand">
                      {title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.75] text-charcoal/75">
                      {description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
