"use client";

import React, { createContext, useContext, useMemo, useState, useRef, useEffect, ReactNode } from "react";
import { useRouter, usePathname } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useSoundContext } from "./SoundContext";

import Logo from "@/components/ui/Logo";

import InkReveal from "@/components/ui/InkReveal";

// 1. DEFINITION DES ETATS (State Machine)
type IntroState = 
  | 'LOADING_ASSETS'      // State 0: Chargement technique, pas d'interaction
  | 'INTRO_TEXT'          // State 1: "From idea to impact", lecture seule
  | 'INTRO_READY'         // State 2: Bouton ENTER apparait, interaction possible
  | 'INK_MORPH_REVEAL'    // State 3: Transition vers le site (Ink Morph + Son + FadeOut Text)
  | 'EXPERIENCE_RUNNING'; // State 4: Site actif

type NavigatePreset = "default" | "fast";

type NavigateOptions = {
  preset?: NavigatePreset;
};

interface TransitionContextType {
  navigate: (href: string, options?: NavigateOptions) => void;
  currentState: IntroState;
  setAssetsLoaded: (loaded: boolean) => void;
  isNavigating: boolean;
}

const TransitionContext = createContext<TransitionContextType | undefined>(undefined);

export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { playSound, initAudio, isInitialized: isAudioInitialized } = useSoundContext();
  const t = useTranslations('Transition');
  const isTouchDevice = useMemo(() => {
    if (typeof window === "undefined") return false;
    if (typeof navigator !== "undefined" && navigator.maxTouchPoints > 0) return true;
    return window.matchMedia?.("(pointer: coarse)").matches ?? false;
  }, []);
  const hasPrefetchedRef = useRef(false);
  
  // PAGE TRANSITION STATE
  const [isAnimating, setIsAnimating] = useState(false);
  const [transitionText, setTransitionText] = useState("");
  const overlayRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const navigateTimeoutRef = useRef<number | null>(null);
  const pendingTargetPathRef = useRef<string | null>(null);
  const navigateConfigRef = useRef({
    delayMs: 0,
    enterDuration: 1.1,
    textDuration: 0.6,
    holdDuration: 0.35,
    exitTextDuration: 0.45,
    exitDuration: 1.1,
    imageTimeoutMs: 1200,
  });

  // INTRO STATE MACHINE
  const [currentState, setCurrentState] = useState<IntroState>('LOADING_ASSETS');
  const [assetsLoaded, setAssetsLoaded] = useState(false);
  
  // New state to trigger exit animations (Text -> Button -> Curtain)
  const [isExiting, setIsExiting] = useState(false);
  
  // Refs pour l'intro
  const introOverlayRef = useRef<HTMLDivElement>(null);

  // 1. INITIALISATION & LOGIQUE D'ETATS
  useGSAP(() => {
    const forceIntro =
      typeof window !== "undefined" &&
      new URLSearchParams(window.location.search).get("intro") === "1";
    const hasEntered = sessionStorage.getItem("hasEntered");
    if (!forceIntro && hasEntered === "true") {
      setCurrentState("EXPERIENCE_RUNNING");
      return;
    }

    window.scrollTo(0, 0);

    if (pathname !== "/") {
        document.body.style.overflow = '';
        setAssetsLoaded(true);
        setCurrentState('EXPERIENCE_RUNNING');
        return;
    }

    // Mobile and small viewports go straight to the experience.
    const shouldSkipIntro =
      isTouchDevice ||
      (typeof window !== "undefined" && window.innerWidth < 768);

    if (shouldSkipIntro) {
        document.body.style.overflow = '';
        setAssetsLoaded(true);
        setCurrentState('EXPERIENCE_RUNNING');
        return;
    }

    document.body.style.overflow = 'hidden';

    // Strict Text Requirement
    // setLoaderText("Preparing the experience.");

    // Start State 0 logic
    setCurrentState('LOADING_ASSETS');

    // Fallback/Simulated Loading: Since Scene might be removed or fast
    // We ensure assetsLoaded becomes true eventually to prevent hanging
    const timer = setTimeout(() => {
        setAssetsLoaded(true);
    }, 500); // 0.5s simulated load time

    return () => clearTimeout(timer);

  }, [isTouchDevice, pathname]);

  // Bypass asset loading on non-home pages
  useEffect(() => {
    if (pathname !== "/" && !assetsLoaded) {
      const t = setTimeout(() => setAssetsLoaded(true), 0);
      return () => clearTimeout(t);
    }
  }, [pathname, assetsLoaded]);

  useEffect(() => {
    return () => {
      if (navigateTimeoutRef.current !== null) {
        window.clearTimeout(navigateTimeoutRef.current);
        navigateTimeoutRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (currentState !== "EXPERIENCE_RUNNING") return;
    if (!isAnimating) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [currentState, isAnimating]);

  // 2. ORCHESTRATION DES ETATS (State Machine Logic)
  useGSAP(() => {
    // STATE 0: LOADING_ASSETS
    if (currentState === 'LOADING_ASSETS') {
        document.body.style.cursor = 'default';
        
        // Use a simple timeline for the "Preparing" text or visual
        // We will do a clean counter or bar
        gsap.to(".loader-progress", {
            scaleX: 0.9, // Go to 90% while loading
            duration: 2.0,
            ease: "power2.out"
        });
    }
  }, [currentState]);

  useEffect(() => {
    if (pathname !== "/") return;
    if (hasPrefetchedRef.current) return;
    const r = router as unknown as { prefetch?: (href: string) => void | Promise<void> };
    if (typeof r.prefetch !== "function") return;
    hasPrefetchedRef.current = true;
    void r.prefetch("/work");
    void r.prefetch("/studio");
    void r.prefetch("/services");
    void r.prefetch("/contact");
  }, [pathname, router]);

  // Surveiller assetsLoaded
  useEffect(() => {
    // Wait for BOTH assetsLoaded AND isAudioInitialized
    if (currentState === 'LOADING_ASSETS' && assetsLoaded && isAudioInitialized) {
        // Complete loading bar to 100%
        gsap.to(".loader-progress", {
            scaleX: 1,
            duration: 0.5,
            ease: "power2.out",
            onComplete: () => {
                 // Fade out loader UI then switch state
                 gsap.to(".loader-wrapper", {
                    opacity: 0,
                    y: -20,
                    duration: 0.5,
                    ease: "power2.in",
                    onComplete: () => setCurrentState('INTRO_TEXT')
                });
            }
        });
    }
  }, [currentState, assetsLoaded, isAudioInitialized]);

  useGSAP(() => {
    // STATE 1: INTRO_TEXT
    if (currentState === 'INTRO_TEXT') {
        // 1. Initial State: Hidden
        gsap.set(".intro-logo-anim", { y: 20, opacity: 0 });
        gsap.set(".intro-text-anim", { y: 30, opacity: 0 });
        gsap.set(".intro-button-anim", { y: 20, opacity: 0 });
        
        const tl = gsap.timeline({
            onComplete: () => {
                setCurrentState('INTRO_READY');
            }
        });

        // 2. Staggered Reveal
        tl.to(".intro-logo-anim", {
            y: 0,
            opacity: 1,
            duration: 1.0,
            ease: "power3.out"
        })
        .to(".intro-text-anim", {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power3.out"
        }, "-=0.8")
        .to({}, { duration: 0.2 }); // Short pause before button
    }

    // STATE 2: INTRO_READY
    if (currentState === 'INTRO_READY') {
        document.body.style.cursor = isTouchDevice ? 'default' : 'none';
        
        // Button Reveal (Slide Up + Fade)
        gsap.to(".intro-button-anim", { 
            opacity: 1, 
            y: 0, 
            duration: 1.0, 
            ease: "power3.out"
        });
    }

    // STATE 3: INK_MORPH_REVEAL handled by Effect below (handleEnter triggers transition)
    // We don't need GSAP logic here because handleEnter sets 'isExiting' state which triggers CSS transitions
    // and then sets currentState to INK_MORPH_REVEAL which mounts the InkReveal component.

    // STATE 4: EXPERIENCE_RUNNING
    if (currentState === 'EXPERIENCE_RUNNING') {
        document.body.style.overflow = '';
        document.body.style.cursor = isTouchDevice ? 'default' : 'none';
        gsap.set(introOverlayRef.current, { display: "none" });
        sessionStorage.setItem("hasEntered", "true");
    }

  }, [currentState, isTouchDevice]);

  // 3. EVENT HANDLERS
  const handleEnter = () => {
    if (currentState !== 'INTRO_READY') return;
    
    // Initialize audio on interaction (Backup if onPointerDown missed)
    initAudio();

    // 1. Play Sound IMMEDIATELY (Before any state updates/repaints)
    playSound("click");

    const r = router as unknown as { prefetch?: (href: string) => void | Promise<void> };
    if (typeof r.prefetch === "function") {
      void r.prefetch("/work");
      void r.prefetch("/studio");
      void r.prefetch("/services");
      void r.prefetch("/contact");
    }

    // 2. Trigger Exit Animations
    setIsExiting(true);

    // 3. Wait for exit animations to complete before triggering InkReveal
    // Text/Button fade out takes ~0.5s. We want the curtain to rise *after* or *as* they finish.
    setTimeout(() => {
        // Trigger InkReveal (Curtain Effect)
        setCurrentState('INK_MORPH_REVEAL');
    }, 500); // Short delay to let decorative lines fade out
  };

  // --- LOGIQUE TRANSITION PAGE (Inchangée mais connectée au contexte) ---
  const getTransitionText = (current: string, target: string) => {
    // Normalizing paths
    const curr = current.replace(/\/$/, "") || "/";
    const next = target.replace(/\/$/, "") || "/";

    // 1. HOME INTEGRATION (Source Narrative)
    // HOME -> PAGES
    if (curr === "/") {
        if (next === "/about" || next === "/studio") return t('narrative.home_about');
        if (next === "/work") return t('narrative.home_work');
        if (next === "/vision" || next === "/expertise" || next === "/services") return t('narrative.home_vision');
        if (next === "/contact") return t('narrative.home_contact');
    }

    // PAGES -> HOME
    if (next === "/") {
        if (curr === "/about" || curr === "/studio") return t('narrative.back_home');
        if (curr === "/work") return t('narrative.back_home');
        if (curr === "/vision" || curr === "/expertise" || curr === "/services") return t('narrative.back_home');
        if (curr === "/contact") return t('narrative.back_home');
    }

    // 2. INTER-PAGE NARRATIVE MATRIX
    // FROM ABOUT
    if (curr === "/studio" || curr === "/about") {
        if (next === "/work") return t('narrative.home_work');
        if (next === "/expertise" || next === "/vision" || next === "/services") return t('narrative.home_vision');
        if (next === "/contact") return t('narrative.home_contact');
    }

    // FROM WORK
    if (curr === "/work") {
        if (next === "/studio" || next === "/about") return t('narrative.home_about');
        if (next === "/expertise" || next === "/vision" || next === "/services") return t('narrative.home_vision');
        if (next === "/contact") return t('narrative.home_contact');
    }

    // FROM VISION / SERVICES
    if (curr === "/expertise" || curr === "/vision" || curr.startsWith("/services")) {
        if (next === "/work") return t('narrative.home_work');
        if (next === "/studio" || next === "/about") return t('narrative.home_about');
        if (next === "/contact") return t('narrative.home_contact');
    }

    // FROM CONTACT
    if (curr === "/contact") {
        if (next === "/studio" || next === "/about") return t('narrative.home_about');
        if (next === "/work") return t('narrative.home_work');
        if (next === "/expertise" || next === "/vision" || next === "/services") return t('narrative.home_vision');
    }

    // 3. FALLBACK
    return t('narrative.default');
  };

  const normalizePath = (p: string) => {
    const base = (p.split(/[?#]/)[0] || "/").replace(/\/$/, "");
    return base === "" ? "/" : base;
  };

  const navigate = (href: string, options?: NavigateOptions) => {
    const targetPath = normalizePath(href);
    if (isAnimating || targetPath === normalizePath(pathname)) return;

    const preset: NavigatePreset = options?.preset ?? (isTouchDevice ? "fast" : "default");
    navigateConfigRef.current =
      preset === "fast"
        ? {
            delayMs: 0,
            enterDuration: 0.85,
            textDuration: 0.45,
            holdDuration: 0.1,
            exitTextDuration: 0.35,
            exitDuration: 0.85,
            imageTimeoutMs: 600,
          }
        : {
            delayMs: 0,
            enterDuration: 1.05,
            textDuration: 0.55,
            holdDuration: 0.25,
            exitTextDuration: 0.45,
            exitDuration: 1.05,
            imageTimeoutMs: 900,
          };

    // Ensure audio is initialized on navigation click
    initAudio();

    const r = router as unknown as { prefetch?: (href: string) => void | Promise<void> };
    if (typeof r.prefetch === "function") {
      void r.prefetch(href);
    }

    const text = getTransitionText(pathname, targetPath);
    setTransitionText(text);
    setIsAnimating(true);
    pendingTargetPathRef.current = targetPath;
    
    // Sound Trigger (Transition Pulse)
    // Timing exact: Au moment où la phrase apparaît
    playSound("click");

    if (navigateTimeoutRef.current !== null) {
      window.clearTimeout(navigateTimeoutRef.current);
      navigateTimeoutRef.current = null;
    }

    // DELAY BEFORE TRANSITION STARTS (For calm effect)
    navigateTimeoutRef.current = window.setTimeout(() => {
        const cfg = navigateConfigRef.current;
        const tl = gsap.timeline({
        onComplete: () => {
            router.push(href);
        }
        });

        // ENTER ANIMATION
        tl.set(overlayRef.current, { zIndex: 9999, autoAlpha: 1 })
        .fromTo(overlayRef.current, 
            { clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)" }, 
            { 
            clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", 
            duration: cfg.enterDuration,
            ease: "power2.inOut"
            }
        )
        .fromTo(textRef.current,
            { y: 15, opacity: 0 },
            { y: 0, opacity: 1, duration: cfg.textDuration, ease: "power2.out" },
            "-=0.5"
        )
        .to({}, { duration: cfg.holdDuration });
    }, navigateConfigRef.current.delayMs);
  };

  function animateOut() {
    const cfg = navigateConfigRef.current;
    const tl = gsap.timeline({
      onComplete: () => {
        setIsAnimating(false);
        gsap.set(overlayRef.current, { autoAlpha: 0 }); 
      }
    });

    // EXIT ANIMATION
    tl.to(textRef.current, { 
        y: -10, 
        opacity: 0, 
        duration: cfg.exitTextDuration,
        ease: "power2.in" 
      })
      .to(overlayRef.current, 
        { 
          clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)", 
          duration: cfg.exitDuration,
          ease: "power2.inOut"
        },
        "-=0.2"
      );
  }

  useEffect(() => {
    if (!isAnimating) return;

    const pending = pendingTargetPathRef.current;
    if (!pending) return;

    if (normalizePath(pathname) !== pending) return;
    pendingTargetPathRef.current = null;

    const waitForNextPaint = () =>
      new Promise<void>((resolve) => {
        window.requestAnimationFrame(() => window.requestAnimationFrame(() => resolve()));
      });

    const waitForCriticalImages = (timeoutMs: number) =>
      new Promise<void>((resolve) => {
        const candidates = Array.from(document.images).filter((img) => {
          if (img.complete) return false;
          if (img.loading === "lazy") return false;
          const rect = img.getBoundingClientRect();
          const inViewport = rect.bottom > 0 && rect.top < window.innerHeight;
          return inViewport;
        });

        if (candidates.length === 0) {
          resolve();
          return;
        }

        let done = 0;
        const finishOne = () => {
          done += 1;
          if (done >= candidates.length) resolve();
        };

        for (const img of candidates) {
          img.addEventListener("load", finishOne, { once: true });
          img.addEventListener("error", finishOne, { once: true });
        }

        window.setTimeout(() => resolve(), timeoutMs);
      });

    void (async () => {
      await waitForNextPaint();
      if (document.fonts?.status !== "loaded") {
        try {
          await document.fonts.ready;
        } catch {}
      }
      await waitForCriticalImages(navigateConfigRef.current.imageTimeoutMs);
      animateOut();
    })();
  }, [isAnimating, pathname]);

  return (
    <TransitionContext.Provider value={{ navigate, currentState, setAssetsLoaded, isNavigating: isAnimating }}>
      {children}
      
      {/* --- INTRO OVERLAY (STATE DRIVEN) --- */}
      {currentState !== 'EXPERIENCE_RUNNING' && (
          <div 
            ref={introOverlayRef}
            className="fixed inset-0 w-full h-full z-[10000]"
          >
            <InkReveal 
                reveal={currentState === 'INK_MORPH_REVEAL'} 
                onComplete={() => setCurrentState('EXPERIENCE_RUNNING')}
            >
                {/* DECORATIVE ELEMENTS (Inside the single InkReveal container) */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-8 md:h-12 bg-[#4E2A2A]/20 transition-opacity duration-500 ${isExiting ? 'opacity-0' : 'opacity-100'}`} />
                    <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-8 md:h-12 bg-[#4E2A2A]/20 transition-opacity duration-500 ${isExiting ? 'opacity-0' : 'opacity-100'}`} />
                    <div className={`absolute top-1/2 left-0 -translate-y-1/2 w-8 md:w-12 h-[1px] bg-[#4E2A2A]/20 transition-opacity duration-500 ${isExiting ? 'opacity-0' : 'opacity-100'}`} />
                    <div className={`absolute top-1/2 right-0 -translate-y-1/2 w-8 md:w-12 h-[1px] bg-[#4E2A2A]/20 transition-opacity duration-500 ${isExiting ? 'opacity-0' : 'opacity-100'}`} />
                    
                    {/* Corner accents (Updated to variable length and safe zone) */}
                    {/* TL */}
                    <div 
                      className={`absolute bg-[#4E2A2A]/20 transition-opacity duration-500 ${isExiting ? 'opacity-0' : 'opacity-100'}`}
                      style={{ 
                        top: 'var(--corner-safe-zone)', 
                        left: 'var(--corner-safe-zone)',
                        width: 'var(--corner-length)',
                        height: '1px'
                      }}
                    />
                    <div 
                      className={`absolute bg-[#4E2A2A]/20 transition-opacity duration-500 ${isExiting ? 'opacity-0' : 'opacity-100'}`}
                      style={{ 
                        top: 'var(--corner-safe-zone)', 
                        left: 'var(--corner-safe-zone)',
                        width: '1px',
                        height: 'var(--corner-length)'
                      }}
                    />
                    
                    {/* TR */}
                    <div 
                      className={`absolute bg-[#4E2A2A]/20 transition-opacity duration-500 ${isExiting ? 'opacity-0' : 'opacity-100'}`}
                      style={{ 
                        top: 'var(--corner-safe-zone)', 
                        right: 'var(--corner-safe-zone)',
                        width: 'var(--corner-length)',
                        height: '1px'
                      }}
                    />
                    <div 
                      className={`absolute bg-[#4E2A2A]/20 transition-opacity duration-500 ${isExiting ? 'opacity-0' : 'opacity-100'}`}
                      style={{ 
                        top: 'var(--corner-safe-zone)', 
                        right: 'var(--corner-safe-zone)',
                        width: '1px',
                        height: 'var(--corner-length)'
                      }}
                    />
                    
                    {/* BL */}
                    <div 
                      className={`absolute bg-[#4E2A2A]/20 transition-opacity duration-500 ${isExiting ? 'opacity-0' : 'opacity-100'}`}
                      style={{ 
                        bottom: 'var(--corner-safe-zone)', 
                        left: 'var(--corner-safe-zone)',
                        width: 'var(--corner-length)',
                        height: '1px'
                      }}
                    />
                    <div 
                      className={`absolute bg-[#4E2A2A]/20 transition-opacity duration-500 ${isExiting ? 'opacity-0' : 'opacity-100'}`}
                      style={{ 
                        bottom: 'var(--corner-safe-zone)', 
                        left: 'var(--corner-safe-zone)',
                        width: '1px',
                        height: 'var(--corner-length)'
                      }}
                    />
                    
                    {/* BR */}
                    <div 
                      className={`absolute bg-[#4E2A2A]/20 transition-opacity duration-500 ${isExiting ? 'opacity-0' : 'opacity-100'}`}
                      style={{ 
                        bottom: 'var(--corner-safe-zone)', 
                        right: 'var(--corner-safe-zone)',
                        width: 'var(--corner-length)',
                        height: '1px'
                      }}
                    />
                    <div 
                      className={`absolute bg-[#4E2A2A]/20 transition-opacity duration-500 ${isExiting ? 'opacity-0' : 'opacity-100'}`}
                      style={{ 
                        bottom: 'var(--corner-safe-zone)', 
                        right: 'var(--corner-safe-zone)',
                        width: '1px',
                        height: 'var(--corner-length)'
                      }}
                    />
                </div>

                {/* CONTENT (Centered inside InkReveal) */}
                <div className="relative w-full h-full z-10 min-h-[200px]">
                    
                    {/* A. MOBILE LAYOUT (Optimized for small screens) */}
                    <div className="md:hidden w-full h-full flex flex-col items-center justify-center gap-8">
                        {/* STATE 0: LOADER */}
                        {currentState === 'LOADING_ASSETS' && (
                            <div className="loader-wrapper flex flex-col items-center">
                                <p className="font-sans text-xs uppercase tracking-[0.3em] text-[#4E2A2A]/60 mb-6 font-medium text-center">
                                    {t('loading')}
                                </p>
                                <div className="w-24 h-[2px] bg-[#4E2A2A]/10 overflow-hidden">
                                    <div className="loader-progress w-full h-full bg-[#4E2A2A] origin-left scale-x-0" />
                                </div>
                            </div>
                        )}

                        {/* STATE 1-3: INTRO TEXT */}
                        {(currentState === 'INTRO_TEXT' || currentState === 'INTRO_READY' || currentState === 'INK_MORPH_REVEAL') && (
                            <div 
                                className="intro-element intro-text-anim text-center px-6 flex flex-col items-center gap-4"
                            >
                                <Logo className="text-[#4E2A2A] text-3xl mb-2" />
                                <p className="text-[#4E2A2A] text-4xl font-serif tracking-tight leading-[1.1]">
                                    {t('intro')}
                                </p>
                            </div>
                        )}

                        {/* STATE 2: BUTTON */}
                        {(currentState === 'INTRO_TEXT' || currentState === 'INTRO_READY' || currentState === 'INK_MORPH_REVEAL') && (
                            <button
                                onClick={handleEnter}
                                onPointerDown={() => initAudio()}
                                className={`intro-element intro-button-anim group relative mt-8 py-4 px-8 text-xs uppercase tracking-[0.3em] text-[#4E2A2A]/60 hover:text-[#4E2A2A] transition-colors duration-500 font-medium ${
                                    currentState === 'INTRO_READY' ? 'opacity-100' : 'opacity-0'
                                }`}
                                style={{ pointerEvents: currentState === 'INTRO_READY' ? 'auto' : 'none' }}
                            >
                                {t('enter')}
                                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#4E2A2A] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out origin-center" />
                            </button>
                        )}
                    </div>

                    {/* B. DESKTOP LAYOUT (Original Premium Layout) */}
                    <div className="hidden md:flex w-full h-full flex-col items-center justify-center">
                         {/* STATE 0: LOADER */}
                        {currentState === 'LOADING_ASSETS' && (
                            <div className="loader-wrapper absolute flex flex-col items-center">
                                <p className="font-sans text-xs uppercase tracking-[0.4em] text-[#4E2A2A]/60 mb-8 font-medium">
                                    {t('loading')}
                                </p>
                                <div className="w-32 h-[2px] bg-[#4E2A2A]/10 overflow-hidden">
                                    <div className="loader-progress w-full h-full bg-[#4E2A2A] origin-left scale-x-0" />
                                </div>
                            </div>
                        )}

                        {/* STATE 1-3: INTRO TEXT */}
                        {(currentState === 'INTRO_TEXT' || currentState === 'INTRO_READY' || currentState === 'INK_MORPH_REVEAL') && (
                            <div className="flex flex-col items-center gap-8">
                                <div className="intro-element intro-logo-anim">
                                    <Logo className="text-[#4E2A2A] text-5xl" />
                                </div>
                                <div className="intro-element intro-text-anim text-center px-4">
                                    <p className="text-[#4E2A2A] text-7xl font-serif tracking-tight leading-tight">
                                        {t('intro')}
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* STATE 2: BUTTON */}
                        {(currentState === 'INTRO_TEXT' || currentState === 'INTRO_READY' || currentState === 'INK_MORPH_REVEAL') && (
                            <button
                                onClick={handleEnter}
                                onPointerDown={() => initAudio()}
                                className={`intro-element intro-button-anim group relative mt-16 py-6 px-12 text-sm uppercase tracking-[0.4em] text-[#4E2A2A]/60 hover:text-[#4E2A2A] transition-colors duration-500 ease-in-out font-medium cursor-none -translate-y-8 ${
                                    currentState === 'INTRO_READY' ? 'opacity-100' : 'opacity-0'
                                }`}
                                style={{ pointerEvents: currentState === 'INTRO_READY' ? 'auto' : 'none' }}
                            >
                                {t('enter')}
                                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#4E2A2A] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out origin-center" />
                            </button>
                        )}
                    </div>
                </div>
            </InkReveal>
          </div>
      )}

      {/* --- PAGE TRANSITION OVERLAY --- */}
      <div 
        ref={overlayRef}
        className="fixed inset-0 w-full h-full bg-[#2A1C15] z-[9999] pointer-events-none invisible"
        style={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)" }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <p 
            ref={textRef}
            className="text-[#FAF9F6] text-2xl md:text-4xl font-serif tracking-wide text-center px-8 opacity-0 translate-y-4"
          >
            {transitionText}
          </p>
        </div>
      </div>
    </TransitionContext.Provider>
  );
}

export function useTransition() {
  const context = useContext(TransitionContext);
  if (context === undefined) {
    throw new Error("useTransition must be used within a TransitionProvider");
  }
  return context;
}

export function useOptionalTransition() {
  return useContext(TransitionContext);
}
