"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Images,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

type GalleryCategory = "All" | "Boarding" | "Grooming" | "Garden";

const galleryItems: Array<{
  src: string;
  alt: string;
  caption: string;
  category: Exclude<GalleryCategory, "All">;
  featured?: boolean;
}> = [
    {
      src: "/images/home-gallery/corgi.webp",
      alt: "Illustrative image of a Pembroke Welsh corgi walking through a sunlit Chennai garden",
      caption: "A corgi’s garden stroll",
      category: "Garden",
      featured: true,
    },
    {
      src: "/images/home-gallery/schnauzer.webp",
      alt: "Illustrative image of a freshly groomed miniature schnauzer sitting on a cream towel",
      caption: "A tidy schnauzer coat",
      category: "Grooming",
    },
    {
      src: "/images/home-gallery/dachshund.webp",
      alt: "Illustrative image of a chocolate-and-tan dachshund resting on a cane daybed",
      caption: "A dachshund’s afternoon rest",
      category: "Boarding",
    },
    {
      src: "/images/home-gallery/collie.webp",
      alt: "Illustrative image of a black-and-white border collie carrying a ball on a garden path",
      caption: "Garden play with a border collie",
      category: "Garden",
    },
    {
      src: "/images/home-gallery/westie.webp",
      alt: "Illustrative image of a West Highland white terrier resting on a grooming mat",
      caption: "A freshly brushed Westie",
      category: "Grooming",
    },
  ];

const categories: GalleryCategory[] = ["All", "Boarding", "Grooming", "Garden"];

