"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const easeOut = [0.22, 1, 0.36, 1] as const;

export default function AboutPurpose() {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <section className="border-t border-brand/[0.06] bg-cream px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1240px]">
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: easeOut }}
            className="text-center"
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-dark">Purpose &amp; Direction</p>
            <h2 className="mt-3 font-heading text-[35px] font-bold leading-tight tracking-[-0.035em] text-brand sm:text-[46px]">
              Good Care Begins <span className="font-medium italic text-gold-dark">With Understanding.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.8, delay: 0.08, ease: easeOut }}
            className="mt-9 grid overflow-hidden rounded-[28px] border border-gold/45 bg-white shadow-[0_18px_55px_rgba(16,59,40,0.06)] md:grid-cols-[1fr_0.42fr_1fr]"
          >
            <motion.article
              initial={{ opacity: 0, x: reduceMotion ? 0 : -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.18, ease: easeOut }}
              className="flex min-h-[240px] flex-col justify-center px-7 py-9 sm:px-10 md:min-h-[270px] lg:px-12"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold-dark">01 / Our Mission</p>
              <h3 className="mt-5 font-heading text-[28px] font-bold text-brand">Our Mission</h3>
              <p className="mt-3 max-w-md text-[13px] leading-[1.8] text-charcoal/72 sm:text-[14px]">
                To provide thoughtful dog boarding and pet grooming that begins
                with the individual: their routine, temperament, comfort cues
                and the information their family shares.
              </p>
            </motion.article>

            <div className="relative min-h-[300px] overflow-hidden md:min-h-[270px]">
              <Image
                src="/images/about-purpose-dogs.png"
                alt="Illustrative image of three dogs resting together indoors"
                fill
                sizes="(max-width: 767px) 100vw, 260px"
                className="object-cover object-center transition-transform duration-[1400ms] ease-out hover:scale-[1.045]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand/10 via-transparent to-transparent" />
            </div>

            <motion.article
              initial={{ opacity: 0, x: reduceMotion ? 0 : 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.22, ease: easeOut }}
              className="flex min-h-[240px] flex-col justify-center bg-[#94b295] px-7 py-9 sm:px-10 md:min-h-[270px] lg:px-12"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand">02 / Our Vision</p>
              <h3 className="mt-5 font-heading text-[28px] font-bold text-brand-dark">Our Vision</h3>
              <p className="mt-3 max-w-md text-[13px] leading-[1.8] text-brand-dark/80 sm:text-[14px]">
                To make dog boarding and grooming feel more considered for
                Chennai pet parents by placing comfort, communication and
                individual needs at the heart of every enquiry.
              </p>
            </motion.article>
          </motion.div>
        </div>
      </section>

      <section
        className="relative overflow-hidden border-y border-brand/[0.06] bg-[#fbfaf5] px-5 py-16 text-center sm:px-8 sm:py-20"
        style={{
          backgroundImage: "radial-gradient(rgba(16,59,40,0.11) 0.7px, transparent 0.7px)",
          backgroundSize: "18px 18px",
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.75, ease: easeOut }}
          className="relative mx-auto max-w-3xl"
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-dark">Our Brand Promise</p>
          <h2 className="mt-4 font-heading text-[36px] font-bold leading-tight tracking-[-0.035em] text-brand sm:text-[50px]">
            The Little Things <span className="font-medium italic text-gold-dark">Make a Difference.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[13px] leading-[1.8] text-charcoal/72 sm:text-[15px]">
            A familiar word, a known routine or a little extra context can help
            shape a more thoughtful experience. That is why good questions come
            before quick assumptions.
          </p>
          <motion.div
            whileHover={reduceMotion ? undefined : { scale: 1.025 }}
            transition={{ type: "spring", stiffness: 280, damping: 20 }}
            className="mx-auto mt-6 w-fit rounded-full bg-brand px-7 py-2.5 font-heading text-[16px] font-semibold italic text-white shadow-[0_10px_25px_rgba(16,59,40,0.16)] sm:text-[18px]"
          >
            Their Routine. Their Comfort. Our Starting Point.
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
