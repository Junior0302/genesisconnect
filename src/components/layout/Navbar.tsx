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

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1280px)");
    const onChange = () => {
      if (media.matches) setIsOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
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
        className={`site-header fixed inset-x-0 top-0 z-[100] max-w-full overflow-x-clip border-b transition-[padding,background-color,border-color] duration-500 pointer-events-none ${
          isScrolled
            ? "is-scrolled border-[#FAF9F6]/10 bg-[#2A1C15]/88 backdrop-blur-xl"
            : "border-[#FAF9F6]/[0.04] bg-[#2A1C15]/25 backdrop-blur-md"
        }`}
      >
        <div className="page-shell flex min-w-0 items-center justify-between gap-2 sm:gap-4">
          <TransitionLink
            href="/"
            className="nav-logo pointer-events-auto relative z-[60] inline-flex min-h-11 shrink-0 items-center text-[#FAF9F6] transition-opacity hover:opacity-80"
            aria-label="Genesis Connect Home"
            transitionPreset="fast"
            onClick={() => {
              if (pathname === "/") setIsOpen(false);
            }}
          >
            <Logo
              className={`transition-all duration-500 ${
                isScrolled ? "text-xl md:text-2xl 2xl:text-[1.7rem]" : "text-2xl md:text-3xl 2xl:text-[2rem]"
              }`}
            />
          </TransitionLink>

        <nav
          className="pointer-events-auto hidden min-w-0 items-center gap-3 xl:flex xl:gap-6 2xl:gap-10"
          aria-label="Primary"
        >
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <TransitionLink
                key={item.href}
                href={item.href}
                className={`group relative inline-flex min-h-11 items-center whitespace-nowrap text-[0.72rem] uppercase tracking-[0.18em] text-[#FAF9F6] transition-opacity xl:text-[0.84rem] 2xl:text-[0.9rem] ${
                  active ? "opacity-100" : "opacity-75 hover:opacity-100"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {item.name}
                <span
                  className={`absolute bottom-2 left-0 h-px w-full origin-left bg-[#FAF9F6] transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </TransitionLink>
            );
          })}

          <div className="ml-1 flex items-center gap-0.5 border-l border-[#FAF9F6]/20 pl-3 xl:gap-1 xl:pl-5">
            {LOCALES.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => switchLocale(l)}
                aria-pressed={locale === l}
                className={`inline-flex min-h-11 min-w-11 items-center justify-center text-[0.7rem] uppercase tracking-[0.16em] transition-colors xl:text-[0.78rem] ${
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

        <div className="pointer-events-auto relative z-[60] flex shrink-0 items-center xl:hidden">
          <div className="flex items-center">
            {LOCALES.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => switchLocale(l)}
                aria-pressed={locale === l}
                className={`inline-flex h-11 min-w-10 items-center justify-center px-0.5 text-[0.65rem] uppercase tracking-[0.12em] min-[380px]:min-w-11 min-[380px]:px-1.5 min-[380px]:text-[0.7rem] ${
                  locale === l
                    ? "font-semibold text-[#FAF9F6]"
                    : "text-[#FAF9F6]/70"
                }`}
              >
                {l === "zh" ? "中文" : l}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="flex h-11 w-11 shrink-0 items-center justify-center text-[#FAF9F6]"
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
        </div>
        </div>
      </header>

      <div
        className={`mobile-menu fixed inset-0 z-[95] xl:hidden ${
          isOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!isOpen}
      >
        <div className="mobile-menu-bg absolute inset-0 bg-[#2A1C15]" />

        <div className="page-shell relative z-10 flex h-full min-w-0 flex-col pb-[max(3.5rem,calc(env(safe-area-inset-bottom,0px)+2.5rem))] pt-[calc(5.75rem+env(safe-area-inset-top,0px))]">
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
                  className={`mobile-link flex min-h-11 items-center border-b border-[#FAF9F6]/10 py-4 font-serif text-[1.75rem] leading-none tracking-[-0.02em] text-[#FAF9F6] opacity-0 transition-opacity sm:text-[2rem] ${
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

          <div className="mobile-link mt-6 flex items-center justify-center gap-2 opacity-0 sm:mt-8 sm:gap-4">
            {LOCALES.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => switchLocale(l)}
                aria-pressed={locale === l}
                className={`inline-flex min-h-11 min-w-11 items-center justify-center text-xs uppercase tracking-[0.18em] ${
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
