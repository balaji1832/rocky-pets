
"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  Dog,
  House,
  MessageCircle,
  PawPrint,
  Scissors,
  Waves,
  X,
  ArrowUpRight,
} from "lucide-react";

const WHATSAPP_NUMBER = "919600534403";

const services = [
  {
    label: "Boarding",
    Icon: House,
    message: "Hi Rocky! I'd like to enquire about pet boarding.",
  },
  {
    label: "Grooming",
    Icon: Scissors,
    message: "Hi Rocky! I'd like to book a grooming appointment.",
  },
  {
    label: "Training",
    Icon: Dog,
    message: "Hi Rocky! I'd like to enquire about pet training.",
  },
  {
    label: "Swimming",
    Icon: Waves,
    message: "Hi Rocky! I'd like to enquire about pet swimming.",
  },
];

const whatsappUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export default function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const widgetRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (event: PointerEvent) => {
      if (
        !widgetRef.current?.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener(
      "pointerdown",
      handleOutsideClick,
    );

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick,
      );

      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  return (
    <div
      ref={widgetRef}
      className="
        fixed right-4
        bottom-[calc(16px+env(safe-area-inset-bottom))]
        z-[60]
        sm:right-5
        sm:bottom-[calc(20px+env(safe-area-inset-bottom))]
      "
    >
      <AnimatePresence>
        {open && (
          <motion.div
            id="rocky-whatsapp-panel"
            role="region"
            aria-label="Rocky WhatsApp enquiries"
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 12,
              scale: reduceMotion ? 1 : 0.96,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: reduceMotion ? 0 : 10,
              scale: reduceMotion ? 1 : 0.96,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.2,
              ease: "easeOut",
            }}
            className="
              absolute bottom-[calc(100%+10px)] right-0
              w-[280px] max-w-[calc(100vw-32px)]
              max-h-[calc(100dvh-90px)]
              origin-bottom-right
              overflow-y-auto rounded-[18px]
              border border-brand/10 bg-white
              shadow-[0_10px_40px_rgba(16,59,40,0.18)]
            "
          >
            {/* COMPACT HEADER */}

            <div
              className="
                flex items-center gap-2.5
                bg-brand px-3.5 py-3 text-white
              "
            >
              <span
                className="
                  grid size-9 shrink-0
                  place-items-center rounded-full
                  bg-white/10
                "
              >
                <PawPrint
                  size={19}
                  strokeWidth={1.7}
                  className="text-gold"
                />
              </span>

              <div className="flex-1">
                <p
                  className="
                    font-heading text-[16px]
                    font-semibold leading-tight
                  "
                >
                  Rocky Pets
                </p>

                <p className="mt-0.5 text-[10px] text-white/70">
                  Bookings & enquiries
                </p>
              </div>

              <button
                type="button"
                aria-label="Close chat panel"
                onClick={() => {
                  setOpen(false);
                  buttonRef.current?.focus();
                }}
                className="
                  grid size-7 place-items-center
                  rounded-full text-white/80
                  transition-colors hover:bg-white/15
                "
              >
                <X size={16} />
              </button>
            </div>

            {/* BODY */}

            <div className="space-y-3 p-3.5">
              {/* SHORT GREETING */}

              <div
                className="
                  rounded-xl bg-cream p-3
                  text-[12px] leading-5 text-charcoal
                "
              >
                <p className="font-semibold text-brand">
                  Hi, pet parent! 👋
                </p>

                <p className="mt-1">
                  How can we help you today?
                </p>
              </div>

              {/* COMPACT TWO-COLUMN SERVICES */}

              <div className="grid grid-cols-2 gap-2">
                {services.map(
                  ({ label, Icon, message }) => (
                    <a
                      key={label}
                      href={whatsappUrl(message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        group flex min-h-[40px] items-center
                        gap-1.5 rounded-lg
                        bg-sage-light px-2.5 py-2
                        text-[11px] font-semibold text-brand
                        transition-colors duration-200
                        hover:bg-brand hover:text-white
                      "
                    >
                      <Icon
                        size={14}
                        strokeWidth={1.7}
                        className="shrink-0"
                      />

                      {label}

                      <ArrowUpRight
                        size={11}
                        className="
                          ml-auto shrink-0 opacity-60
                          transition-transform
                          group-hover:-translate-y-0.5
                          group-hover:translate-x-0.5
                        "
                      />
                    </a>
                  ),
                )}
              </div>

              {/* MAIN WHATSAPP CTA */}

              <a
                href={whatsappUrl(
                  "Hi Rocky! I'd like to know more about your pet care services.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  flex items-center justify-center
                  gap-2 rounded-xl bg-[#128C7E]
                  px-3 py-3 text-[12px]
                  font-semibold text-white
                  transition-colors duration-200
                  hover:bg-[#075E54]
                "
              >
                <MessageCircle size={17} />

                Chat on WhatsApp

                <ArrowUpRight size={13} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SMALL FLOATING BUTTON */}

      <motion.button
        ref={buttonRef}
        type="button"
        aria-label={
          open ? "Close WhatsApp chat" : "Chat on WhatsApp"
        }
        aria-expanded={open}
        aria-controls={
          open ? "rocky-whatsapp-panel" : undefined
        }
        onClick={() => setOpen((previous) => !previous)}
        whileHover={
          reduceMotion ? undefined : { scale: 1.06 }
        }
        whileTap={
          reduceMotion ? undefined : { scale: 0.94 }
        }
        className="
          grid size-[48px] place-items-center
          rounded-full bg-[#128C7E]
          text-white
          shadow-[0_5px_20px_rgba(0,0,0,0.18)]
          transition-colors duration-300
          hover:bg-[#075E54]
          sm:size-[50px]
        "
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? "close" : "chat"}
            initial={{
              opacity: 0,
              rotate: reduceMotion ? 0 : -30,
            }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{
              opacity: 0,
              rotate: reduceMotion ? 0 : 30,
            }}
            transition={{ duration: 0.12 }}
          >
            {open ? (
              <X size={23} strokeWidth={1.8} />
            ) : (
              <MessageCircle
                size={25}
                strokeWidth={1.8}
              />
            )}
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
