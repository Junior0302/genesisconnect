"use client";

import { usePathname, useRouter } from "@/i18n/routing";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState, useEffect, useRef } from "react";
import { Menu as MenuIcon, X } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import TransitionLink from "@/components/ui/TransitionLink";
import Logo from "@/components/ui/Logo";
import { useTransition } from "@/context/TransitionContext";

type MenuItem = {
  name: string;
  href: string;
};

const LOCALES = ["fr", "en", "zh"] as const;

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();
  const t = useTranslations("Navigation");
  const { isNavigating } = useTransition();

  const navItems = useMemo<MenuItem[]>(
    () => [
      { name: t("home"), href: "/" },
      { name: t("services"), href: "/services" },
      { name: t("work"), href: "/work" },
      { name: t("help"), href: "/help" },
      { name: t("contact"), href: "/contact" },
    ],
    [t]
  );

  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const previousPathnameRef = useRef(pathname);
  const isOpenRef = useRef(isOpen);

  const switchLocale = (newLocale: string) => {
    const path = pathname === "/" ? "" : pathname;
    window.location.assign(`/${newLocale}${path}`);
  };

  useEffect(() => {
    isOpenRef.current = isOpen;
  }, [isOpen]);

  useEffect(() => {
    if (previousPathnameRef.current === pathname) return;
    previousPathnameRef.current = pathname;
    if (!isOpenRef.current || isNavigating) return;
    const id = window.requestAnimationFrame(() => setIsOpen(false));
    return () => window.cancelAnimationFrame(id);
  }, [isNavigating, pathname]);

  useEffect(() => {
    const r = router as unknown as {
      prefetch?: (href: string) => void | Promise<void>;
    };
    if (typeof r.prefetch !== "function") return;
    for (const item of navItems) void r.prefetch(item.href);
  }, [navItems, router]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useGSAP(() => {
    gsap.set(".mobile-menu", { opacity: 0, pointerEvents: "none" });
    gsap.set(".mobile-menu-bg", { scaleY: 0, transformOrigin: "top" });
    gsap.set(".mobile-link", { y: 24, opacity: 0 });

    const tl = gsap.timeline({
      paused: true,
      onReverseComplete: () => {
        gsap.set(".mobile-menu", { pointerEvents: "none" });
      },
    });

    tl.to(".mobile-menu", {
      opacity: 1,
      duration: 0.28,
      ease: "power2.out",
      onStart: () => {
        gsap.set(".mobile-menu", { pointerEvents: "auto" });
      },
    })
      .to(
        ".mobile-menu-bg",
        { scaleY: 1, duration: 0.45, ease: "power3.out" },
        "-=0.18"
      )
      .to(
        ".mobile-link",
        { y: 0, opacity: 1, stagger: 0.05, duration: 0.45, ease: "power3.out" },
        "-=0.2"
      );

    menuTimelineRef.current = tl;
    return () => {
      tl.kill();
      menuTimelineRef.current = null;
    };
  }, [locale, pathname]);

  useEffect(() => {
    const tl = menuTimelineRef.current;
    if (!tl) return;
    if (isOpen) tl.play(0);
    else tl.reverse();
  }, [isOpen, locale, pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <header
        className={`content-offset fixed left-0 top-0 z-[80] flex w-full items-center justify-between border-b transition-[padding,background-color,border-color] duration-500 pointer-events-none ${
          isScrolled
            ? "border-[#FAF9F6]/10 bg-[#2A1C15]/88 py-3.5 backdrop-blur-xl md:py-4"
            : "border-[#FAF9F6]/[0.04] bg-[#2A1C15]/25 py-4 backdrop-blur-md md:py-6"
        }`}
      >
        <TransitionLink
          href="/"
          className="nav-logo pointer-events-auto relative z-[60] text-[#FAF9F6] transition-opacity hover:opacity-80"
          aria-label="Genesis Connect Home"
          transitionPreset="fast"
          onClick={() => {
            if (pathname === "/") setIsOpen(false);
          }}
        >
          <Logo
            className={`transition-all duration-500 ${
              isScrolled ? "text-xl md:text-2xl" : "text-2xl md:text-3xl"
            }`}
          />
        </TransitionLink>

        <nav
          className="pointer-events-auto hidden items-center gap-7 lg:flex lg:gap-10"
          aria-label="Primary"
        >
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <TransitionLink
                key={item.href}
                href={item.href}
                className={`group relative text-[0.72rem] uppercase tracking-[0.2em] text-[#FAF9F6] transition-opacity lg:text-[0.8rem] ${
                  active ? "opacity-100" : "opacity-75 hover:opacity-100"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {item.name}
                <span
                  className={`absolute -bottom-1.5 left-0 h-px w-full origin-left bg-[#FAF9F6] transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </TransitionLink>
            );
          })}

          <div className="ml-1 flex gap-3 border-l border-[#FAF9F6]/20 pl-5">
            {LOCALES.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => switchLocale(l)}
                aria-pressed={locale === l}
                className={`text-[0.7rem] uppercase tracking-[0.16em] transition-colors ${
                  locale === l
                    ? "font-semibold text-[#FAF9F6]"
                    : "text-[#FAF9F6]/70 hover:text-[#FAF9F6]"
                }`}
              >
                {l === "zh" ? "中文" : l}
              </button>
            ))}
          </div>
        </nav>

        <button
          type="button"
          className="pointer-events-auto relative z-50 -mr-1 p-2 text-[#FAF9F6] lg:hidden"
          onClick={() => setIsOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          <span className="relative flex h-8 w-8 items-center justify-center">
            {isOpen ? (
              <X size={24} strokeWidth={1.25} />
            ) : (
              <MenuIcon size={24} strokeWidth={1.25} />
            )}
          </span>
        </button>
      </header>

      <div
        className={`mobile-menu fixed inset-0 z-[70] lg:hidden ${
          isOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!isOpen}
      >
        <div className="mobile-menu-bg absolute inset-0 bg-[#2A1C15]" />

        <div className="relative z-10 flex h-full flex-col px-6 pb-8 pt-24">
          <nav
            id="mobile-navigation"
            className="flex flex-1 flex-col items-stretch justify-center gap-1"
          >
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <TransitionLink
                  key={item.href}
                  href={item.href}
                  transitionPreset="fast"
                  className={`mobile-link border-b border-[#FAF9F6]/10 py-4 font-serif text-[2rem] leading-none tracking-[-0.02em] text-[#FAF9F6] opacity-0 transition-opacity ${
                    active ? "opacity-100" : "hover:opacity-80"
                  }`}
                  onClick={() => setIsOpen(false)}
                  aria-current={active ? "page" : undefined}
                >
                  {item.name}
                </TransitionLink>
              );
            })}
          </nav>

          <div className="mobile-link mt-8 flex items-center justify-center gap-5 opacity-0">
            {LOCALES.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => switchLocale(l)}
                aria-pressed={locale === l}
                className={`text-xs uppercase tracking-[0.22em] ${
                  locale === l
                    ? "border-b border-[#FAF9F6] font-semibold text-[#FAF9F6]"
                    : "text-[#FAF9F6]/65"
                }`}
              >
                {l === "zh" ? "中文" : l}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