export default function GallerySection() {
  const reduceMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxIndex(null);
      } else if (event.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (event.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [filteredItems.length, lightboxIndex]);

  const activeLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="
        relative isolate w-full overflow-hidden bg-cream
        border-t border-brand/[0.06]
        py-16 sm:py-20 lg:py-28
      "
    >
      <div className="mx-auto max-w-[1340px] px-6 sm:px-10 lg:px-12">
        {/* =========================================
            HEADER + FILTER PILLS
        ========================================= */}

        <div className="mb-10 flex flex-col justify-between gap-6 lg:mb-12 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: easeOutExpo }}
          >
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
              <Sparkles size={13} className="text-gold" />
              <span>A Visual Introduction to Rocky</span>
            </div>

            <h2 className="mt-2 font-heading text-3xl font-bold tracking-[-0.03em] text-brand sm:text-4xl lg:text-[46px]">
              Life at Rocky.{" "}
              <span className="font-medium italic text-gold-dark">Comfort in Every Frame.</span>
            </h2>

            <p className="mt-2.5 max-w-md text-[14.5px] leading-relaxed text-charcoal/75">
              Explore the feeling behind Rocky&apos;s dog boarding and pet grooming
              approach through a warm, illustrative visual collection.
            </p>
          </motion.div>

          {/* FILTER PILLS */}
          <div
            role="tablist"
            aria-label="Filter gallery photos"
            className="inline-flex flex-wrap items-center gap-1.5 self-start rounded-full border border-brand/[0.08] bg-white/90 p-1.5 shadow-xs backdrop-blur-sm lg:self-auto"
          >
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`
                    relative rounded-full px-4 py-2 text-xs font-semibold
                    transition-colors duration-200
                    ${active
                      ? "text-white"
                      : "text-charcoal/75 hover:text-brand"
                    }
                  `}
                >
                  {active && (
                    <motion.span
                      layoutId={reduceMotion ? undefined : "gallery-filter-pill"}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-brand shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* =========================================
            GALLERY PEEK GRID (RELIABLE EXPLICIT HEIGHTS)
        ========================================= */}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {filteredItems.map((item, idx) => {
            const isFeatured = selectedCategory === "All" && item.featured;
            return (
              <motion.button
                key={`${selectedCategory}-${item.src}`}
                type="button"
                initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: reduceMotion ? 0 : idx * 0.06,
                  ease: easeOutExpo,
                }}
                onClick={() => setLightboxIndex(idx)}
                className={`
                  group relative w-full overflow-hidden rounded-[26px]
                  border border-brand/[0.08] bg-sage-light text-left
                  shadow-[0_14px_38px_rgba(16,59,40,0.08)]
                  focus-visible:outline-2 focus-visible:outline-gold
                  ${isFeatured
                    ? "h-[280px] sm:col-span-2 sm:h-[340px] lg:col-span-2 lg:row-span-2 lg:h-[540px]"
                    : "h-[250px] sm:h-[260px]"
                  }
                `}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes={
                    isFeatured
                      ? "(max-width: 1023px) 92vw, 48vw"
                      : "(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 24vw"
                  }
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* GRADIENT OVERLAY */}
                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute inset-0 bg-gradient-to-t
                    from-brand-dark/75 via-brand-dark/15 to-transparent
                    opacity-75 transition-opacity duration-300 group-hover:opacity-95
                  "
                />

                {/* EXPAND ICON */}
                <span
                  aria-hidden="true"
                  className="
                    absolute right-3.5 top-3.5 grid size-9 place-items-center
                    rounded-full border border-white/30 bg-brand-dark/50 text-white
                    opacity-0 backdrop-blur-md transition-all duration-300
                    group-hover:opacity-100
                  "
                >
                  <Expand size={15} />
                </span>

                {/* CAPTION & CATEGORY */}
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2">
                  <div>
                    <span className="inline-block rounded-full bg-gold/95 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-brand-dark">
                      {item.category}
                    </span>
                    <div className="mt-1.5 font-heading text-base font-semibold text-white sm:text-lg">
                      {item.caption}
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* =========================================
            VIEW FULL GALLERY CTA BAR
        ========================================= */}

        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.1, ease: easeOutExpo }}
          className="
            mt-10 flex flex-col items-center justify-between gap-4
            rounded-[24px] border border-brand/[0.08] bg-white/80
            px-6 py-5 shadow-[0_10px_30px_rgba(16,59,40,0.05)]
            backdrop-blur-sm sm:flex-row sm:px-8
          "
        >
          <div className="flex items-center gap-3 text-center sm:text-left">
            <span className="hidden size-10 shrink-0 place-items-center rounded-xl bg-sage-light text-brand sm:grid">
              <Images size={18} />
            </span>
            <div>
              <div className="font-heading text-lg font-bold text-brand">
                Explore the Rocky Gallery
              </div>
              <p className="text-[13px] text-charcoal/70">
                Preview the mood of comfortable stays, grooming and playful moments.
              </p>
            </div>
          </div>

          <Link
            href="/gallery"
            className="
              group inline-flex shrink-0 items-center gap-3 rounded-full
              bg-brand px-7 py-3.5 text-[13px] font-semibold text-white
              shadow-[0_10px_28px_rgba(16,59,40,0.20)]
              transition-all duration-300
              hover:-translate-y-0.5 hover:bg-brand-dark
              sm:text-sm
            "
          >
            <span>Explore Our Gallery</span>
            <span className="grid size-6 place-items-center rounded-full bg-gold text-white transition-transform duration-300 group-hover:translate-x-0.5">
              <ArrowRight size={13} strokeWidth={2.2} />
            </span>
          </Link>
        </motion.div>
      </div>

      {/* =========================================
          LIGHTBOX MODAL
      ========================================= */}

      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-brand-dark/85 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ scale: reduceMotion ? 1 : 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: reduceMotion ? 1 : 0.94, opacity: 0 }}
              transition={{ duration: 0.25, ease: easeOutExpo }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-[28px] border border-white/15 bg-brand-dark shadow-2xl"
            >
              <div className="relative h-[55vh] w-full sm:h-[68vh]">
                <Image
                  src={activeLightboxItem.src}
                  alt={activeLightboxItem.alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>

              <div className="flex items-center justify-between border-t border-white/10 px-5 py-4 text-white sm:px-7">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e6c984]">
                    {activeLightboxItem.category}
                  </span>
                  <div className="font-heading text-lg font-semibold">
                    {activeLightboxItem.caption}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) %
                        filteredItems.length
                      )
                    }
                    className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-gold hover:text-brand-dark"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-gold hover:text-brand-dark"
                  >
                    <ChevronRight size={18} />
                  </button>
                  <button
                    type="button"
                    aria-label="Close lightbox"
                    onClick={() => setLightboxIndex(null)}
                    className="ml-1 grid size-10 place-items-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white hover:text-brand-dark"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
