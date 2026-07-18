"use client";

import { businessEmail } from "@/lib/seo";
import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSoundContext } from "@/context/SoundContext";
import { useTranslations } from "next-intl";
import TransitionLink from "@/components/ui/TransitionLink";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ContactPage() {
  const t = useTranslations("ContactPage");
  const tNav = useTranslations("Navigation");
  const containerRef = useRef<HTMLDivElement>(null);
  const { playSound } = useSoundContext();
  const mailSubject = t("MailTemplate.subject");
  const mailBody = t("MailTemplate.body");

  const mailtoHref = useMemo(
    () =>
      `mailto:${businessEmail}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`,
    [mailBody, mailSubject]
  );

  const serviceItems = [
    t("Services.items.website"),
    t("Services.items.exp3d"),
  ];

  const steps = [
    {
      title: t("Steps.items.one.title"),
      text: t("Steps.items.one.text"),
    },
    {
      title: t("Steps.items.two.title"),
      text: t("Steps.items.two.text"),
    },
    {
      title: t("Steps.items.three.title"),
      text: t("Steps.items.three.text"),
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-hero", {
        y: 48,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.15,
      });

      gsap.utils.toArray<HTMLElement>(".reveal-text").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full min-h-screen overflow-hidden bg-[#2A1C15] text-[#FAF9F6]"
    >
      <section className="px-5 pt-28 pb-12 sm:px-6 md:px-12 md:pt-36 md:pb-16 lg:px-16">
        <div className="contact-hero mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:gap-16 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-5 text-[11px] uppercase tracking-[0.28em] text-[#FAF9F6]/45">
              {t("Hero.eyebrow")}
            </p>
            <h1 className="max-w-3xl font-serif text-[2.6rem] leading-[0.95] tracking-[-0.03em] text-[#FAF9F6] sm:text-5xl md:text-6xl lg:text-[4.4rem]">
              {t("Hero.title")}
            </h1>
            <p className="mt-6 max-w-xl text-base font-light leading-relaxed text-[#FAF9F6]/72 md:text-lg">
              {t("Hero.lead")}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {serviceItems.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#FAF9F6]/12 px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-[#FAF9F6]/70"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[28px] border border-[#FAF9F6]/10 bg-[#241710]/70 p-6 backdrop-blur-xl sm:p-8">
              <p className="mb-3 text-[11px] uppercase tracking-[0.22em] text-[#FAF9F6]/40">
                {t("Hero.mailLabel")}
              </p>
              <a
                href={mailtoHref}
                data-allow-copy
                className="break-all font-serif text-xl text-[#FAF9F6] transition-colors duration-300 hover:text-[#D4AF37] sm:text-2xl"
                onMouseEnter={() => playSound("focus_grain")}
              >
                {t("Hero.mailPreview")}
              </a>
              <a
                href={mailtoHref}
                className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full border border-[#FAF9F6]/30 px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#FAF9F6] transition-all duration-500 hover:bg-[#FAF9F6] hover:text-[#2A1C15] sm:w-auto"
                onMouseEnter={() => playSound("focus_grain")}
              >
                {t("Hero.button")}
              </a>
              <p className="mt-6 text-sm font-light leading-relaxed text-[#FAF9F6]/50">
                <TransitionLink
                  href="/services"
                  className="underline decoration-[#FAF9F6]/20 underline-offset-4 transition-colors hover:text-[#D4AF37]"
                >
                  {tNav("services")}
                </TransitionLink>
                {" · "}
                <TransitionLink
                  href="/work"
                  className="underline decoration-[#FAF9F6]/20 underline-offset-4 transition-colors hover:text-[#D4AF37]"
                >
                  {tNav("work")}
                </TransitionLink>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-6 md:px-12 md:pb-28 lg:px-16">
        <div className="mx-auto max-w-6xl border-t border-[#FAF9F6]/10 pt-12 md:pt-16">
          <p className="reveal-text mb-10 text-[11px] uppercase tracking-[0.24em] text-[#FAF9F6]/40">
            {t("Steps.title")}
          </p>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="reveal-text rounded-[24px] border border-[#FAF9F6]/8 bg-[#241710]/40 p-6 md:p-7"
              >
                <span className="mb-5 block text-[11px] uppercase tracking-[0.2em] text-[#D4AF37]">
                  0{index + 1}
                </span>
                <h2 className="mb-3 font-serif text-2xl text-[#FAF9F6]">
                  {step.title}
                </h2>
                <p className="text-sm font-light leading-relaxed text-[#FAF9F6]/65 md:text-base">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
