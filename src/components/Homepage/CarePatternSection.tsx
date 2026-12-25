"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Heart, House, Scissors, ShieldCheck } from "lucide-react";
const promises = [
  {
    Icon: Heart,
    title: "Attentive care",
    copy: "Every routine is shaped around your dog.",
  },
  {
    Icon: House,
    title: "Home-like comfort",
    copy: "Soft spaces, natural light and calm days.",
  },
  {
    Icon: ShieldCheck,
    title: "Safe & spotless",
    copy: "Small groups and thoughtful hygiene.",
  },
];
export default function CarePatternSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#fffdf8] px-6 pb-28 pt-14 sm:px-10 lg:px-16"
    >
      <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(#8bb8ac_2px,transparent_2px)] [background-size:34px_34px] [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]" />
      <div className="relative mx-auto max-w-[1380px]">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[10px] font-black uppercase tracking-[.22em] text-[#a57025]">
            Why dogs love Rocky
          </p>
          <h2 className="mt-4 font-serif text-5xl leading-none tracking-tight text-[#102c23] sm:text-6xl">
            Little comforts.
            <em className="block font-normal text-[#a57025]">A lot of love.</em>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-black/55">
            From sunny garden play to fresh-from-the-bath cuddles, every Rocky
            moment is calm, personal and full of care.
          </p>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {promises.map(({ Icon, title, copy }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-[28px] border border-[#cfdbc9] bg-white/80 p-7 text-center shadow-[0_20px_50px_rgba(24,59,48,.07)]"
            >
              <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-[#dcece6] text-[#2f6855]">
                <Icon size={21} />
              </span>
              <h3 className="mt-5 font-serif text-2xl text-[#132e25]">
                {title}
              </h3>
              <p className="mt-2 text-xs leading-6 text-black/50">{copy}</p>
            </motion.div>
          ))}
        </div>
        <div id="services" className="mt-16 grid gap-6 lg:grid-cols-2">
          <ServiceCard type="boarding" />
          <ServiceCard type="grooming" />
        </div>
      </div>
    </section>
  );
}
function ServiceCard({ type }: { type: "boarding" | "grooming" }) {
  const boarding = type === "boarding";
  return (
    <article
      className={`group grid overflow-hidden rounded-[36px] sm:grid-cols-[1fr_1.05fr] ${boarding ? "bg-[#d8e8df]" : "bg-[#f1e2ca]"}`}
    >
      <div className="flex flex-col justify-center p-8 sm:p-10">
        <span className="mb-5 grid size-11 place-items-center rounded-2xl bg-white text-[#35624f]">
          {boarding ? <House size={20} /> : <Scissors size={20} />}
        </span>
        <p className="text-[10px] font-black uppercase tracking-[.18em] text-[#477565]">
          {boarding ? "Stay & play" : "Fresh & fluffy"}
        </p>
        <h3 className="mt-2 font-serif text-4xl text-[#102c23]">
          Pet {boarding ? "Boarding" : "Grooming"}
        </h3>
        <p className="mt-4 text-xs leading-6 text-black/55">
          {boarding
            ? "Restful stays, familiar routines, sunny garden time and warm updates."
            : "Gentle baths, patient styling and coat care in a quiet studio."}
        </p>
        <Link
          href={boarding ? "/services/pet-boarding" : "/services/pet-servicing"}
          className="mt-6 inline-flex items-center gap-2 text-xs font-black text-[#214f40]"
        >
          Explore service <ArrowRight size={15} />
        </Link>
      </div>
      <div className="relative min-h-[360px] overflow-hidden">
        <Image
          src={
            boarding
              ? "/images/rocky-garden-v2.png"
              : "/images/rocky-grooming-v2.png"
          }
          alt={
            boarding ? "Dog playing in Rocky's garden" : "Freshly groomed dog"
          }
          fill
          sizes="(max-width:640px) 100vw,30vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
      </div>
    </article>
  );
}
