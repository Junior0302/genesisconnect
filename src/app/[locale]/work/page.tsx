"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSoundContext } from "@/context/SoundContext";
import { createBlurPlaceholder } from "@/lib/imagePlaceholders";
import { projectLinks } from "@/lib/projectLinks";
import { useTranslations } from "next-intl";
import Image from "next/image";
import TransitionLink from "@/components/ui/TransitionLink";

// Register ScrollTrigger
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function WorkPage() {
  const t = useTranslations('WorkPage');
  const containerRef = useRef<HTMLDivElement>(null);
  const { playSound } = useSoundContext();

  type Project = {
    id: string;
    title: string;
    category: string;
    industry: string;
    desc: string;
    color: string;
    imageSrc?: string;
    imageAlt?: string;
    url?: string;
  };

  const projects: Project[] = [
    {
      id: "01",
      title: t('Projects.Project5.title'),
      category: t('Projects.Project5.category'),
      industry: t('Projects.Project5.industry'),
      desc: t('Projects.Project5.desc'),
      imageSrc: "/images/project/aurore.png",
      imageAlt: "Site e-commerce luxe Aurore, soins de la peau, vue accueil interactive",
      url: projectLinks.aurore,
      color: "bg-[#E8E0D4]"
    },
    {
      id: "02",
      title: t('Projects.Project1.title'),
      category: t('Projects.Project1.category'),
      industry: t('Projects.Project1.industry'),
      desc: t('Projects.Project1.desc'),
      imageSrc: "/images/project/Capture d’écran_2-7-2026_14820_blessing-pearl.vercel.app.jpeg",
      imageAlt: "Site web vitrine premium Blessing Pearl, vue accueil",
      url: projectLinks.blessingPearl,
      color: "bg-[#3A2C25]"
    },
    {
      id: "03",
      title: t('Projects.Project2.title'),
      category: t('Projects.Project2.category'),
      industry: t('Projects.Project2.industry'),
      desc: t('Projects.Project2.desc'),
      imageSrc: "/images/tnsprojetimg.png",
      imageAlt: "Site web de marque TNS Drink, vue accueil",
      url: projectLinks.tnsDrink,
      color: "bg-[#2B2E36]"
    },
    {
      id: "04",
      title: t('Projects.Project3.title'),
      category: t('Projects.Project3.category'),
      industry: t('Projects.Project3.industry'),
      desc: t('Projects.Project3.desc'),
      imageSrc: "/images/project/Capture d’écran_2-7-2026_1493_floral-lemon.vercel.app.jpeg",
      imageAlt: "Site web immersif Floral Lemon, vue accueil",
      url: projectLinks.floralLemon,
      color: "bg-[#253A30]"
    },
    {
      id: "05",
      title: t('Projects.Project4.title'),
      category: t('Projects.Project4.category'),
      industry: t('Projects.Project4.industry'),
      desc: t('Projects.Project4.desc'),
      imageSrc: "/images/project/Capture d’écran_2-7-2026_14126_motorvalor-seven.vercel.app.jpeg",
      imageAlt: "Plateforme web premium Motorvalor, vue accueil",
      url: projectLinks.motorvalor,
      color: "bg-[#252A3A]"
    }
  ];
  const projectBlurPlaceholder = createBlurPlaceholder("#1A100C", "#3A2C25");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      // 1. HERO REVEAL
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

      // 2. PROJECT REVEALS (Staggered)
      gsap.utils.toArray<HTMLElement>(".project-card").forEach((el) => {
        gsap.fromTo(el,  
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
            }
          }
        );
      });

      // 3. TEXT REVEALS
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
            }
          }
        );
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full min-h-screen bg-[#2A1C15] text-[#FAF9F6] overflow-hidden">
      
      {/* 1. HERO REVEAL (Initial Load) */}
      <section className="min-h-[100svh] flex flex-col justify-center items-center pr-6 md:px-12 pt-20 pb-0">
        <div className="max-w-7xl w-full mx-auto flex flex-col justify-center h-full">
            <h1 className="hero-title whitespace-pre-line text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-serif leading-[0.9] mb-4 md:mb-6 tracking-tight mix-blend-difference text-[#FAF9F6]">
                {t('Hero.title')}
            </h1>
            <div className="hero-desc w-full md:w-2/3 lg:w-1/2 backdrop-blur-sm md:backdrop-blur-none bg-[#2A1C15]/10 md:bg-transparent py-2">
                <p className="text-sm md:text-2xl font-serif text-[#FAF9F6] mb-2 md:mb-5 leading-tight">
                    {t('Hero.subtitle')}
                </p>
                <p className="text-xs md:text-lg font-light text-[#FAF9F6]/60 leading-relaxed max-w-xl">
                    {t('Hero.description')}
                </p>
            </div>
        </div>
      </section>

      {/* 2. PROJECT LIST */}
      <section className="w-full px-8 md:px-24 pb-32">
        <div className="flex flex-col gap-24 md:gap-40">
            {projects.map((project) => (
                <div 
                    key={project.id} 
                    className="project-card group relative w-full flex flex-col md:flex-row gap-8 md:gap-16 items-start"
                    onMouseEnter={() => {
                        if (window.matchMedia('(hover: hover)').matches) {
                          playSound('focus_grain');
                        }
                    }}
                >
                    {/* VISUAL (Left/Right alternating could be cool, but sticking to clean list for now) */}
                    <div className="w-full md:w-2/3 aspect-[16/9] relative overflow-hidden bg-[#1A100C]">
                        <div
                          className={`absolute inset-0 ${project.color} opacity-30 group-hover:opacity-40 transition-all duration-700 ease-out transform group-hover:scale-105`}
                        ></div>

                        {project.imageSrc ? (
                          <Image
                            src={project.imageSrc}
                            alt={project.imageAlt ?? `${project.title} - ${project.category}`}
                            fill
                            priority={project.id === "01"}
                            placeholder="blur"
                            blurDataURL={projectBlurPlaceholder}
                            sizes="(min-width: 768px) 66vw, 100vw"
                            className="object-cover opacity-85 group-hover:opacity-95 transition-all duration-700 ease-out scale-100 group-hover:scale-105"
                          />
                        ) : null}
                        
                        {/* Overlay Content (Optional) */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                             <span className="text-xs uppercase tracking-[0.2em] border border-[#FAF9F6]/20 px-6 py-3 rounded-full backdrop-blur-sm">{t('Projects.viewProject')}</span>
                        </div>
                    </div>

                    {/* INFO (Right side) */}
                    <div className="w-full md:w-1/3 flex flex-col h-full justify-between py-2">
                        <div>
                            <span className="text-xs font-sans tracking-widest opacity-40 mb-4 block">{project.id}</span>
                            <h2 className="text-3xl md:text-4xl font-serif text-[#FAF9F6] mb-2 group-hover:text-[#D4AF37] transition-colors duration-500">
                                {project.title}
                            </h2>
                            <div className="flex flex-col gap-1 mb-8">
                                <span className="text-sm uppercase tracking-widest text-[#FAF9F6]/60">{project.category}</span>
                                <span className="text-xs uppercase tracking-widest text-[#FAF9F6]/40">{project.industry}</span>
                            </div>
                            <p className="text-[#FAF9F6]/70 font-light leading-relaxed text-base">
                                {project.desc}
                            </p>
                            {project.url ? (
                              <a
                                href={project.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center mt-8 px-6 py-3 text-xs uppercase tracking-[0.2em] border border-[#FAF9F6]/20 text-[#FAF9F6]/80 hover:text-[#FAF9F6] hover:border-[#FAF9F6]/40 transition-colors"
                                onMouseEnter={() => {
                                  if (window.matchMedia('(hover: hover)').matches) {
                                    playSound('focus_grain');
                                  }
                                }}
                              >
                                {t('Projects.viewProject')}
                              </a>
                            ) : null}
                        </div>
                        
                        {/* Hover Details (Optional) */}
                        <div className="mt-12 pt-8 border-t border-[#FAF9F6]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0">
                            <div className="flex justify-between text-xs uppercase tracking-widest text-[#FAF9F6]/50">
                                <span>{t('Projects.year')}</span>
                                <span>{t('Projects.scope')}</span>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </section>

      {/* 3. APPROACH / CLOSING */}
      <section className="min-h-[60vh] flex flex-col justify-center items-center text-center px-8 py-24 bg-[#251812]">
        <div className="reveal-text max-w-4xl">
             <h2 className="text-xs uppercase tracking-[0.4em] mb-12 text-[#FAF9F6]/40">{t('Approach.title')}</h2>
             <div className="flex flex-col gap-4 mb-12">
                 <p className="text-2xl md:text-4xl font-serif text-[#FAF9F6]">{t('Approach.statement1')}</p>
                 <p className="text-2xl md:text-4xl font-serif text-[#FAF9F6] italic opacity-60">{t('Approach.statement2')}</p>
             </div>
             <p className="text-base font-light text-[#FAF9F6]/70 max-w-2xl mx-auto leading-relaxed">
                {t('Approach.text')}
             </p>
             <TransitionLink
               href="/contact"
               className="mt-12 inline-flex items-center rounded-full border border-[#FAF9F6]/20 px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#FAF9F6]/80 transition-colors hover:border-[#FAF9F6]/40 hover:text-[#FAF9F6]"
             >
               {t('Approach.cta')}
             </TransitionLink>
        </div>
      </section>

      {/* SPACER FOR FOOTER */}
      <div className="h-[10vh]"></div>

    </div>
  );
}
