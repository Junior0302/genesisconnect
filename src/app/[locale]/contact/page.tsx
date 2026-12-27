"use client";

import { businessEmail, businessPhone, businessPhoneHref, publicStudioLocation } from "@/lib/seo";
import { whatsappUrl } from "@/lib/socialLinks";
import { Link } from "@/i18n/routing";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useSoundContext } from "@/context/SoundContext";
import { useTranslations } from "next-intl";
import ContactForm from "@/components/contact/ContactForm";

export default function ContactPage() {
  const t = useTranslations("ContactPage");
  const containerRef = useRef<HTMLDivElement>(null);
  const { playSound } = useSoundContext();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap
        .timeline()
        .from(".hero-title", {
          y: 48,
          opacity: 0,
          duration: 1.1,
          ease: "power3.out",
          delay: 0.15,
        })
        .from(
          ".hero-panel",
          {
            y: 28,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
          },
          "-=0.7"
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full max-w-full overflow-x-clip bg-[#2A1C15] text-[#FAF9F6]"
    >
      <section className="pb-10 pt-28 md:pb-14 md:pt-32">
        <div className="page-shell grid w-full gap-8 sm:gap-10 lg:grid-cols-12 lg:items-end lg:gap-14">
          <div className="min-w-0 lg:col-span-6">
            <h1 className="hero-title max-w-xl break-words whitespace-pre-line font-serif text-4xl leading-[1.02] tracking-[-0.03em] text-[#FAF9F6] sm:text-5xl sm:leading-[0.95] sm:tracking-[-0.04em] md:text-7xl">
              {t("Hero.title")}
            </h1>
          </div>

          <div className="hero-panel min-w-0 lg:col-span-6">
            <p className="mb-5 max-w-md font-serif text-xl leading-snug text-[#FAF9F6] md:text-2xl">
              {t("Hero.subtitle")}
            </p>
            <p className="mb-8 max-w-md text-sm font-light leading-relaxed text-[#FAF9F6]/70 md:text-base">
              {t("Hero.description")}
            </p>
            <div className="flex flex-col gap-3 text-sm md:flex-row md:flex-wrap md:items-center md:gap-6">
              <a
                href={`mailto:${businessEmail}`}
                className="break-all font-serif text-lg text-[#FAF9F6] transition-colors hover:text-[#D4AF37] md:text-xl"
                onMouseEnter={() => playSound("focus_grain")}
              >
                {businessEmail}
              </a>
              <a
                href={businessPhoneHref}
                className="font-serif text-lg text-[#FAF9F6]/85 transition-colors hover:text-[#D4AF37] md:text-xl"
                onMouseEnter={() => playSound("focus_grain")}
              >
                {businessPhone}
              </a>
              <a
                href={whatsappUrl}
                className="font-serif text-lg text-[#FAF9F6]/85 transition-colors hover:text-[#D4AF37] md:text-xl"
                onMouseEnter={() => playSound("focus_grain")}
              >
                WhatsApp
              </a>
            </div>
            <p className="mt-6 max-w-md text-sm font-light leading-relaxed text-[#FAF9F6]/70 md:text-base">
              {publicStudioLocation}
            </p>
            <p className="mt-2 max-w-md text-sm font-light leading-relaxed text-[#FAF9F6]/70 md:text-base">
              {t("Hero.hours")}
            </p>
            <p className="mt-2 max-w-md text-sm font-light leading-relaxed text-[#FAF9F6]/70 md:text-base">
              {t("Hero.offices")}
            </p>
            <div className="mt-5 flex flex-wrap gap-4 text-xs uppercase tracking-[0.16em] text-[#FAF9F6]/70">
              <Link href="/villes" className="inline-flex min-h-11 items-center hover:text-[#FAF9F6]">
                {t("Hero.cities")}
              </Link>
              <Link href="/journal" className="inline-flex min-h-11 items-center hover:text-[#FAF9F6]">
                {t("Hero.journal")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-24 md:pb-32">
        <div className="page-shell w-full">
          <div className="mx-auto w-full max-w-3xl border-t border-[#FAF9F6]/10 pt-10 sm:pt-12 md:pt-16 xl:max-w-4xl">
            <div id="contact-form">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
