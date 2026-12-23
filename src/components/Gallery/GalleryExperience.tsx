"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, PawPrint, X } from "lucide-react";
import { useEffect, useState } from "react";

import { galleryItems } from "./galleryData";

type PosterTheme = "ivory" | "stone" | "forest";
type PosterLayout = "top" | "bottom" | "overlay";

type Poster = {
  imageIndex: number;
  kicker: string;
  headline: string;
  accent: string;
  ghost: string;
  theme: PosterTheme;
  layout: PosterLayout;
  objectPosition?: string;
};

const posters: Poster[] = [
  { imageIndex: 0, kicker: "Dogs of India", headline: "Confidence Grows", accent: "at Their Own Pace.", ghost: "INDIE", theme: "ivory", layout: "top", objectPosition: "center 62%" },
  { imageIndex: 3, kicker: "Gentle Pet Grooming", headline: "A Healthy Coat.", accent: "A Comfortable Dog.", ghost: "GROOM", theme: "stone", layout: "overlay", objectPosition: "center" },
  { imageIndex: 8, kicker: "Home-style Inspiration", headline: "The Best Kind", accent: "of Quiet Moment.", ghost: "HOME", theme: "forest", layout: "bottom", objectPosition: "center 68%" },
  { imageIndex: 5, kicker: "Coat Care in Chennai", headline: "Clean, Comfortable", accent: "and Ready to Go.", ghost: "GLOW", theme: "stone", layout: "bottom", objectPosition: "center" },
  { imageIndex: 2, kicker: "Restful Portraits", headline: "Quiet Corners for", accent: "Deep, Easy Rest.", ghost: "REST", theme: "ivory", layout: "top", objectPosition: "center" },
  { imageIndex: 4, kicker: "A Splash of Joy", headline: "Water, Light", accent: "and Happy Energy.", ghost: "PLAY", theme: "forest", layout: "overlay", objectPosition: "center" },
  { imageIndex: 6, kicker: "Garden Curiosity", headline: "New Scents.", accent: "A Nose-Led Adventure.", ghost: "ROAM", theme: "ivory", layout: "bottom", objectPosition: "center" },
  { imageIndex: 7, kicker: "Playful Personalities", headline: "A Game Shared", accent: "Between New Friends.", ghost: "BOND", theme: "stone", layout: "overlay", objectPosition: "center" },
  { imageIndex: 9, kicker: "Senior Souls", headline: "Gentler Days.", accent: "Quiet Dignity.", ghost: "CARE", theme: "ivory", layout: "top", objectPosition: "center" },
];

const easeOut = [0.22, 1, 0.36, 1] as const;

const themeStyles: Record<PosterTheme, { shell: string; ink: string; muted: string; ghost: string; rule: string }> = {
  ivory: {
    shell: "bg-[#f2f0e9]",
    ink: "text-brand",
    muted: "text-charcoal/55",
    ghost: "text-brand/[0.07]",
    rule: "bg-brand/20",
  },
  stone: {
    shell: "bg-[#7f8380]",
    ink: "text-white",
    muted: "text-white/58",
    ghost: "text-white/[0.08]",
    rule: "bg-white/28",
  },
  forest: {
    shell: "bg-brand",
    ink: "text-white",
    muted: "text-white/58",
    ghost: "text-white/[0.07]",
    rule: "bg-[#f0c978]/45",
  },
};

