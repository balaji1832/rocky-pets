"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import { contactNumber } from "@/lib/contact";

const questions = [
  {
    question: "How do I book dog boarding at Rocky?",
    answer:
      "Complete the booking enquiry with your preferred dates and your dog's care details. A stay is confirmed only after availability and requirements are agreed.",
  },
  {
    question: "Does submitting the form confirm my booking?",
    answer:
      "No. The form begins an enquiry only. It must also be connected to a verified enquiry destination before this website launches.",
  },
  {
    question: "Can I arrange a visit before booking a stay?",
    answer:
      "Use the enquiry form to ask whether a pre-booking visit is available. Please wait for confirmation before travelling.",
  },
  {
    question: "What should I include in my enquiry?",
    answer:
      "Please share your pet's name, breed, age, preferred dates, service needed and any relevant routine, temperament, health or coat-care details.",
  },
  {
    question: "How do I arrange a grooming appointment?",
    answer:
      "Select Pet Servicing in the enquiry form, add a preferred date and tell us about your dog's coat, temperament or sensitivities.",
  },
  {
    question: "How can I contact Rocky about availability?",
    answer:
      `Call or WhatsApp Rocky at ${contactNumber}. Share the service you need and your preferred dates so the team can check availability.`,
  },
];

const easeOut = [0.22, 1, 0.36, 1] as const;

export default function ContactFaq() {
  const [openIndex, setOpenIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="border-t border-brand/[0.06] bg-[#fbfaf5] px-5 py-16 sm:px-8 sm:py-20 lg:py-24"
      style={{
        backgroundImage: "radial-gradient(rgba(16,59,40,0.10) 0.7px, transparent 0.7px)",
        backgroundSize: "18px 18px",
      }}
    >
      <div className="mx-auto max-w-[920px]">
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: easeOut }}
          className="text-center"
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-dark">Questions &amp; Answers</p>
          <h2 className="mt-3 font-heading text-[38px] font-bold leading-tight tracking-[-0.035em] text-brand sm:text-[50px]">
            Booking, Visits &amp; Care <span className="font-medium italic text-gold-dark">Questions, Answered.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.08, ease: easeOut }}
          className="mt-8 border-t border-brand/10"
        >
          {questions.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question} className="border-b border-brand/10">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`contact-faq-answer-${index}`}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-5 py-5 text-left"
                >
                  <span className="font-heading text-[18px] font-bold text-brand sm:text-[20px]">{item.question}</span>
                  <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: reduceMotion ? 0 : 0.25 }}>
                    <ChevronDown size={17} className="text-gold-dark" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`contact-faq-answer-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.3, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-3xl pb-5 pr-8 text-[13px] leading-[1.8] text-charcoal/70 sm:text-[14px]">{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>

        <div className="mt-9 flex justify-center">
          <Link
            href="#booking-enquiry"
            className="group inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-[12px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-brand-dark"
          >
            Send an Enquiry
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
