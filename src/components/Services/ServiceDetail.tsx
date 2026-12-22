import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Heart, Sparkles } from "lucide-react";

type ServiceDetailProps = {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  image: string;
  imageAlt: string;
  features: string[];
};

export default function ServiceDetail({
  eyebrow,
  title,
  accent,
  description,
  image,
  imageAlt,
  features,
}: ServiceDetailProps) {
  return (
    <main className="overflow-hidden">
      <section className="mx-auto grid min-h-[700px] max-w-[1450px] items-center gap-14 px-6 py-20 sm:px-10 lg:grid-cols-2 lg:px-16">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d5c49e] bg-white px-4 py-2 text-[10px] font-black uppercase tracking-[.18em] text-[#8f641f]">
            <Sparkles size={14} /> {eyebrow}
          </span>
          <h1 className="mt-7 font-serif text-6xl leading-[.9] tracking-tight text-[#102c23] sm:text-7xl">
            {title} <em>{accent}</em>
          </h1>
          <p className="mt-7 max-w-xl text-sm leading-7 text-black/55">
            {description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#173f32] px-6 py-3.5 text-xs font-black text-white"
            >
              Book an enquiry <ArrowRight size={16} />
            </Link>
            <Link
              href="/#services"
              className="rounded-full border border-black/20 px-6 py-3.5 text-xs font-black"
            >
              View all services
            </Link>
          </div>
        </div>
        <div className="relative min-h-[520px] overflow-hidden rounded-[48%_20%_42%_22%] border-8 border-white shadow-2xl">
          <Image
            src={image}
            alt={imageAlt}
            fill
            preload
            sizes="(max-width: 800px) 92vw, 46vw"
          />
          <span className="absolute bottom-6 left-6 inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-bold">
            <Heart size={16} /> Gentle, individual care
          </span>
        </div>
      </section>

      <section className="grid gap-12 bg-[#d8e8df] px-6 py-24 sm:px-10 lg:grid-cols-2 lg:px-[max(4rem,calc((100vw-1380px)/2))]">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[.2em] text-[#8f641f]">
            What&apos;s included
          </p>
          <h2 className="mt-4 font-serif text-5xl leading-none text-[#102c23]">
            Everything They Need <em>To Feel at Home.</em>
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {features.map((feature) => (
            <div
              key={feature}
              className="flex items-start gap-3 rounded-2xl bg-[#fffdf8] p-5 text-sm font-bold"
            >
              <Check size={19} className="shrink-0 text-[#9b6d24]" />
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
