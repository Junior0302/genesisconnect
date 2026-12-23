"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "@/i18n/routing";
import { businessEmail } from "@/lib/seo";

// Register ScrollTrigger
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function LegalPage() {
  const t = useTranslations('LegalPage');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. HERO REVEAL
      const tl = gsap.timeline();
      tl.from(".hero-title", {
        y: 60,
        opacity: 0,
        duration: 1.0,
        ease: "power3.out",
        delay: 0.1,
      })
      .from(".hero-desc", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        delay: 0,
      }, "-=0.6");

      // 2. TEXT REVEALS
      gsap.utils.toArray<HTMLElement>(".reveal-text").forEach((el) => {
        gsap.fromTo(el, 
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
            }
          }
        );
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full min-h-screen overflow-x-clip bg-[#2A1C15] text-[#FAF9F6]">
      
      {/* 1. HERO SECTION */}
      <section className="flex min-h-[50vh] flex-col items-start justify-center pb-0 pt-28 md:pt-32">
        <div className="page-shell w-full">
            <h1 className="hero-title mb-8 max-w-full break-words whitespace-pre-line font-serif text-4xl leading-[0.95] tracking-tight text-[#FAF9F6] mix-blend-difference sm:mb-12 sm:text-5xl md:text-6xl">
                {t('Hero.title')}
            </h1>
            <div className="hero-desc">
                <p className="max-w-xl text-sm font-light leading-relaxed text-[#FAF9F6]/60 md:text-lg">
                    {t('Hero.description')}
                </p>
            </div>
        </div>
      </section>

      {/* 2. CONTENT */}
      <section className="w-full pb-24 sm:pb-32">
        <div className="page-shell">
        <div className="mx-auto flex max-w-4xl flex-col gap-12 sm:gap-16 md:gap-20">
            
            {/* ARTICLE 1 */}
            <div className="reveal-text">
                <h2 className="text-[10px] uppercase tracking-[0.2em] text-[#FAF9F6]/40 mb-6 border-b border-[#FAF9F6]/10 pb-2 inline-block">
                    {t('Articles.Publisher.title')}
                </h2>
                <div className="space-y-4 break-words text-base font-light leading-relaxed text-[#FAF9F6]/80">
                    <p>
                        {t.rich('Articles.Publisher.text1', {
                          strong: (chunks) => <strong>{chunks}</strong>
                        })}
                    </p>
                    <p>
                        {t.rich('Articles.Publisher.text2', {
                          strong: (chunks) => <strong>{chunks}</strong>,
                          br: () => <br/>
                        })}
                    </p>
                    <p>
                        {t.rich('Articles.Publisher.text3', {
                          strong: (chunks) => <strong>{chunks}</strong>,
                          br: () => <br/>
                        })}
                    </p>
                </div>
            </div>

            {/* ARTICLE 2 */}
            <div className="reveal-text">
                <h2 className="text-[10px] uppercase tracking-[0.2em] text-[#FAF9F6]/40 mb-6 border-b border-[#FAF9F6]/10 pb-2 inline-block">
                    {t('Articles.Hosting.title')}
                </h2>
                <div className="space-y-4 break-words text-base font-light leading-relaxed text-[#FAF9F6]/80 sm:text-lg">
                    <p>
                        {t('Articles.Hosting.text1')}
                    </p>
                    <p>
                        {t.rich('Articles.Hosting.text2', {
                          strong: (chunks) => <strong>{chunks}</strong>,
                          br: () => <br/>,
                          link: (chunks) => <a href="https://vercel.com" target="_blank" rel="noreferrer" className="hover:text-[#D4AF37] transition-colors">{chunks}</a>
                        })}
                    </p>
                </div>
            </div>

            {/* ARTICLE 3 */}
            <div className="reveal-text">
                <h2 className="text-[10px] uppercase tracking-[0.2em] text-[#FAF9F6]/40 mb-6 border-b border-[#FAF9F6]/10 pb-2 inline-block">
                    {t('Articles.IntellectualProperty.title')}
                </h2>
                <div className="space-y-4 break-words text-base font-light leading-relaxed text-[#FAF9F6]/80 sm:text-lg">
                    <p>
                        {t('Articles.IntellectualProperty.text1')}
                    </p>
                    <p>
                        {t('Articles.IntellectualProperty.text2')}
                    </p>
                </div>
            </div>

            {/* ARTICLE 4 */}
            <div className="reveal-text">
                <h2 className="text-[10px] uppercase tracking-[0.2em] text-[#FAF9F6]/40 mb-6 border-b border-[#FAF9F6]/10 pb-2 inline-block">
                    {t('Articles.PersonalData.title')}
                </h2>
                <div className="space-y-4 break-words text-base font-light leading-relaxed text-[#FAF9F6]/80 sm:text-lg">
                    <p>
                        {t('Articles.PersonalData.text1')}
                    </p>
                    <p>
                        {t.rich('Articles.PersonalData.text2', {
                          link: (chunks) => <a href={`mailto:${businessEmail}`} className="hover:text-[#D4AF37] transition-colors">{chunks}</a>
                        })}
                    </p>
                    <p>
                        {t('Articles.PersonalData.text3')}
                    </p>
                </div>
            </div>

             {/* ARTICLE 5 */}
             <div className="reveal-text">
                <h2 className="text-[10px] uppercase tracking-[0.2em] text-[#FAF9F6]/40 mb-6 border-b border-[#FAF9F6]/10 pb-2 inline-block">
                    {t('Articles.Cookies.title')}
                </h2>
                <div className="space-y-4 break-words text-base font-light leading-relaxed text-[#FAF9F6]/80 sm:text-lg">
                    <p>
                        {t('Articles.Cookies.text1')}
                    </p>
                    <p>
                        {t('Articles.Cookies.text2')}
                    </p>
                    <p>
                        {t.rich('Articles.Cookies.text3', {
                          link: (chunks) => <Link href="/privacy#cookies" className="hover:text-[#D4AF37] transition-colors">{chunks}</Link>
                        })}
                    </p>
                </div>
            </div>

            <div className="reveal-text">
                <h2 className="text-[10px] uppercase tracking-[0.2em] text-[#FAF9F6]/40 mb-6 border-b border-[#FAF9F6]/10 pb-2 inline-block">
                    {t('Articles.Liability.title')}
                </h2>
                <div className="space-y-4 break-words text-base font-light leading-relaxed text-[#FAF9F6]/80 sm:text-lg">
                    <p>{t('Articles.Liability.text1')}</p>
                    <p>{t('Articles.Liability.text2')}</p>
                </div>
            </div>

            <div className="reveal-text">
                <h2 className="text-[10px] uppercase tracking-[0.2em] text-[#FAF9F6]/40 mb-6 border-b border-[#FAF9F6]/10 pb-2 inline-block">
                    {t('Articles.Advertising.title')}
                </h2>
                <div className="space-y-4 break-words text-base font-light leading-relaxed text-[#FAF9F6]/80 sm:text-lg">
                    <p>{t('Articles.Advertising.text1')}</p>
                    <p>{t('Articles.Advertising.text2')}</p>
                </div>
            </div>

            <div className="reveal-text">
                <h2 className="text-[10px] uppercase tracking-[0.2em] text-[#FAF9F6]/40 mb-6 border-b border-[#FAF9F6]/10 pb-2 inline-block">
                    {t('Articles.ApplicableLaw.title')}
                </h2>
                <div className="space-y-4 break-words text-base font-light leading-relaxed text-[#FAF9F6]/80 sm:text-lg">
                    <p>{t('Articles.ApplicableLaw.text1')}</p>
                    <p>{t('Articles.ApplicableLaw.text2')}</p>
                </div>
            </div>

        </div>
        </div>
      </section>

      {/* SPACER FOR FOOTER */}
      <div className="h-[10vh]"></div>

    </div>
  );
}
