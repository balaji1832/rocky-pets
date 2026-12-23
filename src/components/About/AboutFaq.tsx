"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const questions = [
  {
    question: "What is Rocky Pets?",
    answer:
      "Rocky is a pet care brand in Chennai focused on dog boarding and pet grooming, with an emphasis on comfort and personalised care.",
  },
  {
    question: "Does Rocky offer dog boarding in Chennai?",
    answer:
      "Yes. Rocky accepts dog boarding enquiries in Chennai. Availability and individual care requirements are confirmed before a stay.",
  },
  {
    question: "Can I book a grooming appointment at Rocky?",
    answer:
      "Yes. Share your dog's coat type, temperament and grooming needs so the most suitable next step can be discussed.",
  },
  {
    question: "Can I visit Rocky before booking?",
    answer:
      "Use the contact page to ask whether a pre-booking visit can be arranged. Please wait for confirmation before travelling.",
  },
  {
    question: "How do I book pet boarding or grooming?",
    answer:
      "Start with the booking enquiry form and share your preferred dates and care needs. An enquiry is not a confirmed booking.",
  },
];

const easeOut = [0.22, 1, 0.36, 1] as const;

export default function AboutFaq() {
  const [openIndex, setOpenIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-cream px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: reduceMotion ? 0 : -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: easeOut }}
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold-dark">Questions &amp; Answers</p>
          <h2 className="mt-3 font-heading text-[35px] font-bold leading-tight tracking-[-0.035em] text-brand sm:text-[46px]">
            Dog Boarding &amp; Grooming <span className="font-medium italic text-gold-dark">Questions, Answered.</span>
          </h2>

          <div className="mt-7 border-t border-brand/10">
            {questions.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={item.question} className="border-b border-brand/10">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`about-faq-answer-${index}`}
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
                        id={`about-faq-answer-${index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: reduceMotion ? 0 : 0.3, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-3xl pb-5 pr-8 text-[13px] leading-[1.8] text-charcoal/72 sm:text-[14px]">{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 28, scale: reduceMotion ? 1 : 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.1, ease: easeOut }}
          className="group relative mx-auto h-[430px] w-full max-w-[390px] overflow-hidden rounded-t-[999px] rounded-b-2xl border border-gold/55 shadow-[0_22px_55px_rgba(16,59,40,0.12)] sm:h-[520px] lg:h-[500px]"
        >
          <Image
            src="/images/about-faq-poodle.png"
            alt="An apricot miniature poodle sitting calmly"
            fill
            sizes="(max-width: 1023px) 90vw, 390px"
            className="object-cover object-center transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
          />
        </motion.div>
      </div>
    </section>
  );
}
