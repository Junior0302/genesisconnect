"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTranslations } from "next-intl";
import TransitionLink from "@/components/ui/TransitionLink";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function StudioPage() {
  const t = useTranslations("StudioPage");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.from(".studio-hero-title", {
        y: 48,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",
        delay: 0.15,
      }).from(
        ".studio-hero-copy",
        {
          y: 28,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
        },
        "-=0.7"
      );

      gsap.utils.toArray<HTMLElement>(".studio-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 36, opacity: 0 },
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

  const pillars = [
    { title: t("Pillars.Item1.title"), text: t("Pillars.Item1.text") },
    { title: t("Pillars.Item2.title"), text: t("Pillars.Item2.text") },
    { title: t("Pillars.Item3.title"), text: t("Pillars.Item3.text") },
  ];

  return (
    <div
      ref={containerRef}
      className="w-full min-h-screen overflow-hidden bg-[#2A1C15] text-[#FAF9F6]"
    >
      {/* Compact editorial hero — not a home-style full-viewport manifesto */}
      <section className="px-5 pb-10 pt-28 sm:px-6 md:px-12 md:pt-36">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#FAF9F6]/45">
              {t("Hero.eyebrow")}
            </p>
            <h1 className="studio-hero-title mt-5 font-serif text-[2.6rem] leading-[0.92] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              {t("Hero.title")}
            </h1>
          </div>
          <div className="studio-hero-copy flex flex-col justify-end lg:col-span-7 lg:pb-2">
            <p className="max-w-xl font-serif text-xl leading-snug text-[#FAF9F6] md:text-2xl">
              {t("Hero.lead")}
            </p>
            <p className="mt-5 max-w-xl text-sm font-light leading-relaxed text-[#FAF9F6]/65 md:text-base">
              {t("Hero.description")}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <TransitionLink
                href="/work"
                className="inline-flex items-center rounded-full border border-[#FAF9F6]/30 px-7 py-3 text-sm uppercase tracking-[0.22em] text-[#FAF9F6] transition-all duration-500 hover:bg-[#FAF9F6] hover:text-[#2A1C15]"
              >
                {t("Hero.ctaWork")}
              </TransitionLink>
              <TransitionLink
                href="/services"
                className="inline-flex items-center rounded-full border border-[#FAF9F6]/15 px-7 py-3 text-sm uppercase tracking-[0.22em] text-[#FAF9F6]/75 transition-colors hover:border-[#FAF9F6]/35 hover:text-[#FAF9F6]"
              >
                {t("Hero.ctaServices")}
              </TransitionLink>
            </div>
          </div>
        </div>
      </section>

      {/* Who we are — horizontal band, not centered home Purpose */}
      <section className="border-y border-[#FAF9F6]/10 bg-[#251812] px-6 py-16 md:px-12 md:py-20">
        <div className="studio-reveal mx-auto grid max-w-7xl gap-8 md:grid-cols-[0.35fr_0.65fr] md:items-start">
          <p className="text-xs uppercase tracking-[0.28em] text-[#D4AF37]">
            {t("About.eyebrow")}
          </p>
          <div>
            <p className="font-serif text-2xl leading-snug text-[#FAF9F6] md:text-3xl">
              {t("About.text")}
            </p>
            <p className="mt-6 max-w-2xl text-sm font-light leading-relaxed text-[#FAF9F6]/65 md:text-base">
              {t("About.detail")}
            </p>
          </div>
        </div>
      </section>

      {/* Pillars as stacked editorial rows */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="studio-reveal mb-14 flex items-end justify-between gap-6 border-b border-[#FAF9F6]/10 pb-6">
            <h2 className="font-serif text-3xl md:text-4xl">{t("Pillars.title")}</h2>
            <p className="hidden max-w-xs text-right text-xs uppercase tracking-[0.22em] text-[#FAF9F6]/40 md:block">
              {t("Pillars.eyebrow")}
            </p>
          </div>
          <div className="flex flex-col">
            {pillars.map((item, index) => (
              <div
                key={item.title}
                className="studio-reveal grid gap-4 border-b border-[#FAF9F6]/10 py-10 md:grid-cols-[120px_1fr_1.2fr] md:gap-10"
              >
                <span className="text-sm tracking-[0.2em] text-[#FAF9F6]/35">
                  0{index + 1}
                </span>
                <h3 className="font-serif text-2xl text-[#FAF9F6] md:text-3xl">
                  {item.title}
                </h3>
                <p className="text-sm font-light leading-relaxed text-[#FAF9F6]/65 md:text-base">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Focus: sites + 3D only */}
      <section className="bg-[#251812] px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="studio-reveal max-w-2xl">
            <p className="text-xs uppercase tracking-[0.28em] text-[#FAF9F6]/40">
              {t("Focus.eyebrow")}
            </p>
            <h2 className="mt-5 font-serif text-3xl leading-tight md:text-5xl">
              {t("Focus.title")}
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="studio-reveal rounded-[32px] border border-[#FAF9F6]/10 bg-[#241710]/55 p-8 md:p-10">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
                01
              </p>
              <h3 className="mt-5 font-serif text-3xl">{t("Focus.Web.title")}</h3>
              <p className="mt-4 text-sm font-light leading-relaxed text-[#FAF9F6]/68 md:text-base">
                {t("Focus.Web.text")}
              </p>
            </div>
            <div className="studio-reveal rounded-[32px] border border-[#FAF9F6]/10 bg-[#241710]/55 p-8 md:p-10">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
                02
              </p>
              <h3 className="mt-5 font-serif text-3xl">{t("Focus.ThreeD.title")}</h3>
              <p className="mt-4 text-sm font-light leading-relaxed text-[#FAF9F6]/68 md:text-base">
                {t("Focus.ThreeD.text")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet base + CTA */}
      <section className="px-6 py-20 md:px-12 md:py-24">
        <div className="studio-reveal mx-auto flex max-w-7xl flex-col gap-10 border-t border-[#FAF9F6]/10 pt-14 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.28em] text-[#FAF9F6]/40">
              {t("Base.eyebrow")}
            </p>
            <p className="mt-4 font-serif text-2xl leading-snug md:text-3xl">
              {t("Base.text")}
            </p>
            <p className="mt-4 text-sm font-light text-[#FAF9F6]/55">
              {t("Base.detail")}
            </p>
          </div>
          <TransitionLink
            href="/contact"
            className="inline-flex items-center rounded-full border border-[#FAF9F6]/30 px-7 py-3 text-sm uppercase tracking-[0.22em] text-[#FAF9F6] transition-all duration-500 hover:bg-[#FAF9F6] hover:text-[#2A1C15]"
          >
            {t("Base.cta")}
          </TransitionLink>
        </div>
      </section>
    </div>
  );
}
