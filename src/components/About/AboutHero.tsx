"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { useRef } from "react";

const easeOut = [0.22, 1, 0.36, 1] as const;

export default function AboutHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 34]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.025, reduceMotion ? 1.025 : 1.08]);

  return (
    <section
      ref={sectionRef}
      aria-label="About Rocky"
      className="relative overflow-hidden bg-brand"
    >
      <motion.div
        initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.025 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: easeOut }}
        className="relative h-[76svh] min-h-[590px] max-h-[760px] overflow-hidden sm:h-[72svh] lg:h-[650px] lg:min-h-0"
      >
        <motion.div style={{ y: imageY, scale: imageScale }} className="absolute -inset-y-10 inset-x-0">
          <picture>
            <source media="(max-width: 639px)" srcSet="/images/about-hero-dogs-mobile-v3.png" />
            <Image
              src="/images/about-hero-dogs-desktop-v3.png"
              alt="Illustrative image of four dogs enjoying a leafy Chennai garden"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[50%_48%] sm:object-center"
            />
          </picture>
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-r from-brand/55 via-brand/5 to-transparent sm:from-brand/35" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-brand/25 to-transparent" />

        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, x: reduceMotion ? 0 : -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.65, ease: easeOut }}
          className="absolute bottom-[74px] left-5 z-30 sm:bottom-[84px] sm:left-10 lg:left-[max(3rem,calc((100vw-1340px)/2))]"
        >
          <ol className="flex items-center gap-1 rounded-full border border-white/60 bg-white/92 px-4 py-2 text-[11px] font-semibold text-charcoal shadow-[0_8px_24px_rgba(8,40,26,0.14)] backdrop-blur-md sm:text-xs">
            <li>
              <Link href="/" className="transition-colors hover:text-gold-dark">Home</Link>
            </li>
            <li aria-hidden="true"><ChevronRight size={13} className="text-gold-dark" /></li>
            <li aria-current="page" className="text-brand">About</li>
          </ol>
        </motion.nav>

        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-[-1px] z-20 h-[62px] sm:h-[78px] lg:h-[92px]">
          <svg
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <path
              d="M0 48C188 27 340 65 532 53C743 39 871 18 1059 35C1217 50 1325 47 1440 27V100H0Z"
              fill="#f8f6ef"
            />
          </svg>
        </div>
      </motion.div>
    </section>
  );
}
