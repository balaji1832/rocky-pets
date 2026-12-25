import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";

export const container = "mx-auto w-full max-w-[1340px] px-6 sm:px-10 lg:px-12";
export const heading =
  "font-heading text-3xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-4xl lg:text-[44px]";

export function Breadcrumb({
  label,
  light = false,
}: {
  label: string;
  light?: boolean;
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`
        inline-flex flex-wrap items-center gap-2 rounded-full
        border px-4 py-1.5 text-xs font-semibold backdrop-blur-sm
        ${
          light
            ? "border-white/15 bg-white/[0.07] text-cream/85"
            : "border-brand/[0.08] bg-white/80 text-brand/80"
        }
      `}
    >
      <Link href="/" className="transition-colors hover:text-gold-dark">
        Home
      </Link>
      <ChevronRight size={13} className="text-gold" aria-hidden="true" />
      <Link href="/#services" className="transition-colors hover:text-gold-dark">
        Services
      </Link>
      <ChevronRight size={13} className="text-gold" aria-hidden="true" />
      <span aria-current="page" className={light ? "text-[#e6c984]" : "text-brand"}>
        {label}
      </span>
    </nav>
  );
}

export function EnquiryLink({
  href,
  children,
  light,
}: {
  href: string;
  children: string;
  light?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`
        group inline-flex items-center gap-3 rounded-full
        px-6 py-3.5 text-[13px] font-semibold
        transition-all duration-300 hover:-translate-y-0.5
        sm:px-7 sm:py-4 sm:text-sm
        ${
          light
            ? "bg-gold text-brand-dark shadow-[0_10px_28px_rgba(176,138,69,0.28)] hover:bg-[#e6c984]"
            : "bg-brand text-white shadow-[0_10px_28px_rgba(16,59,40,0.22)] hover:bg-brand-dark"
        }
      `}
    >
      <span>{children}</span>
      <span
        className={`
          grid size-6 place-items-center rounded-full
          transition-transform duration-300 group-hover:translate-x-0.5
          ${light ? "bg-brand-dark text-white" : "bg-gold text-white"}
        `}
      >
        <ArrowRight size={13} strokeWidth={2.2} aria-hidden="true" />
      </span>
    </Link>
  );
}

export function ServicePhoto({
  src,
  alt,
  className,
  sizes,
  priority = false,
}: {
  src: string;
  alt: string;
  className: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative isolate overflow-hidden bg-sage-light ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        preload={priority}
        sizes={sizes}
        className="object-cover transition-transform duration-700 ease-out"
      />
    </div>
  );
}
