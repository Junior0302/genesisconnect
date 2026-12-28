"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSoundContext } from "@/context/SoundContext";
import { createBlurPlaceholder } from "@/lib/imagePlaceholders";
import { projectLinks } from "@/lib/projectLinks";
import TransitionLink from "@/components/ui/TransitionLink";
import Reveal from "@/components/ui/Reveal";
import LocalSeoSection from "@/components/seo/LocalSeoSection";
import Image from "next/image";
import { businessEmail } from "@/lib/seo";
import { useIntroReady } from "@/hooks/useIntroReady";

const EASE = [0.16, 1, 0.3, 1] as const;

const heroItem = {
  hidden: { opacity: 0, y: 32, filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.05, ease: EASE },
  },
};

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const t = useTranslations("HomePage");
  const containerRef = useRef<HTMLDivElement>(null);
  const { playSound } = useSoundContext();
  const galleryBlurPlaceholder = createBlurPlaceholder("#2A1C15", "#4B3428");
  const reduceMotion = useReducedMotion();
  const introReady = useIntroReady();
  const playHero = introReady && reduceMotion !== true;

  const projects = [
    {
      name: t("Gallery.projects.p5.name"),
      type: t("Gallery.projects.p5.type"),
      year: "2024",
      color: "bg-[#E8E0D4]",
      imageSrc: "/images/project/aurore.png",
      url: projectLinks.aurore,
    },
    {
      name: t("Gallery.projects.p1.name"),
      type: t("Gallery.projects.p1.type"),
      year: "2024",
      color: "bg-[#3A2C25]",
      imageSrc:
        "/images/project/Capture d’écran_2-7-2026_14820_blessing-pearl.vercel.app.jpeg",
      url: projectLinks.blessingPearl,
    },
    {
      name: t("Gallery.projects.p2.name"),
      type: t("Gallery.projects.p2.type"),
      year: "2024",
      color: "bg-[#2B2E36]",
      imageSrc: "/images/tnsprojetimg.png",
      url: projectLinks.tnsDrink,
    },
    {
      name: t("Gallery.projects.p3.name"),
      type: t("Gallery.projects.p3.type"),
      year: "2024",
      color: "bg-[#253A30]",
      imageSrc:
        "/images/project/Capture d’écran_2-7-2026_1493_floral-lemon.vercel.app.jpeg",
      url: projectLinks.floralLemon,
    },
    {
      name: t("Gallery.projects.p4.name"),
      type: t("Gallery.projects.p4.type"),
      year: "2024",
      color: "bg-[#252A3A]",
      imageSrc:
        "/images/project/Capture d’écran_2-7-2026_14126_motorvalor-seven.vercel.app.jpeg",
      url: projectLinks.motorvalor,
    },
  ];

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (reduceMotion) return;

      if (window.innerWidth < 768) return;

      const gallerySection = containerRef.current?.querySelector(
        ".gallery-section"
      ) as HTMLElement | null;
      const galleryTrack = containerRef.current?.querySelector(
        ".gallery-track"
      ) as HTMLElement | null;

      if (!gallerySection || !galleryTrack) return;

      const getDistance = () =>
        Math.max(galleryTrack.scrollWidth - gallerySection.clientWidth, 1);

      gsap.fromTo(
        galleryTrack,
        { x: 0 },
        {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: gallerySection,
            start: "top top",
            end: () => `+=${getDistance()}`,
            pin: true,
            pinSpacing: true,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            fastScrollEnd: true,
          },
        }
      );
    }, containerRef);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);
    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 600);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener("resize", onResize);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full max-w-full bg-transparent">
      {/* HERO — priorité lisibilité mobile */}
      {/* z-20 above canvas (z-10); z-0 sections stay behind the bust */}
      <section className="page-shell relative z-20 flex min-h-[100svh] flex-col justify-start pb-16 pt-[max(6rem,calc(5rem+env(safe-area-inset-top)))] sm:pb-20 lg:justify-center lg:pb-20 lg:pt-28">
        <motion.div
          className="relative z-20 grid w-full items-center gap-6 text-center lg:grid-cols-[minmax(0,1.15fr)_minmax(14rem,0.85fr)] lg:gap-8 lg:text-left"
          initial={reduceMotion ? false : "hidden"}
          animate={playHero || reduceMotion ? "show" : "hidden"}
          variants={{
            hidden: {},
            show: {
              transition: { staggerChildren: 0.14, delayChildren: 0.12 },
            },
          }}
        >
          <div className="min-w-0">
          <motion.p
            variants={reduceMotion ? undefined : heroItem}
            className="hero-text-1 mb-4 text-xs uppercase tracking-[0.2em] text-[#FAF9F6]/62 [text-shadow:0_2px_22px_rgba(42,28,21,0.9)] sm:mb-5 sm:tracking-[0.24em]"
          >
            {t("Hero.kicker")}
          </motion.p>
          <motion.h1
            variants={reduceMotion ? undefined : heroItem}
            className="hero-text-1 mb-5 max-w-4xl whitespace-pre-line font-serif text-[2.15rem] leading-[1.02] tracking-[-0.04em] text-[#FAF9F6] [text-shadow:0_2px_28px_rgba(42,28,21,0.95)] sm:mb-8 sm:text-5xl sm:leading-[0.98] md:text-7xl md:leading-[0.95] lg:text-[6.25rem] xl:text-[6.75rem] 2xl:text-[7.25rem] min-[1800px]:text-[7.75rem] min-[2400px]:text-[8.25rem]"
          >
            {t("Hero.title")}
          </motion.h1>
          <motion.div
            variants={reduceMotion ? undefined : heroItem}
            className="hero-text-2 mx-auto w-full max-w-xl lg:mx-0 [text-shadow:0_2px_20px_rgba(42,28,21,0.9)]"
          >
            <p className="mb-3 font-serif text-lg leading-[1.2] tracking-[-0.02em] text-[#FAF9F6] sm:mb-4 sm:text-xl md:text-2xl">
              {t("Hero.subtitle")}
            </p>
            <p className="mb-5 text-[0.95rem] font-light leading-[1.65] text-[#FAF9F6]/88 sm:mb-7 sm:text-base sm:leading-[1.7] md:text-lg">
              {t("Hero.description")}
            </p>
            <div className="flex justify-center lg:justify-start">
              <TransitionLink
                href="/contact"
                className="group inline-flex items-center gap-3 border border-[#FAF9F6]/30 px-6 py-3 text-[#FAF9F6] transition-colors duration-500 hover:bg-[#FAF9F6] hover:text-[#2A1C15] sm:px-8 sm:py-3.5"
              >
                <span className="text-xs font-medium uppercase tracking-[0.18em] sm:tracking-[0.2em]">
                  {t("Hero.cta")}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37] transition-colors duration-500 group-hover:bg-[#2A1C15]" />
              </TransitionLink>
            </div>
          </motion.div>
          </div>
          <div className="hidden lg:block" aria-hidden />
        </motion.div>
      </section>

      {/* PURPOSE — above the bust so titles stay readable while scrolling */}
      <section className="page-shell relative z-20 py-16 md:py-28">
        <Reveal className="mx-auto max-w-4xl text-center [text-shadow:0_2px_28px_rgba(42,28,21,0.85)]">
          <h2 className="mb-6 text-xs uppercase tracking-[0.22em] text-[#FAF9F6]/62 sm:mb-8 sm:tracking-[0.28em]">
            {t("Purpose.label")}
          </h2>
          <p className="mb-6 font-serif text-[1.65rem] leading-[1.12] tracking-[-0.03em] text-[#FAF9F6] sm:mb-8 sm:text-3xl md:text-5xl lg:text-[3.8rem] min-[1800px]:!text-[4.5rem]">
            {t("Purpose.title")}
            <span className="mt-3 block italic opacity-72 sm:mt-5">
              {t("Purpose.span1")}
            </span>
            <span className="mt-2 block italic opacity-72 sm:mt-3">
              {t("Purpose.span2")}
            </span>
          </p>
          <p className="mx-auto max-w-2xl text-[0.95rem] font-light leading-[1.75] text-[#FAF9F6]/82 sm:text-base md:text-lg">
            {t("Purpose.text")}
          </p>
        </Reveal>
      </section>

      {/* WHAT WE CRAFT — always above the bust */}
      <section className="page-shell relative z-20 py-16 md:py-28 md:text-right">
        <Reveal className="pointer-events-auto mx-auto w-full max-w-3xl text-center md:mr-0 md:text-right">
          <h2 className="mb-6 font-serif text-[1.85rem] leading-[1.05] tracking-[-0.04em] text-[#FAF9F6] sm:mb-8 sm:text-4xl md:text-6xl lg:text-[4.8rem] min-[1800px]:!text-[5.5rem]">
            {t("WhatWeCraft.title")}
          </h2>
          <p className="mb-4 text-base font-light leading-[1.65] text-[#FAF9F6]/88 sm:mb-6 sm:text-lg md:text-xl">
            {t("WhatWeCraft.text1")}
          </p>
          <p className="ml-auto max-w-2xl text-[0.95rem] font-light leading-[1.7] text-[#FAF9F6]/72 sm:text-base md:text-lg">
            {t("WhatWeCraft.text2")}
          </p>
        </Reveal>
      </section>

      {/* IMMERSION — above the bust so titles stay readable while scrolling */}
      <section className="page-shell relative z-20 py-16 md:py-28">
        <Reveal className="mx-auto max-w-4xl text-center [text-shadow:0_2px_28px_rgba(42,28,21,0.85)]">
          <h2 className="mb-6 text-xs uppercase tracking-[0.22em] text-[#FAF9F6]/60 sm:mb-8 sm:tracking-[0.28em]">
            {t("Immersion.label")}
          </h2>
          <p className="mb-6 font-serif text-[1.65rem] leading-[1.12] tracking-[-0.03em] text-[#FAF9F6] sm:mb-8 sm:text-3xl md:text-5xl lg:text-[3.8rem] min-[1800px]:!text-[4.5rem]">
            {t("Immersion.title")}
            <span className="mt-3 block italic text-[#FAF9F6]/74 sm:mt-5">
              {t("Immersion.span")}
            </span>
          </p>
          <p className="mx-auto max-w-2xl text-[0.95rem] font-light leading-[1.75] text-[#FAF9F6]/80 sm:text-base md:text-lg">
            {t("Immersion.text")}
          </p>
        </Reveal>
      </section>

      {/* WORKS INTRO — above the bust */}
      <section className="page-shell relative z-20 py-14 md:py-24">
        <Reveal className="mx-auto max-w-3xl text-center [text-shadow:0_2px_28px_rgba(42,28,21,0.85)]">
          <h2 className="mb-5 text-xs uppercase tracking-[0.22em] text-[#FAF9F6]/60 sm:mb-7 sm:tracking-[0.28em]">
            {t("Gallery.section_title")}
          </h2>
          <p className="mb-5 font-serif text-[1.65rem] leading-[1.12] tracking-[-0.03em] text-[#FAF9F6] sm:mb-7 sm:text-3xl md:text-5xl lg:text-[3.8rem] min-[1800px]:!text-[4.5rem]">
            {t("Gallery.main_title")}
            <span className="mt-3 block italic text-[#FAF9F6]/74 sm:mt-4">
              {t("Gallery.subtitle")}
            </span>
          </p>
          <p className="mx-auto max-w-xl text-[0.95rem] font-light leading-[1.75] text-[#FAF9F6]/80 sm:text-base md:text-lg">
            {t("Gallery.description")}
          </p>
        </Reveal>
      </section>

      {/* GALLERY */}
      <section className="gallery-section full-bleed relative z-20 overflow-hidden bg-[#2A1C15] md:h-[100svh]">
        <div className="gallery-track flex w-full flex-col gap-4 px-[max(var(--page-gutter),env(safe-area-inset-left,0px))] py-6 md:h-full md:w-max md:flex-row md:items-center md:gap-10 md:py-0">
          <div className="hidden shrink-0 flex-col justify-center opacity-70 md:flex md:w-[min(22vw,14rem)]">
            <span className="mb-4 block h-px w-10 bg-[#FAF9F6]" />
            <p className="whitespace-pre-line text-xs uppercase tracking-[0.18em] text-[#FAF9F6]/82 sm:tracking-[0.2em]">
              {t("Gallery.intro")}
            </p>
          </div>

          {projects.map((project, i) => (
            <article
              key={project.name}
              className="gallery-item group relative flex h-[58vh] w-full shrink-0 flex-col justify-between overflow-hidden p-6 sm:h-[62vh] md:h-[62vh] md:w-[min(52vw,36rem)] md:p-9 lg:h-[68vh] lg:w-[min(42vw,40rem)] lg:p-10"
              onMouseEnter={() => {
                if (window.matchMedia("(hover: hover)").matches) {
                  playSound("focus_grain");
                }
              }}
            >
              <div
                className={`absolute inset-0 ${project.color} border border-[#FAF9F6]/10 opacity-50 transition-opacity duration-700 group-hover:opacity-65`}
              />
              <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[#140d0a]/75 via-[#140d0a]/25 to-transparent" />

              <Image
                src={project.imageSrc}
                alt={`${project.name} - ${project.type} | Genesis Connect`}
                fill
                priority={i === 0}
                placeholder="blur"
                blurDataURL={galleryBlurPlaceholder}
                sizes="(min-width: 1024px) 40vw, (min-width: 768px) 52vw, 100vw"
                className="object-cover opacity-70 transition-all duration-700 group-hover:scale-[1.03] group-hover:opacity-90"
              />

              <div className="relative z-10 flex items-start justify-between">
                <span className="text-xs uppercase tracking-[0.18em] text-[#FAF9F6]/72 sm:tracking-[0.2em]">
                  0{i + 1}
                </span>
                <span className="text-xs uppercase tracking-[0.18em] text-[#FAF9F6]/72 sm:tracking-[0.2em]">
                  {project.year}
                </span>
              </div>

              <div className="relative z-10 max-w-[22rem]">
                <h3 className="mb-2 font-serif text-3xl leading-[0.95] tracking-[-0.03em] text-[#FAF9F6] sm:mb-3 sm:text-4xl md:text-5xl lg:text-6xl">
                  {project.name}
                </h3>
                <p className="text-xs uppercase tracking-[0.18em] text-[#FAF9F6]/74 sm:tracking-[0.2em]">
                  {project.type}
                </p>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex min-h-11 items-center border border-[#FAF9F6]/20 px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#FAF9F6]/85 transition-colors hover:border-[#FAF9F6]/40 hover:text-[#FAF9F6] sm:mt-5 sm:px-5 sm:py-2.5 sm:tracking-[0.2em]"
                >
                  {t("Gallery.viewProject")}
                </a>
              </div>
            </article>
          ))}

          <div className="hidden shrink-0 md:block md:w-[min(12vw,10rem)] lg:w-[min(10vw,12rem)] 2xl:w-48" />
        </div>
      </section>

      {/* SEO — above bust so copy stays readable */}
      <section className="relative z-20 bg-[#251812] py-14 md:py-20" data-speakable>
        <Reveal className="page-shell mx-auto max-w-3xl text-center">
          <h2 className="mb-4 font-serif text-[1.65rem] leading-[1.12] tracking-[-0.03em] text-[#FAF9F6] sm:mb-6 sm:text-3xl md:text-5xl">
            {t("SeoSection.title")}
          </h2>
          <p className="mx-auto max-w-2xl whitespace-pre-line text-[0.95rem] font-light leading-[1.75] text-[#FAF9F6]/82 sm:text-base md:text-lg">
            {t("SeoSection.text")}
          </p>
        </Reveal>
      </section>

      <LocalSeoSection />

      {/* CTA */}
      <section className="page-shell relative z-20 py-16 text-center md:py-28">
        <Reveal className="mx-auto max-w-3xl">
          <h2 className="mb-4 font-serif text-[1.85rem] leading-[1.08] tracking-[-0.03em] text-[#FAF9F6] sm:mb-6 sm:text-4xl md:text-6xl">
            {t("CTA.title")}
          </h2>
          <p className="mx-auto mb-8 max-w-xl whitespace-pre-line text-[0.95rem] font-light leading-[1.7] text-[#FAF9F6]/80 sm:mb-10 sm:text-base md:text-xl">
            {t("CTA.text")}
          </p>
          <a
            href={`mailto:${businessEmail}`}
            className="inline-block max-w-full break-words font-serif text-lg tracking-[-0.03em] text-[#FAF9F6] transition-colors duration-500 hover:text-[#D4AF37] sm:text-3xl md:text-5xl"
          >
            {businessEmail}
          </a>
        </Reveal>
      </section>

      <div className="h-10 w-full md:h-16" aria-hidden />
    </div>
  );
}
