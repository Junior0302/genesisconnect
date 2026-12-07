"use client";

import { businessEmail, businessPhone, businessPhoneHref } from "@/lib/seo";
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
      <section className="px-5 pb-10 pt-28 md:px-10 md:pb-14 md:pt-32">
        <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-12 lg:gap-14 lg:items-end">
          <div className="lg:col-span-6">
            <h1 className="hero-title max-w-xl whitespace-pre-line font-serif text-5xl leading-[0.95] tracking-[-0.04em] text-[#FAF9F6] sm:text-6xl md:text-7xl">
              {t("Hero.title")}
            </h1>
          </div>

          <div className="hero-panel lg:col-span-6">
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
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 md:px-10 md:pb-32">
        <div className="mx-auto w-full max-w-3xl border-t border-[#FAF9F6]/10 pt-12 md:pt-16">
          <div id="contact-form">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