function PosterCard({ poster, position, onOpen }: { poster: Poster; position: number; onOpen: (index: number) => void }) {
  const reduceMotion = useReducedMotion();
  const item = galleryItems[poster.imageIndex];
  const style = themeStyles[poster.theme];
  const isOverlay = poster.layout === "overlay";

  return (
    <motion.button
      type="button"
      aria-label={`Open ${item.title} in gallery viewer`}
      initial={{ opacity: 0, y: reduceMotion ? 0 : 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduceMotion ? 0 : 0.72, delay: reduceMotion ? 0 : (position % 3) * 0.08, ease: easeOut }}
      onClick={() => onOpen(poster.imageIndex)}
      className={`group relative aspect-[4/5] w-full overflow-hidden text-left ${style.shell}`}
    >
      <div className={`pointer-events-none absolute inset-x-0 z-10 overflow-hidden font-heading text-[clamp(82px,10vw,160px)] font-bold leading-none tracking-[-0.09em] ${style.ghost} ${poster.layout === "bottom" ? "bottom-[23%]" : "top-[21%]"}`}>
        {poster.ghost}
      </div>

      {poster.layout === "top" && (
        <div className="absolute inset-x-0 top-0 z-20 h-[34%] p-5 sm:p-6 lg:p-7">
          <PosterCopy poster={poster} position={position} />
        </div>
      )}

      <div
        className={`absolute overflow-hidden ${
          poster.layout === "top"
            ? "inset-x-0 bottom-0 h-[69%]"
            : poster.layout === "bottom"
              ? "inset-x-0 top-0 h-[72%]"
              : "inset-0"
        }`}
      >
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 34vw"
          className={`object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.045] ${isOverlay ? "grayscale-[12%]" : ""}`}
          style={{ objectPosition: poster.objectPosition ?? "center" }}
        />
        {isOverlay && <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/92 via-brand-dark/20 to-black/10" />}
      </div>

      {poster.layout === "bottom" && (
        <div className="absolute inset-x-0 bottom-0 z-20 h-[31%] p-5 sm:p-6 lg:p-7">
          <PosterCopy poster={poster} position={position} />
        </div>
      )}

      {isOverlay && (
        <div className="absolute inset-x-0 bottom-0 z-20 p-5 text-white sm:p-6 lg:p-7">
          <PosterCopy poster={poster} position={position} forceLight />
        </div>
      )}

      <span className={`absolute right-5 top-5 z-30 grid size-9 place-items-center rounded-full border text-[9px] font-bold backdrop-blur-md transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105 ${isOverlay ? "border-white/30 bg-black/10 text-white" : poster.theme === "ivory" ? "border-brand/15 bg-white/70 text-brand" : "border-white/25 bg-white/10 text-white"}`}>
        {String(position + 1).padStart(2, "0")}
      </span>
    </motion.button>
  );
}

function PosterCopy({ poster, position, forceLight = false }: { poster: Poster; position: number; forceLight?: boolean }) {
  const style = themeStyles[poster.theme];
  const ink = forceLight ? "text-white" : style.ink;
  const muted = forceLight ? "text-white/58" : style.muted;
  const rule = forceLight ? "bg-[#f0c978]/50" : style.rule;

  return (
    <div className="relative">
      <div className={`mb-3 h-px w-10 ${rule}`} />
      <p className={`text-[8px] font-bold uppercase tracking-[0.2em] ${muted}`}>{poster.kicker}</p>
      <h3 className={`mt-2 font-heading text-[26px] font-bold leading-[0.98] tracking-[-0.04em] sm:text-[30px] lg:text-[32px] ${ink}`}>
        {poster.headline}<br />
        <span className="font-medium italic text-gold">{poster.accent}</span>
      </h3>
      <div className={`mt-3 flex items-center gap-2 text-[8px] font-semibold uppercase tracking-[0.14em] ${muted}`}>
        <PawPrint size={10} /> Rocky Journal / {String(position + 1).padStart(2, "0")}
      </div>
    </div>
  );
}

export default function GalleryExperience() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  const moveLightbox = (direction: 1 | -1) => {
    setSelectedIndex((current) => current === null ? null : (current + direction + galleryItems.length) % galleryItems.length);
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowRight") setSelectedIndex((current) => current === null ? null : (current + 1) % galleryItems.length);
      if (event.key === "ArrowLeft") setSelectedIndex((current) => current === null ? null : (current - 1 + galleryItems.length) % galleryItems.length);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex]);

  return (
    <>
      <section id="gallery-journal" className="scroll-mt-20 bg-[#ebe9e2] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-[1320px]">
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: easeOut }}
            className="mb-10 flex flex-col gap-5 sm:mb-14 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-gold-dark">Rocky Pets Chennai · Visual Journal</p>
              <h2 className="mt-3 font-heading text-[40px] font-bold leading-[1.02] tracking-[-0.045em] text-brand sm:text-[54px]">
                The Rocky<br /><span className="font-medium italic text-gold-dark">Diaries.</span>
              </h2>
            </div>
            <p className="max-w-sm text-[12px] leading-[1.75] text-charcoal/60 sm:text-right sm:text-[13px]">
              An editorial collection exploring rest, grooming, play and canine
              character. These are illustrative brand images, not verified
              photographs of Rocky customers or facilities.
            </p>
          </motion.div>

          <div className="overflow-hidden rounded-[24px] border border-brand/10 bg-brand/10 shadow-[0_30px_80px_rgba(16,59,40,0.12)] sm:rounded-[30px]">
            <div className="grid grid-cols-1 gap-px bg-brand/10 sm:grid-cols-2 lg:grid-cols-3">
              {posters.map((poster, index) => (
                <PosterCard key={`${poster.imageIndex}-${poster.headline}`} poster={poster} position={index} onOpen={setSelectedIndex} />
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: easeOut }}
            className="mt-10 flex flex-col items-center justify-between gap-6 border-t border-brand/12 pt-8 sm:flex-row"
          >
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-gold-dark">Boarding and grooming enquiries</p>
              <h3 className="mt-2 font-heading text-[27px] font-bold text-brand sm:text-[32px]">Tell Us What Your Dog Needs</h3>
            </div>
            <Link href="/contact" className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-brand px-6 py-3 text-[11px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-brand-dark">
              Send an Enquiry <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div role="dialog" aria-modal="true" aria-label="Gallery image viewer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.25 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedIndex(null); }} className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-dark/96 p-4 backdrop-blur-xl sm:p-8">
            <button type="button" onClick={() => setSelectedIndex(null)} aria-label="Close gallery viewer" className="absolute right-4 top-4 z-20 grid size-11 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white hover:text-brand sm:right-7 sm:top-7"><X size={20} /></button>
            <button type="button" onClick={() => moveLightbox(-1)} aria-label="Previous image" className="absolute left-3 z-20 grid size-11 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white hover:text-brand sm:left-7 sm:size-12"><ChevronLeft size={22} /></button>
            <button type="button" onClick={() => moveLightbox(1)} aria-label="Next image" className="absolute right-3 z-20 grid size-11 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white hover:text-brand sm:right-7 sm:size-12"><ChevronRight size={22} /></button>
            <motion.div key={galleryItems[selectedIndex].src} initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduceMotion ? 0 : 0.35, ease: easeOut }} className="relative h-[78vh] w-[88vw] max-w-[1280px] overflow-hidden rounded-[18px] bg-black/20 shadow-2xl">
              <Image src={galleryItems[selectedIndex].src} alt={galleryItems[selectedIndex].alt} fill priority sizes="90vw" className="object-contain" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-6 pb-6 pt-20 text-white sm:px-9 sm:pb-8">
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#f0c978]">{galleryItems[selectedIndex].category}</p>
                <h3 className="mt-2 font-heading text-[27px] font-bold sm:text-[34px]">{galleryItems[selectedIndex].title}</h3>
                <p className="mt-1 text-[11px] text-white/65">{galleryItems[selectedIndex].detail}</p>
              </div>
            </motion.div>
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-3 text-[10px] font-semibold text-white/55 sm:bottom-5"><ArrowLeft size={12} /> Use arrow keys to explore <ArrowRight size={12} /></div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
