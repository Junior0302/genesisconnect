"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTranslations } from "next-intl";

// Register ScrollTrigger
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function StudioPage() {
  const t = useTranslations('StudioPage');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. HERO REVEAL (Initial Load)
      const tl = gsap.timeline();
      tl.from(".hero-title", {
        y: 80,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out",
        delay: 0.2,
      })
      .from(".hero-desc", {
        y: 40,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
      }, "-=1.0");

      // 2. SCROLL REVEALS
      gsap.utils.toArray<HTMLElement>(".reveal-text").forEach((el) => {
        gsap.fromTo(el, 
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none reverse",
            }
          }
        );
      });

      // 3. PHILOSOPHY GRID STAGGER
      gsap.fromTo(".philosophy-item",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".philosophy-grid",
            start: "top 80%",
          }
        }
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full max-w-full min-h-screen overflow-x-clip bg-[#2A1C15] text-[#FAF9F6]">
      <section className="flex flex-col justify-center pb-10 pt-28 md:pb-14 md:pt-32">
        <div className="page-shell flex w-full flex-col justify-center">
          <h1 className="hero-title mb-5 max-w-4xl break-words whitespace-pre-line font-serif text-4xl leading-[0.95] tracking-tight text-[#FAF9F6] sm:text-5xl md:mb-6 md:text-6xl lg:text-7xl">
            {t("Hero.title")}
          </h1>
          <div className="hero-desc w-full max-w-xl py-2">
            <p className="mb-3 font-serif text-lg leading-tight text-[#FAF9F6] md:mb-5 md:text-2xl">
              {t("Hero.subtitle")}
            </p>
            <p className="max-w-xl text-sm font-light leading-relaxed text-[#FAF9F6]/78 md:text-lg">
              {t("Hero.description")}
            </p>
          </div>
        </div>
      </section>

      <section className="flex min-h-[70vh] flex-col items-center justify-center bg-[#251812] py-16 text-center sm:py-20 md:py-24">
        <div className="page-shell reveal-text max-w-3xl">
          <h2 className="mb-8 break-words text-xs uppercase tracking-[0.28em] text-[#FAF9F6]/40 sm:mb-10 sm:tracking-[0.32em]">
            {t("Purpose.title")}
          </h2>
          <p className="mb-10 break-words font-serif text-2xl leading-tight text-[#FAF9F6] md:text-4xl">
            {t("Purpose.heading")}
            <span className="mt-4 block italic opacity-60">{t("Purpose.sub1")}</span>
            <span className="mt-2 block italic opacity-60">{t("Purpose.sub2")}</span>
          </p>
          <p className="mx-auto max-w-2xl text-base font-light leading-relaxed text-[#FAF9F6]/70 md:text-lg">
            {t("Purpose.text")}
          </p>
        </div>
      </section>

      <section className="flex min-h-[50vh] items-center py-16 sm:py-20 md:py-24">
        <div className="page-shell reveal-text flex w-full flex-col gap-8 md:flex-row md:items-baseline md:gap-16">
          <div className="min-w-0 md:w-2/5">
            <h2 className="break-words whitespace-pre-line font-serif text-3xl leading-tight md:text-5xl">
              {t("GlobalLocation.heading")}
            </h2>
          </div>
          <div className="min-w-0 md:w-3/5">
            <p className="mb-6 text-base font-light leading-relaxed text-[#FAF9F6]/80 md:text-xl">
              {t("GlobalLocation.text")}
            </p>
            <div className="flex flex-col gap-2">
              <p className="font-serif text-xl italic text-[#FAF9F6]/60 md:text-2xl">
                {t("GlobalLocation.sub1")}
              </p>
              <p className="font-serif text-xl italic text-[#FAF9F6]/60 md:text-2xl">
                {t("GlobalLocation.sub2")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="flex min-h-[80vh] flex-col justify-center bg-[#251812] py-16 sm:py-20 md:py-24">
        <div className="page-shell w-full">
          <h2 className="reveal-text mb-10 inline-block border-b border-[#FAF9F6]/10 pb-4 text-xs uppercase tracking-[0.2em] text-[#FAF9F6]/40 sm:mb-14">
            {t("Philosophy.title")}
          </h2>
          <div className="philosophy-grid grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12 xl:grid-cols-3 xl:gap-16">
            <div className="philosophy-item flex flex-col gap-5">
              <span className="font-sans text-sm tracking-widest opacity-30">01</span>
              <h3 className="break-words font-serif text-2xl text-[#FAF9F6] md:text-3xl">
                {t("Philosophy.Item1.title")}
              </h3>
              <p className="whitespace-pre-line font-light leading-relaxed text-[#FAF9F6]/60">
                {t("Philosophy.Item1.text")}
              </p>
            </div>
            <div className="philosophy-item flex flex-col gap-5">
              <span className="font-sans text-sm tracking-widest opacity-30">02</span>
              <h3 className="break-words font-serif text-2xl text-[#FAF9F6] md:text-3xl">
                {t("Philosophy.Item2.title")}
              </h3>
              <p className="font-light leading-relaxed text-[#FAF9F6]/60">
                {t("Philosophy.Item2.text")}
              </p>
            </div>
            <div className="philosophy-item flex flex-col gap-5">
              <span className="font-sans text-sm tracking-widest opacity-30">03</span>
              <h3 className="break-words font-serif text-2xl text-[#FAF9F6] md:text-3xl">
                {t("Philosophy.Item3.title")}
              </h3>
              <p className="whitespace-pre-line font-light leading-relaxed text-[#FAF9F6]/60">
                {t("Philosophy.Item3.text")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="flex min-h-[60vh] flex-col items-center justify-center py-16 text-center sm:py-20 md:py-24">
        <div className="page-shell reveal-text max-w-3xl">
          <h2 className="mb-8 break-words text-xs uppercase tracking-[0.28em] text-[#FAF9F6]/40 sm:mb-10 sm:tracking-[0.32em]">
            {t("Commitment.title")}
          </h2>
          <p className="mb-12 text-lg font-light leading-relaxed text-[#FAF9F6]/80 sm:text-xl md:text-3xl">
            {t("Commitment.text")}
          </p>
          <div className="flex flex-col gap-3">
            <p className="break-words font-serif text-3xl text-[#FAF9F6] md:text-5xl">
              {t("Commitment.statement1")}
            </p>
            <p className="break-words font-serif text-3xl italic text-[#D4AF37] md:text-5xl">
              {t("Commitment.statement2")}
            </p>
          </div>
        </div>
      </section>

      <div className="h-16 md:h-24" />
    </div>
  );
}
