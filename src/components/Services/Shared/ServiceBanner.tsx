import { getImageProps } from "next/image";
import { ArrowDown } from "lucide-react";
import { services } from "../services";
import { Breadcrumb, container, EnquiryLink } from "./ServiceVisuals";

const banners = {
  boarding: {
    heading: "Their second home.",
    accent: "While you’re away.",
    description: "Plan your time away around the routines and comforts that help your dog settle in.",
    guide: "Explore stay comforts",
    alt: "A golden retriever and a beagle resting together on a cushioned bed",
    background: "bg-[#e6bb8e]",
    height: 817,
    mobileHeight: 596,
  },
  servicing: {
    heading: "Looking good.",
    accent: "Feeling better.",
    description: "Gentle grooming and coat care shaped around your dog’s comfort.",
    guide: "Pick a grooming focus",
    alt: "A freshly groomed apricot poodle and a cream Shih Tzu beside folded towels",
    background: "bg-[#fbe6cb]",
    height: 817,
    mobileHeight: 637,
  },
  training: {
    heading: "Everyday skills.",
    accent: "Lasting trust.",
    description: "Work on calmer walks, clearer cues and habits that fit your life together.",
    guide: "Pick a training focus",
    alt: "An attentive indie dog and a golden retriever sitting beside a training cone",
    background: "bg-[#b7c5a0]",
    height: 819,
    mobileHeight: 638,
  },
  swimming: {
    heading: "Ready for",
    accent: "a little splash?",
    description: "Explore recreational swimming at a pace that suits your dog’s comfort in the water.",
    guide: "Explore the swim guide",
    alt: "A yellow Labrador paddling through turquoise water",
    background: "bg-[#9edbd3]",
    height: 819,
    mobileHeight: 638,
  },
};

export default function ServiceBanner({ variant }: { variant: keyof typeof banners }) {
  const banner = banners[variant];
  const service = services[variant];
  const asset = `/images/services/banners/${variant}`;
  const { props: mobile } = getImageProps({
    src: `${asset}-mobile.webp`,
    width: 900,
    height: banner.mobileHeight,
    alt: banner.alt,
    sizes: "100vw",
    loading: "eager",
    fetchPriority: "high",
    className: "block h-auto w-full lg:h-full lg:object-cover lg:object-right",
  });
  const { props: wide } = getImageProps({
    src: `${asset}-wide.webp`,
    width: 1920,
    height: banner.height,
    alt: banner.alt,
    sizes: "100vw",
  });

  return (
    <section className="bg-cream pt-24 sm:pt-28">
      <div className={`relative isolate overflow-hidden rounded-b-[2rem] lg:rounded-b-[4rem] ${banner.background}`}>
        <div className={`${container} relative z-10 flex items-center justify-center py-9 text-center sm:py-12 lg:min-h-[clamp(420px,42vw,690px)] lg:justify-start lg:pb-24 lg:pt-14 lg:text-left`}>
          <div className="max-w-lg lg:w-[41%]">
            <p className="mb-3 text-xs font-bold uppercase tracking-[.18em] text-brand-dark">
              {service.label} in Chennai
            </p>
            <h1 className="font-heading text-[clamp(2rem,6.8vw,3.5rem)] font-bold leading-[1.05] tracking-tight text-brand-dark lg:text-[clamp(2.75rem,4.6vw,5rem)]">
              {banner.heading}{" "}
              <em className="block font-medium">{banner.accent}</em>
            </h1>
            <p className="mx-auto mt-4 max-w-[35ch] text-sm font-medium leading-7 text-brand-dark/90 lg:mx-0 lg:text-base">
              {banner.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 lg:justify-start">
              <EnquiryLink href={service.enquiry}>{service.cta}</EnquiryLink>
              <a href="#focus-builder" className="inline-flex min-h-11 items-center gap-2 text-xs font-bold text-brand-dark underline underline-offset-4 hover:no-underline">
                {banner.guide}
                <ArrowDown size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        <picture className="pointer-events-none block lg:absolute lg:inset-0">
          <source media="(min-width: 1024px)" srcSet={wide.srcSet ?? wide.src} sizes={wide.sizes} width={1920} height={banner.height} />
          <img {...mobile} alt={banner.alt} />
        </picture>
        <div className="relative z-10 pb-5 pt-3 lg:absolute lg:inset-x-0 lg:bottom-7 lg:p-0">
          <div className={container}>
            <Breadcrumb label={service.label} />
          </div>
        </div>
      </div>
    </section>
  );
}
