"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronRight, Sparkles } from "lucide-react";

const easeOut = [0.22, 1, 0.36, 1] as const;

export default function ContactHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden border-b border-brand/[0.07] bg-cream pt-[112px] sm:pt-[124px]"
      style={{
        backgroundImage: "radial-gradient(rgba(16,59,40,0.10) 0.7px, transparent 0.7px)",
        backgroundSize: "18px 18px",
      }}
    >
      <div className="mx-auto grid min-h-[580px] max-w-[1440px] lg:grid-cols-[1.12fr_0.88fr]">
        <motion.div
          initial={{ opacity: 0, x: reduceMotion ? 0 : -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: easeOut }}
          className="flex flex-col justify-center px-5 py-14 sm:px-10 lg:px-14 xl:px-20"
        >
          <nav aria-label="Breadcrumb">
            <ol className="flex w-fit items-center gap-1 rounded-full border border-brand/10 bg-white/90 px-3.5 py-1.5 text-[10px] font-semibold text-charcoal/75 shadow-sm backdrop-blur">
              <li><Link href="/" className="hover:text-brand">Home</Link></li>
              <li aria-hidden="true"><ChevronRight size={11} className="text-gold-dark" /></li>
              <li aria-current="page" className="text-brand">Contact Us</li>
            </ol>
          </nav>

          <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.18em] text-gold-dark">
            Dog Boarding &amp; Pet Grooming Enquiries in Chennai
          </p>
          <h1 className="mt-4 font-heading text-[46px] font-bold leading-[1.02] tracking-[-0.045em] text-brand sm:text-[64px] lg:text-[70px]">
            Let&apos;s Plan <span className="font-medium italic text-gold-dark">Their Next Stay.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-[14px] leading-[1.8] text-charcoal/72 sm:text-[16px]">
            Tell us about your dog, the care you need and your preferred dates.
            Start an enquiry for dog boarding or pet grooming in Chennai, and
            share the details that will help guide the next conversation.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href="#booking-enquiry"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-[12px] font-bold text-brand-dark shadow-[0_10px_24px_rgba(176,138,69,0.22)] transition-all hover:-translate-y-0.5 hover:bg-gold-dark hover:text-white"
            >
              Send an Enquiry
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </a>
            <Link
              href="/#services"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-gold/65 bg-white/70 px-6 py-3.5 text-[12px] font-bold text-brand transition-all hover:-translate-y-0.5 hover:border-brand hover:bg-white"
            >
              Explore Our Services
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: reduceMotion ? 0 : 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.08, ease: easeOut }}
          className="relative flex min-h-[430px] items-center justify-center overflow-hidden rounded-tl-[56px] bg-[#dce7d9] px-7 py-14 sm:px-12 lg:min-h-full lg:rounded-tl-[70px]"
        >
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, -7, 0], rotate: [0, 2, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-7 top-8 text-gold sm:left-12 sm:top-12"
          >
            <Sparkles size={30} strokeWidth={1.2} />
          </motion.div>
          <div className="group relative aspect-[1.38/1] w-full max-w-[580px] overflow-hidden rounded-[50%] border-2 border-white p-1.5 shadow-[0_24px_60px_rgba(16,59,40,0.16)] ring-1 ring-gold/65">
            <div className="relative size-full overflow-hidden rounded-[50%]">
              <Image
                src="/images/contact-hero-dogs.png"
                alt="Illustrative image of a golden retriever and Indian pariah dog in a Chennai garden"
                fill
                priority
                sizes="(max-width: 1023px) 90vw, 42vw"
                className="object-cover object-center transition-transform duration-[1400ms] ease-out group-hover:scale-[1.045]"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
