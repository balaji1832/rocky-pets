"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FormEvent, useState } from "react";
import { serviceList } from "@/components/Services/services";

const easeOut = [0.22, 1, 0.36, 1] as const;

const inputClass =
  "h-11 w-full rounded-xl border border-brand/10 bg-[#f7f5ee] px-4 text-[12px] text-charcoal outline-none transition focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/15";

export default function BookingEnquiry({ selectedService = "" }: { selectedService?: string }) {
  const reduceMotion = useReducedMotion();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="booking-enquiry"
      className="scroll-mt-28 bg-cream px-5 py-16 sm:px-8 sm:py-20 lg:py-24"
      style={{
        backgroundImage: "radial-gradient(rgba(16,59,40,0.10) 0.7px, transparent 0.7px)",
        backgroundSize: "18px 18px",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: reduceMotion ? 0 : 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8, ease: easeOut }}
        className="mx-auto grid max-w-[1240px] overflow-hidden rounded-[28px] border border-gold/55 bg-white shadow-[0_24px_65px_rgba(16,59,40,0.08)] lg:grid-cols-[0.42fr_0.58fr]"
      >
        <div className="relative overflow-hidden bg-brand px-7 py-10 text-white sm:px-10 lg:px-12">
          <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-sage-light">Booking Enquiry</p>
          <h2 className="mt-3 font-heading text-[38px] font-bold leading-[1.04] tracking-[-0.035em] sm:text-[46px]">
            Tell Us About<br /><span className="font-medium italic text-[#f0c978]">Your Furry Friend.</span>
          </h2>
          <p className="mt-8 max-w-md text-[12px] leading-[1.75] text-white/82 sm:text-[13px]">
            Share your dog&apos;s routine, service needs and preferred dates. We&apos;ll
            use those details to discuss availability and help you plan their visit.
          </p>

          <motion.div
            whileHover={reduceMotion ? undefined : { y: -5 }}
            transition={{ type: "spring", stiffness: 240, damping: 22 }}
            className="group relative mt-9 h-[260px] overflow-hidden rounded-t-[999px] rounded-b-xl border border-gold/65 sm:h-[310px]"
          >
            <Image
              src="/images/contact-booking-beagle.png"
              alt="Illustrative image of a beagle sleeping in a home-style room"
              fill
              sizes="(max-width: 1023px) 90vw, 430px"
              className="object-cover object-center transition-transform duration-[1400ms] ease-out group-hover:scale-[1.045]"
            />
          </motion.div>
          <p className="mt-5 text-center font-heading text-[18px] font-semibold italic text-[#f0c978]">
            “The right details begin a better conversation.”
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-10 lg:p-12">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="space-y-2 text-[10px] font-bold text-brand">
              Your Name *
              <input required name="parentName" autoComplete="name" placeholder="Enter your name" className={inputClass} />
            </label>
            <label className="space-y-2 text-[10px] font-bold text-brand">
              Phone Number *
              <input required name="phone" type="tel" autoComplete="tel" placeholder="Enter your mobile number" className={inputClass} />
            </label>
            <label className="space-y-2 text-[10px] font-bold text-brand">
              Email Address
              <input name="email" type="email" autoComplete="email" placeholder="Enter your email address" className={inputClass} />
            </label>
            <label className="space-y-2 text-[10px] font-bold text-brand">
              Pet&apos;s Name *
              <input required name="petName" placeholder="What's your pet's name?" className={inputClass} />
            </label>
            <label className="space-y-2 text-[10px] font-bold text-brand">
              Pet Breed
              <input name="breed" placeholder="Enter your pet's breed" className={inputClass} />
            </label>
            <label className="space-y-2 text-[10px] font-bold text-brand">
              Pet Age
              <input name="age" placeholder="Enter your pet's age" className={inputClass} />
            </label>
            <label className="space-y-2 text-[10px] font-bold text-brand">
              Service Required *
              <select required name="service" defaultValue={selectedService} className={inputClass}>
                <option value="" disabled>Choose a service</option>
                {serviceList.map(({ label }) => (
                  <option key={label}>{label}</option>
                ))}
                <option>General Enquiry</option>
              </select>
            </label>
            <label className="space-y-2 text-[10px] font-bold text-brand">
              Preferred Date
              <input name="preferredDate" type="date" className={inputClass} />
            </label>
            <label className="space-y-2 text-[10px] font-bold text-brand">
              Check-In Date
              <input name="checkInDate" type="date" className={inputClass} />
            </label>
            <label className="space-y-2 text-[10px] font-bold text-brand">
              Check-Out Date
              <input name="checkOutDate" type="date" className={inputClass} />
            </label>
          </div>

          <label className="mt-5 block space-y-2 text-[10px] font-bold text-brand">
            Additional Requirements
            <textarea
              name="message"
              rows={4}
              placeholder="Tell us about your pet's needs or any questions you have."
              className="w-full resize-y rounded-xl border border-brand/10 bg-[#f7f5ee] px-4 py-3 text-[12px] font-normal text-charcoal outline-none transition focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/15"
            />
          </label>

          <button
            type="submit"
            className="group mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-[12px] font-bold text-brand-dark shadow-[0_10px_24px_rgba(176,138,69,0.2)] transition-all hover:-translate-y-0.5 hover:bg-brand hover:text-white"
          >
            Send Booking Enquiry
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </button>

          <p className="mt-4 text-[10px] leading-[1.6] text-charcoal/55">
            Submitting an enquiry does not confirm a reservation. Website preview:
            the form must be connected to a verified enquiry destination before launch.
          </p>

          {submitted && (
            <motion.div
              initial={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              role="status"
              className="mt-5 flex items-start gap-2 rounded-xl bg-sage-light p-4 text-[12px] font-semibold text-brand"
            >
              <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
              Your form is complete, but this website preview has not sent the details.
              Connect a verified enquiry destination before launch.
            </motion.div>
          )}
        </form>
      </motion.div>
    </section>
  );
}
