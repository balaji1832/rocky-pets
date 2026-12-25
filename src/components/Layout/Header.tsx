"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  MapPin,
  Menu,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { serviceList } from "@/components/Services/services";
import { contactNumber, whatsappHref } from "@/lib/contact";

/* =========================================
   NAVIGATION DATA
========================================= */

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

/* =========================================
   HEADER COMPONENT
========================================= */

export default function Header() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  const [scrolled, setScrolled] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  const headerRef = useRef<HTMLElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const closeMenus = () => {
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  };

  /* =========================================
     SCROLL STATE
  ========================================= */

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* =========================================
     CLICK OUTSIDE & ESCAPE KEY
  ========================================= */

  useEffect(() => {
    const handleOutsideClick = (event: PointerEvent) => {
      const target = event.target as Node;

      if (!headerRef.current?.contains(target)) {
        closeMenus();
      } else if (!dropdownRef.current?.contains(target)) {
        setServicesOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (servicesOpen) {
          servicesButtonRef.current?.focus();
        }
        if (mobileOpen) {
          mobileButtonRef.current?.focus();
        }
        closeMenus();
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [mobileOpen, servicesOpen]);

  const servicesActive = servicesOpen || isActive("/services");

  return (
    <header
      ref={headerRef}
      className={`
        fixed inset-x-0 top-0 z-50 w-full
        transition-all duration-300
        ${scrolled ? "px-3 pt-2.5 sm:px-6 sm:pt-3" : "px-4 pt-3.5 sm:px-6 sm:pt-4 lg:px-10"}
      `}
    >
      {/* =========================================
          FLOATING HEADER BAR
      ========================================= */}

      <div
        className={`
          relative mx-auto flex max-w-[1340px] items-center justify-between
          overflow-visible rounded-full border transition-all duration-300
          ${
            scrolled
              ? "h-[66px] border-brand/[0.12] bg-white/92 px-4 shadow-[0_16px_44px_rgba(16,59,40,0.12)] backdrop-blur-2xl sm:px-6 lg:h-[70px] lg:px-7"
              : "h-[70px] border-brand/[0.08] bg-white/80 px-4 shadow-[0_8px_30px_rgba(16,59,40,0.06)] backdrop-blur-xl sm:px-6 lg:h-[76px] lg:px-8"
          }
        `}
      >
        {/* SCROLL PROGRESS INDICATOR */}
        {!reduceMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 bottom-0 h-[2px] overflow-hidden rounded-full"
          >
            <motion.div
              style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
              className="h-full w-full bg-gradient-to-r from-brand via-gold to-sage"
            />
          </div>
        )}
        {/* BRAND LOGO */}

        <Link
          href="/"
          onClick={closeMenus}
          aria-label="Rocky Pets Home"
          className="group flex shrink-0 items-center gap-3 rounded-full py-1 pr-2"
        >
          <Image
            src="/icons/logo-transparent.png"
            alt="Rocky Dog Boarding and Grooming Chennai"
            width={150}
            height={95}
            priority
            className={`
              w-auto object-contain transition-transform duration-300
              group-hover:scale-[1.03]
              ${scrolled ? "h-[46px] lg:h-[50px]" : "h-[50px] lg:h-[54px]"}
            `}
          />
        </Link>

        {/* =========================================
            DESKTOP CENTER NAVIGATION
        ========================================= */}

        <nav
          aria-label="Main navigation"
          onMouseLeave={() => setHoveredNav(null)}
          className="
            hidden items-center gap-1 rounded-full
            border border-brand/[0.07] bg-cream/80 p-1
            shadow-[inset_0_1px_2px_rgba(16,59,40,0.04)]
            lg:flex
          "
        >
          {navLinks.slice(0, 2).map(({ label, href }) => {
            const active = isActive(href);
            const hovered = hoveredNav === href;
            return (
              <Link
                key={href}
                href={href}
                onClick={closeMenus}
                onMouseEnter={() => setHoveredNav(href)}
                aria-current={active ? "page" : undefined}
                className={`
                  relative rounded-full px-4 py-2
                  text-[13px] font-semibold tracking-[0.01em]
                  transition-colors duration-200 xl:px-5
                  ${active ? "text-brand" : "text-charcoal/75 hover:text-brand"}
                `}
              >
                {hovered && !active && (
                  <motion.span
                    layoutId={reduceMotion ? undefined : "desktop-nav-hover"}
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-sage-light/60"
                  />
                )}
                {active && (
                  <motion.span
                    layoutId={reduceMotion ? undefined : "desktop-nav-pill"}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="
                      absolute inset-0 rounded-full
                      bg-white shadow-[0_2px_10px_rgba(16,59,40,0.09)]
                    "
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {label}
                  {active && (
                    <span className="size-1.5 rounded-full bg-gold shadow-[0_0_6px_rgba(176,138,69,0.7)]" />
                  )}
                </span>
              </Link>
            );
          })}

          {/* SERVICES DROPDOWN */}

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => {
              setServicesOpen(true);
              setHoveredNav("/services");
            }}
            onMouseLeave={() => setServicesOpen(false)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                setServicesOpen(false);
              }
            }}
          >
            <button
              ref={servicesButtonRef}
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="desktop-services"
              onClick={() => setServicesOpen((prev) => !prev)}
              className={`
                relative flex items-center gap-1.5 rounded-full
                px-4 py-2 text-[13px] font-semibold tracking-[0.01em]
                transition-colors duration-200 xl:px-5
                ${
                  servicesActive
                    ? "text-brand"
                    : "text-charcoal/75 hover:text-brand"
                }
              `}
            >
              {hoveredNav === "/services" && !isActive("/services") && (
                <motion.span
                  layoutId={reduceMotion ? undefined : "desktop-nav-hover"}
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-sage-light/60"
                />
              )}
              {isActive("/services") && (
                <motion.span
                  layoutId={reduceMotion ? undefined : "desktop-nav-pill"}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="
                    absolute inset-0 rounded-full
                    bg-white shadow-[0_2px_10px_rgba(16,59,40,0.09)]
                  "
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                Services
                {isActive("/services") && (
                  <span className="size-1.5 rounded-full bg-gold shadow-[0_0_6px_rgba(176,138,69,0.7)]" />
                )}
              </span>
              <ChevronDown
                size={14}
                strokeWidth={2}
                className={`
                  relative z-10 text-gold-dark transition-transform duration-300
                  ${servicesOpen ? "rotate-180" : ""}
                `}
              />
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  id="desktop-services"
                  initial={{
                    opacity: 0,
                    y: reduceMotion ? 0 : 10,
                    scale: reduceMotion ? 1 : 0.98,
                  }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{
                    opacity: 0,
                    y: reduceMotion ? 0 : 6,
                    scale: reduceMotion ? 1 : 0.98,
                  }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="absolute left-1/2 top-full z-50 w-[350px] -translate-x-1/2 pt-3.5"
                >
                  <div
                    className="
                      overflow-hidden rounded-[24px]
                      border border-brand/[0.08] bg-white/95 p-2.5
                      shadow-[0_24px_64px_rgba(16,59,40,0.16)]
                      backdrop-blur-2xl
                    "
                  >
                    <div className="flex items-center justify-between px-3 pb-2 pt-1.5">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                        Care &amp; Services
                      </span>
                      <Sparkles size={13} className="text-gold" />
                    </div>

                    <div className="flex flex-col gap-0.5">
                      {serviceList.map(
                        ({ label, description, href, icon: Icon }) => {
                          const itemActive = isActive(href);
                          return (
                            <Link
                              key={href}
                              href={href}
                              onClick={closeMenus}
                              aria-current={itemActive ? "page" : undefined}
                              className={`
                                group/item flex items-center gap-3.5
                                rounded-2xl p-2.5 transition-all duration-200
                                ${
                                  itemActive
                                    ? "bg-sage-light/85"
                                    : "hover:bg-cream"
                                }
                              `}
                            >
                              <span
                                className={`
                                  grid size-10 shrink-0 place-items-center
                                  rounded-xl transition-all duration-200
                                  ${
                                    itemActive
                                      ? "bg-brand text-white"
                                      : "bg-sage-light text-brand group-hover/item:bg-brand group-hover/item:text-white"
                                  }
                                `}
                              >
                                <Icon size={18} strokeWidth={1.7} />
                              </span>

                              <div className="min-w-0 flex-1">
                                <div className="text-[13px] font-semibold text-brand">
                                  {label}
                                </div>
                                <div className="truncate text-[11px] text-charcoal/65">
                                  {description}
                                </div>
                              </div>

                              <ArrowUpRight
                                size={15}
                                strokeWidth={1.8}
                                className="
                                  shrink-0 text-gold opacity-60
                                  transition-all duration-200
                                  group-hover/item:-translate-y-0.5
                                  group-hover/item:translate-x-0.5
                                  group-hover/item:opacity-100
                                "
                              />
                            </Link>
                          );
                        }
                      )}
                    </div>

                    {/* <div className="mt-2 border-t border-brand/[0.08] pt-2">
                      <Link
                        href="/#services"
                        onClick={closeMenus}
                        className="
                          group/all flex items-center justify-between
                          rounded-xl bg-cream/70 px-3.5 py-2.5
                          text-xs font-semibold text-brand
                          transition-colors hover:bg-sage-light/70
                        "
                      >
                        <span>View Boarding &amp; Grooming</span>
                        <ArrowRight
                          size={15}
                          className="
                            text-gold-dark transition-transform duration-200
                            group-hover/all:translate-x-0.5
                          "
                        />
                      </Link>
                    </div> */}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navLinks.slice(2).map(({ label, href }) => {
            const active = isActive(href);
            const hovered = hoveredNav === href;
            return (
              <Link
                key={href}
                href={href}
                onClick={closeMenus}
                onMouseEnter={() => setHoveredNav(href)}
                aria-current={active ? "page" : undefined}
                className={`
                  relative rounded-full px-4 py-2
                  text-[13px] font-semibold tracking-[0.01em]
                  transition-colors duration-200 xl:px-5
                  ${active ? "text-brand" : "text-charcoal/75 hover:text-brand"}
                `}
              >
                {hovered && !active && (
                  <motion.span
                    layoutId={reduceMotion ? undefined : "desktop-nav-hover"}
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-sage-light/60"
                  />
                )}
                {active && (
                  <motion.span
                    layoutId={reduceMotion ? undefined : "desktop-nav-pill"}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="
                      absolute inset-0 rounded-full
                      bg-white shadow-[0_2px_10px_rgba(16,59,40,0.09)]
                    "
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {label}
                  {active && (
                    <span className="size-1.5 rounded-full bg-gold shadow-[0_0_6px_rgba(176,138,69,0.7)]" />
                  )}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* =========================================
            RIGHT ACTIONS (DESKTOP + MOBILE)
        ========================================= */}

        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* SUBTLE LOCATION TAG (XL SCREENS) */}

          <span
            className="
              hidden items-center gap-2 rounded-full
              border border-brand/[0.08] bg-sage-light/65 px-3.5 py-1.5
              text-[11px] font-semibold tracking-[0.03em] text-brand/90
              xl:inline-flex
            "
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-brand" />
            </span>
            Chennai
          </span>

          <a
            href={whatsappHref}
            aria-label={`Chat with Rocky on WhatsApp at ${contactNumber}`}
            className="hidden size-10 shrink-0 place-items-center rounded-full border border-brand/15 text-brand transition-colors hover:bg-sage-light lg:grid"
          >
            <MessageCircle size={18} aria-hidden="true" />
          </a>

          {/* PRIMARY BOOK NOW CTA */}

          <Link
            href="/contact"
            onClick={closeMenus}
            className="
              group inline-flex items-center gap-2
              whitespace-nowrap rounded-full
              bg-brand px-4 py-2.5
              text-xs font-semibold text-white
              shadow-[0_6px_18px_rgba(16,59,40,0.20)]
              transition-all duration-300
              hover:bg-brand-dark hover:shadow-[0_8px_24px_rgba(16,59,40,0.28)]
              sm:px-5 sm:py-2.5 lg:px-5 lg:py-2.5 lg:text-[13px]
            "
          >
            <span>Book Now</span>
            <span
              className="
                grid size-5 place-items-center rounded-full
                bg-gold text-white transition-transform duration-300
                group-hover:translate-x-0.5
              "
            >
              <ArrowRight size={12} strokeWidth={2.2} />
            </span>
          </Link>

          {/* MOBILE MENU BUTTON */}

          <button
            ref={mobileButtonRef}
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => {
              setMobileOpen((prev) => !prev);
              setMobileServicesOpen(false);
              setServicesOpen(false);
            }}
            className="
              grid size-10 place-items-center rounded-full
              border border-brand/15 bg-cream/80 text-brand
              transition-colors duration-200
              hover:bg-brand hover:text-white
              lg:hidden
            "
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileOpen ? "close" : "menu"}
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
                {mobileOpen ? (
                  <X size={20} strokeWidth={1.8} />
                ) : (
                  <Menu size={20} strokeWidth={1.8} />
                )}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* =========================================
          MOBILE NAVIGATION DRAWER
      ========================================= */}

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : -10,
              scale: reduceMotion ? 1 : 0.98,
            }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{
              opacity: 0,
              y: reduceMotion ? 0 : -10,
              scale: reduceMotion ? 1 : 0.98,
            }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="
              mx-auto mt-2.5 max-w-xl
              max-h-[calc(100dvh-96px)] overflow-y-auto
              rounded-[28px] border border-brand/[0.08]
              bg-white/95 p-3
              shadow-[0_24px_60px_rgba(16,59,40,0.16)]
              backdrop-blur-2xl lg:hidden
            "
          >
            <div className="flex flex-col gap-1">
              {navLinks.slice(0, 2).map(({ label, href }) => {
                const active = isActive(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={closeMenus}
                    aria-current={active ? "page" : undefined}
                    className={`
                      flex items-center justify-between rounded-2xl
                      px-4 py-3 text-sm font-semibold
                      transition-colors duration-200
                      ${
                        active
                          ? "bg-sage-light text-brand"
                          : "text-charcoal hover:bg-cream"
                      }
                    `}
                  >
                    <span>{label}</span>
                    {active && (
                      <span className="size-1.5 rounded-full bg-gold" />
                    )}
                  </Link>
                );
              })}

              {/* MOBILE SERVICES ACCORDION */}

              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                aria-controls="mobile-services"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className={`
                  flex items-center justify-between rounded-2xl
                  px-4 py-3 text-sm font-semibold
                  transition-colors duration-200
                  ${
                    isActive("/services") || mobileServicesOpen
                      ? "bg-sage-light text-brand"
                      : "text-charcoal hover:bg-cream"
                  }
                `}
              >
                <span>Services</span>
                <ChevronDown
                  size={17}
                  strokeWidth={1.8}
                  className={`
                    text-gold-dark transition-transform duration-300
                    ${mobileServicesOpen ? "rotate-180" : ""}
                  `}
                />
              </button>

              <AnimatePresence initial={false}>
                {mobileServicesOpen && (
                  <motion.div
                    id="mobile-services"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: reduceMotion ? 0 : 0.22 }}
                    className="overflow-hidden"
                  >
                    <div className="mx-1 mb-1.5 flex flex-col gap-1 rounded-2xl bg-cream/85 p-2">
                      {serviceList.map(
                        ({ label, description, href, icon: Icon }) => {
                          const active = isActive(href);
                          return (
                            <Link
                              key={href}
                              href={href}
                              onClick={closeMenus}
                              aria-current={active ? "page" : undefined}
                              className={`
                                flex items-center gap-3 rounded-xl p-2.5
                                transition-colors
                                ${active ? "bg-sage-light" : "hover:bg-white"}
                              `}
                            >
                              <span
                                className={`
                                  grid size-9 shrink-0 place-items-center
                                  rounded-xl
                                  ${
                                    active
                                      ? "bg-brand text-white"
                                      : "bg-sage-light text-brand"
                                  }
                                `}
                              >
                                <Icon size={17} strokeWidth={1.65} />
                              </span>

                              <div className="min-w-0 flex-1">
                                <div className="text-[13px] font-semibold text-brand">
                                  {label}
                                </div>
                                <div className="truncate text-[11px] text-charcoal/65">
                                  {description}
                                </div>
                              </div>

                              <ArrowUpRight
                                size={14}
                                className="shrink-0 text-gold"
                              />
                            </Link>
                          );
                        }
                      )}

                      <Link
                        href="/#services"
                        onClick={closeMenus}
                        className="
                          flex items-center justify-between rounded-xl
                          px-3 py-2.5 text-xs font-semibold text-brand
                          hover:bg-white
                        "
                      >
                        View Boarding &amp; Grooming
                        <ArrowRight size={15} className="text-gold-dark" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {navLinks.slice(2).map(({ label, href }) => {
                const active = isActive(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={closeMenus}
                    aria-current={active ? "page" : undefined}
                    className={`
                      flex items-center justify-between rounded-2xl
                      px-4 py-3 text-sm font-semibold
                      transition-colors duration-200
                      ${
                        active
                          ? "bg-sage-light text-brand"
                          : "text-charcoal hover:bg-cream"
                      }
                    `}
                  >
                    <span>{label}</span>
                    {active && (
                      <span className="size-1.5 rounded-full bg-gold" />
                    )}
                  </Link>
                );
              })}

              {/* MOBILE FOOTER CTA */}

              <div className="mt-2 border-t border-brand/[0.08] px-1 pb-1 pt-3">
                <a
                  href={whatsappHref}
                  onClick={closeMenus}
                  className="mb-2 flex min-h-11 items-center justify-center gap-2 rounded-full border border-brand/15 text-sm font-semibold text-brand hover:bg-sage-light"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  Chat on WhatsApp
                </a>
                <Link
                  href="/contact"
                  onClick={closeMenus}
                  className="
                    flex items-center justify-center gap-2.5
                    rounded-full bg-brand py-3.5
                    text-sm font-semibold text-white
                    shadow-[0_8px_20px_rgba(16,59,40,0.2)]
                    transition-colors duration-200
                    hover:bg-brand-dark
                  "
                >
                  <span>Book a Stay or Grooming</span>
                  <ArrowRight size={16} />
                </Link>

                <div className="mt-2.5 flex items-center justify-center gap-1.5 text-[11px] font-medium text-charcoal/60">
                  <MapPin size={12} className="text-gold-dark" />
                  <span>Chennai, Tamil Nadu</span>
                </div>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
