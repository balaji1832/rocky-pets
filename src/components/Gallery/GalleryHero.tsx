"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight, Images, PawPrint } from "lucide-react";

const easeOut = [0.22, 1, 0.36, 1] as const;

export default function GalleryHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden bg-cream px-5 pb-16 pt-[126px] sm:px-8 sm:pb-20 sm:pt-[142px] lg:pb-24"
      style={{
        backgroundImage: "radial-gradient(rgba(16,59,40,0.10) 0.7px, transparent 0.7px)",
        backgroundSize: "18px 18px",
      }}
    >
      <div className="absolute -right-36 top-12 size-[430px] rounded-full bg-sage-light/70 blur-3xl" />
      <div className="relative mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: reduceMotion ? 0 : -28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: easeOut }}
        >
          <nav aria-label="Breadcrumb">
            <ol className="flex w-fit items-center gap-1 rounded-full border border-brand/10 bg-white/90 px-3.5 py-1.5 text-[10px] font-semibold text-charcoal/75 shadow-sm backdrop-blur">
              <li><Link href="/" className="hover:text-brand">Home</Link></li>
              <li aria-hidden="true"><ChevronRight size={11} className="text-gold-dark" /></li>
              <li aria-current="page" className="text-brand">Gallery</li>
            </ol>
          </nav>

          <div className="mt-7 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-gold-dark">
            <Images size={14} />
            Dog Boarding &amp; Grooming Gallery
          </div>
          <h1 className="mt-4 font-heading text-[52px] font-bold leading-[0.98] tracking-[-0.05em] text-brand sm:text-[70px] lg:text-[78px]">
            A Little Look Into<br />
            <span className="font-medium italic text-gold-dark">Life at Rocky.</span>
          </h1>
          <p className="mt-6 max-w-xl text-[14px] leading-[1.85] text-charcoal/72 sm:text-[16px]">
            A warm visual introduction to the feeling behind Rocky&apos;s dog
            boarding and pet grooming approach in Chennai: comfort, character,
            playful energy and quiet rest.
          </p>
          <div className="mt-8 flex items-center gap-4">
            <span className="grid size-11 place-items-center rounded-full bg-brand text-white shadow-[0_10px_25px_rgba(16,59,40,0.18)]">
              <PawPrint size={18} />
            </span>
            <div>
              <div className="font-heading text-2xl font-bold text-brand">10 Visual Stories</div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.15em] text-charcoal/50">Boarding · Grooming · Everyday Joy</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: easeOut }}
          className="relative mx-auto h-[430px] w-full max-w-[650px] sm:h-[530px]"
        >
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, -7, 0], rotate: [-2.5, -1.5, -2.5] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-0 top-8 h-[68%] w-[54%] overflow-hidden rounded-[130px_28px_28px_28px] border-[6px] border-white shadow-[0_24px_65px_rgba(16,59,40,0.18)]"
          >
            <Image src="/images/gallery-01-indie-courtyard.png" alt="Illustrative image of an Indian pariah dog in a jasmine courtyard" fill priority sizes="330px" className="object-cover" />
          </motion.div>
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, 8, 0], rotate: [2, 3, 2] }}
            transition={{ duration: 6.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-0 top-0 h-[51%] w-[52%] overflow-hidden rounded-[28px_120px_28px_28px] border-[6px] border-white shadow-[0_24px_65px_rgba(16,59,40,0.16)]"
          >
            <Image src="/images/gallery-02-golden-garden.png" alt="Illustrative image of a golden retriever running through a garden" fill priority sizes="320px" className="object-cover" />
          </motion.div>
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, -5, 0], rotate: [1, 0, 1] }}
            transition={{ duration: 5.7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-0 right-[8%] h-[48%] w-[52%] overflow-hidden rounded-[28px_28px_110px_28px] border-[6px] border-white shadow-[0_24px_65px_rgba(16,59,40,0.18)]"
          >
            <Image src="/images/gallery-09-indie-puppies.png" alt="Illustrative image of two indie puppies sleeping together" fill sizes="320px" className="object-cover" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
