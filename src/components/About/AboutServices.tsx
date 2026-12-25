"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, House, Scissors } from "lucide-react";
import { services } from "@/components/Services/services";

const easeOut = [0.22, 1, 0.36, 1] as const;

export default function AboutServices() {
  const reduceMotion = useReducedMotion();

  const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.16 },
    transition: { duration: 0.7, delay, ease: easeOut },
  });

  return (
    <section className="relative overflow-hidden border-t border-brand/[0.06] bg-[#f8f6ef] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10">
        <motion.div {...reveal()} className="max-w-3xl">
          <div className="text-[11px] font-bold uppercase tracking-[0.22em] text-gold-dark">
            Our Services
          </div>
          <h2 className="mt-3 font-heading text-[36px] font-bold leading-[1.08] tracking-[-0.04em] text-brand sm:text-[46px] lg:text-[50px]">
            Four Ways to Care{" "}<span className="font-medium italic text-gold-dark">for Your Dog.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-[14px] leading-[1.8] text-charcoal/72 sm:text-[15px]">
            Whether they need a fresh groom, a place to stay, help with everyday
            skills or a first dip, every visit starts with getting to know them.
          </p>
        </motion.div>

        <div className="mt-9 space-y-5 sm:mt-11 sm:space-y-7">
          <motion.article
            {...reveal(0.08)}
            className="group grid overflow-hidden rounded-[28px] border border-brand/10 bg-white shadow-[0_18px_55px_rgba(16,59,40,0.05)] lg:min-h-[310px] lg:grid-cols-[0.42fr_0.58fr] lg:items-center"
          >
            <div className="p-5 pb-0 sm:p-7 sm:pb-0 lg:p-8 lg:pr-4">
              <motion.div
                whileHover={reduceMotion ? undefined : { scale: 1.015, rotate: -0.35 }}
                transition={{ type: "spring", stiffness: 220, damping: 22 }}
                className="relative h-[245px] overflow-hidden rounded-[48%_48%_44%_44%] border border-gold/30 sm:h-[300px] lg:h-[250px]"
              >
                <Image
                  src="/images/about-service-boarding.png"
                  alt="Illustrative image of a golden retriever resting in a home-style room"
                  fill
                  sizes="(max-width: 1023px) 100vw, 430px"
                  className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.045]"
                />
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: reduceMotion ? 0 : 26 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, delay: 0.22, ease: easeOut }}
              className="px-6 py-8 sm:px-9 lg:px-10 lg:py-10"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#dcf6d8] px-3 py-1 text-[10px] font-bold text-brand">
                <House size={12} strokeWidth={1.8} />
                Primary Service
              </span>
              <h3 className="mt-4 font-heading text-3xl font-bold text-brand sm:text-[34px]">Pet Boarding</h3>
              <p className="mt-3 max-w-xl text-[14px] leading-[1.8] text-charcoal/72 sm:text-[15px]">
                A thoughtful boarding conversation shaped around familiar
                routines, individual needs and your preferred stay dates.
              </p>
              <Link
                href="/services/pet-boarding"
                className="mt-5 inline-flex items-center gap-2 text-[13px] font-bold text-gold-dark transition-colors hover:text-brand"
              >
                Explore Pet Boarding
                <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </motion.article>

          <motion.article
            {...reveal(0.1)}
            className="group grid overflow-hidden rounded-[28px] border border-brand/10 bg-[#e7f5df] shadow-[0_18px_55px_rgba(16,59,40,0.05)] lg:min-h-[310px] lg:grid-cols-[0.58fr_0.42fr] lg:items-center"
          >
            <motion.div
              initial={{ opacity: 0, x: reduceMotion ? 0 : -26 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, delay: 0.18, ease: easeOut }}
              className="px-6 py-8 sm:px-9 lg:px-10 lg:py-10"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1 text-[10px] font-bold text-white">
                <Scissors size={12} strokeWidth={1.8} />
                Primary Service
              </span>
              <h3 className="mt-4 font-heading text-3xl font-bold text-brand sm:text-[34px]">Pet Servicing</h3>
              <p className="mt-3 max-w-xl text-[14px] leading-[1.8] text-charcoal/72 sm:text-[15px]">
                Discuss your dog&apos;s coat, temperament and grooming needs before
                choosing the most suitable appointment.
              </p>
              <Link
                href="/services/pet-servicing"
                className="mt-5 inline-flex items-center gap-2 text-[13px] font-bold text-brand transition-colors hover:text-gold-dark"
              >
                Explore Pet Servicing
                <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>

            <div className="order-first p-5 pb-0 sm:p-7 sm:pb-0 lg:order-last lg:p-8 lg:pl-4">
              <motion.div
                whileHover={reduceMotion ? undefined : { scale: 1.015, rotate: 0.35 }}
                transition={{ type: "spring", stiffness: 220, damping: 22 }}
                className="relative h-[245px] overflow-hidden rounded-t-[999px] rounded-b-2xl border border-gold/35 sm:h-[300px] lg:h-[250px]"
              >
                <Image
                  src="/images/about-service-grooming.png"
                  alt="Illustrative image of a relaxed dog during a gentle grooming session"
                  fill
                  sizes="(max-width: 1023px) 100vw, 430px"
                  className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.045]"
                />
              </motion.div>
            </div>
          </motion.article>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {[services.training, services.swimming].map(({ label, description, href, icon: Icon }) => (
            <motion.article key={href} {...reveal()} className="rounded-[28px] border border-brand/10 bg-white p-7">
              <Icon size={26} className="text-gold-dark" aria-hidden="true" />
              <h3 className="mt-4 font-heading text-3xl font-bold text-brand">{label}</h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/75">{description}</p>
              <Link href={href} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-gold-dark hover:text-brand">
                Explore {label} <ArrowRight size={15} />
              </Link>
            </motion.article>
          ))}
        </div>

        <motion.div {...reveal(0.12)} className="mt-9">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 rounded-full border border-gold/70 px-6 py-3 text-[12px] font-bold text-brand transition-all duration-300 hover:border-brand hover:bg-brand hover:text-white"
          >
            Find the Right Visit
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
