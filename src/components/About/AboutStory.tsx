"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { PawPrint } from "lucide-react";

const easeOut = [0.22, 1, 0.36, 1] as const;

export default function AboutStory() {
  const reduceMotion = useReducedMotion();
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.22 },
    transition: { duration: 0.7, delay, ease: easeOut },
  });

  return (
    <section
      className="relative isolate overflow-hidden bg-cream py-16 sm:py-20 lg:py-28"
      style={{
        backgroundImage: "radial-gradient(rgba(16,59,40,0.11) 0.75px, transparent 0.75px)",
        backgroundSize: "18px 18px",
      }}
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-cream/45 via-cream/85 to-cream" />

      <div className="mx-auto grid max-w-[1340px] items-center gap-12 px-5 sm:px-10 lg:grid-cols-[0.98fr_1.02fr] lg:gap-16 lg:px-12 xl:gap-20">
        <div className="order-2 lg:order-1">
          <motion.div {...rise(0)} className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-gold-dark">
            <span className="h-px w-7 bg-gold" />
            <span>Who We Are</span>
          </motion.div>

          <motion.h1 {...rise(0.08)} className="mt-4 max-w-[560px] font-heading text-[38px] font-bold leading-[1.05] tracking-[-0.045em] text-brand sm:text-5xl lg:text-[56px]">
            A Second Home,<br />
            <span className="font-medium italic text-gold-dark">Built Around Them.</span>
          </motion.h1>

          <motion.div {...rise(0.16)} className="mt-7 max-w-[620px] space-y-4 text-[14px] leading-[1.85] text-charcoal/76 sm:text-[15px]">
            <p>
              Rocky is a Chennai dog boarding and pet grooming brand built on a
              simple belief: understanding pets comes first. Their habits,
              comfort cues and care needs all deserve a thoughtful conversation.
            </p>
            <p>
              Whether you are travelling or planning a grooming appointment,
              our approach starts with the familiar details that can make an
              unfamiliar experience feel more considered.
            </p>
          </motion.div>

          <motion.blockquote {...rise(0.24)} className="mt-7 border-l-2 border-gold pl-5 font-heading text-[18px] font-semibold italic leading-relaxed text-gold-dark sm:text-[20px]">
            “Understanding pets comes first.”
          </motion.blockquote>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.85, delay: 0.08, ease: easeOut }}
          className="relative order-1 mx-auto flex w-full max-w-[610px] items-end justify-center gap-3 sm:gap-5 lg:order-2"
        >
          <div className="group relative h-[330px] w-[54%] overflow-hidden rounded-t-[999px] border border-gold/30 bg-sage-light shadow-[0_22px_55px_rgba(16,59,40,0.13)] sm:h-[430px]">
            <Image
              src="/images/about-story-care-v2.png"
              alt="Illustrative image of two dogs relaxing in a warm home setting"
              fill
              sizes="(max-width: 1023px) 48vw, 300px"
              className="object-cover object-[50%_46%] transition-transform duration-1000 ease-out group-hover:scale-[1.035]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand/12 via-transparent to-transparent" />
          </div>

          <motion.div
            whileHover={reduceMotion ? undefined : { y: -7, rotate: -0.5 }}
            transition={{ type: "spring", stiffness: 240, damping: 20 }}
            className="group relative mb-5 h-[210px] w-[42%] overflow-hidden rounded-[38%_38%_22%_38%] border-[5px] border-cream bg-sage-light shadow-[0_18px_44px_rgba(16,59,40,0.16)] sm:h-[290px]"
          >
            <Image
              src="/images/about-story-garden-v2.png"
              alt="Illustrative image of an Indian pariah dog and golden retriever in a leafy garden"
              fill
              sizes="(max-width: 1023px) 38vw, 250px"
              className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
            />
          </motion.div>

          <motion.span
            aria-hidden="true"
            animate={reduceMotion ? undefined : { y: [0, -6, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-[4%] top-[3%] grid size-11 place-items-center rounded-full border border-gold/30 bg-white text-gold-dark shadow-lg sm:size-12 lg:right-0"
          >
            <PawPrint size={19} strokeWidth={1.7} />
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}
