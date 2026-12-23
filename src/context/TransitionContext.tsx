"use client";

import React, { createContext, useContext, useMemo, useState, useRef, useEffect, useCallback, ReactNode } from "react";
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
  setLoadProgress: (progress: number) => void;
  isNavigating: boolean;
}

const TransitionContext = createContext<TransitionContextType | undefined>(undefined);

export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { playSound, initAudio } = useSoundContext();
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

  // INTRO STATE MACHINE — always same initial state (SSR + client) to avoid hydration mismatch
  const [currentState, setCurrentState] = useState<IntroState>("LOADING_ASSETS");
  const [entryResolved, setEntryResolved] = useState(false);
  const [assetsLoaded, setAssetsLoaded] = useState(false);
  const [loadProgress, setLoadProgressState] = useState(0);
  
  // New state to trigger exit animations (Text -> Button -> Curtain)
  const [isExiting, setIsExiting] = useState(false);
  
  // Refs pour l'intro
  const introOverlayRef = useRef<HTMLDivElement>(null);

  const isHome =
    pathname === "/" || /^\/(fr|en|zh)\/?$/.test(pathname);

  // Hydration-safe boot — always show loader + Entrer (never skip the panel)
  useEffect(() => {
    try {
      sessionStorage.removeItem("hasEntered");
    } catch {
      /* private mode */
    }
    // Always start at the top — never restore a mid-page scroll
    try {
      if ("scrollRestoration" in history) {
        history.scrollRestoration = "manual";
      }
    } catch {
      /* ignore */
    }
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    setEntryResolved(true);
  }, []);

  // Non-home: skip waiting for the 3D scene
  useEffect(() => {
    if (!isHome && !assetsLoaded) {
      setAssetsLoaded(true);
      setLoadProgressState(100);
    }
  }, [isHome, assetsLoaded]);

  // Soft safety — wait for SceneWrapper GLB warm-up (bust ready under curtain)
  useEffect(() => {
    if (!entryResolved || currentState !== "LOADING_ASSETS") return;
    if (!isHome) return;
    const timer = window.setTimeout(() => {
      setLoadProgressState(100);
      setAssetsLoaded(true);
    }, 9000);
    return () => window.clearTimeout(timer);
  }, [entryResolved, currentState, isHome]);

  useEffect(() => {
    return () => {
      if (navigateTimeoutRef.current !== null) {
        window.clearTimeout(navigateTimeoutRef.current);
        navigateTimeoutRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (currentState === "EXPERIENCE_RUNNING" && !isAnimating) return;
    const prevOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [currentState, isAnimating]);

  useEffect(() => {
    if (!isHome) return;
    if (hasPrefetchedRef.current) return;
    const r = router as unknown as { prefetch?: (href: string) => void | Promise<void> };
    if (typeof r.prefetch !== "function") return;
    hasPrefetchedRef.current = true;
    void r.prefetch("/work");
    void r.prefetch("/studio");
    void r.prefetch("/services");
    void r.prefetch("/contact");
  }, [isHome, router]);

  const displayProgress = Math.max(
    6,
    Math.min(100, loadProgress || (assetsLoaded ? 100 : 6))
  );

  // Drive the luxury progress bar from real load progress
  useEffect(() => {
    if (!entryResolved || currentState !== "LOADING_ASSETS") return;
    document.body.style.cursor = "default";
    gsap.to(".loader-progress", {
      scaleX: displayProgress / 100,
      duration: 0.25,
      ease: "power2.out",
      overwrite: "auto",
    });
  }, [entryResolved, currentState, displayProgress]);

  // Advance when assets are ready — do NOT wait for audio (needs user gesture)
  useEffect(() => {
    if (!entryResolved || currentState !== "LOADING_ASSETS" || !assetsLoaded) return;

    const tl = gsap.timeline({
      onComplete: () => setCurrentState("INTRO_TEXT"),
    });
    tl.to(".loader-progress", {
      scaleX: 1,
      duration: 0.25,
      ease: "power2.out",
    }).to(
      ".loader-wrapper",
      {
        opacity: 0,
        y: -12,
        duration: 0.4,
        ease: "power2.inOut",
      },
      "-=0.05"
    );
  }, [entryResolved, currentState, assetsLoaded]);

  useGSAP(() => {
    // STATE 1: INTRO_TEXT — entrée douce, pièce par pièce
    if (currentState === "INTRO_TEXT") {
      gsap.set(".intro-logo-anim", { y: 16, opacity: 0 });
      gsap.set(".intro-rule-anim", { scaleX: 0, opacity: 0 });
      gsap.set(".intro-text-anim", { y: 20, opacity: 0 });
      gsap.set(".intro-button-anim", { y: 12, opacity: 0 });

      const tl = gsap.timeline({
        onComplete: () => setCurrentState("INTRO_READY"),
      });

      tl.to(".intro-logo-anim", {
        y: 0,
        opacity: 1,
        duration: 0.7,
        ease: "power2.out",
      })
        .to(
          ".intro-rule-anim",
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.55,
            ease: "power2.out",
          },
          "-=0.35"
        )
        .to(
          ".intro-text-anim",
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power2.out",
          },
          "-=0.3"
        )
        .to(
          ".intro-button-anim",
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: "power2.out",
          },
          "-=0.25"
        )
        .to({}, { duration: 0.12 });
    }

    // STATE 2: INTRO_READY
    if (currentState === "INTRO_READY") {
      document.body.style.cursor = "auto";
      gsap.set(".intro-button-anim", { opacity: 1, y: 0 });
    }

    // STATE 3: INK_MORPH_REVEAL handled by Effect below (handleEnter triggers transition)
    // We don't need GSAP logic here because handleEnter sets 'isExiting' state which triggers CSS transitions
    // and then sets currentState to INK_MORPH_REVEAL which mounts the InkReveal component.

    // STATE 4: EXPERIENCE_RUNNING
    if (currentState === 'EXPERIENCE_RUNNING') {
        document.body.style.overflow = '';
        document.body.style.cursor = 'auto';
        if (introOverlayRef.current) {
            gsap.set(introOverlayRef.current, { display: "none" });
        }
        sessionStorage.setItem("hasEntered", "true");

        // Land at the very top of the page after Entrer
        const lenis = (
          window as Window & {
            __lenis?: { scrollTo: (v: number, opts?: { immediate?: boolean }) => void };
          }
        ).__lenis;
        if (lenis?.scrollTo) lenis.scrollTo(0, { immediate: true });
        window.scrollTo(0, 0);
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
    }

  }, [currentState, isTouchDevice]);

  // 3. EVENT HANDLERS
  const handleEnter = () => {
    if (currentState !== "INTRO_READY") return;

    initAudio();
    playSound("click");

    const r = router as unknown as {
      prefetch?: (href: string) => void | Promise<void>;
    };
    if (typeof r.prefetch === "function") {
      void r.prefetch("/work");
      void r.prefetch("/studio");
      void r.prefetch("/services");
      void r.prefetch("/contact");
    }

    setIsExiting(true);
    // Lancer le rideau tout de suite (léger délai pour le fade texte)
    window.setTimeout(() => {
      setCurrentState("INK_MORPH_REVEAL");
    }, 120);
  };

  const onCurtainComplete = useCallback(() => {
    const lenis = (
      window as Window & {
        __lenis?: { scrollTo: (v: number, opts?: { immediate?: boolean }) => void };
      }
    ).__lenis;
    if (lenis?.scrollTo) lenis.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
    setCurrentState("EXPERIENCE_RUNNING");
  }, []);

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
        if (next === "/vision" || next === "/services") return t('narrative.home_vision');
        if (next === "/contact") return t('narrative.home_contact');
    }

    // PAGES -> HOME
    if (next === "/") {
        if (curr === "/about" || curr === "/studio") return t('narrative.back_home');
        if (curr === "/work") return t('narrative.back_home'); // Or specific if available
        if (curr === "/vision" || curr === "/services") return t('narrative.back_home');
        if (curr === "/contact") return t('narrative.back_home');
    }

    // 2. INTER-PAGE NARRATIVE MATRIX
    // FROM ABOUT
    if (curr === "/studio" || curr === "/about") {
        if (next === "/work") return t('narrative.home_work'); // Fallback to generic or add specific keys later
        if (next === "/services" || next === "/vision") return t('narrative.home_vision');
        if (next === "/contact") return t('narrative.home_contact');
    }

    // FROM WORK
    if (curr === "/work") {
        if (next === "/studio" || next === "/about") return t('narrative.home_about');
        if (next === "/services" || next === "/vision") return t('narrative.home_vision');
        if (next === "/contact") return t('narrative.home_contact');
    }

    // FROM VISION
    if (curr === "/services" || curr === "/vision") {
        if (next === "/work") return t('narrative.home_work');
        if (next === "/studio" || next === "/about") return t('narrative.home_about');
        if (next === "/contact") return t('narrative.home_contact');
    }

    // FROM CONTACT
    if (curr === "/contact") {
        if (next === "/studio" || next === "/about") return t('narrative.home_about');
        if (next === "/work") return t('narrative.home_work');
        if (next === "/services" || next === "/vision") return t('narrative.home_vision');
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

  useEffect(() => {
    document.documentElement.dataset.intro =
      currentState === "EXPERIENCE_RUNNING" ? "ready" : "pending";
    return () => {
      delete document.documentElement.dataset.intro;
    };
  }, [currentState]);

  const setAssetsLoadedStable = useCallback((loaded: boolean) => {
    setAssetsLoaded(loaded);
    if (loaded) setLoadProgressState(100);
  }, []);

  // Monotonic — prevents LoadingManager / races from snapping progress backward
  const setLoadProgressStable = useCallback((progress: number) => {
    setLoadProgressState((prev) => Math.max(prev, Math.min(100, progress)));
  }, []);

  const contextValue = useMemo(
    () => ({
      navigate,
      currentState,
      setAssetsLoaded: setAssetsLoadedStable,
      setLoadProgress: setLoadProgressStable,
      isNavigating: isAnimating,
    }),
    [
      navigate,
      currentState,
      setAssetsLoadedStable,
      setLoadProgressStable,
      isAnimating,
    ]
  );

  return (
    <TransitionContext.Provider value={contextValue}>
      {children}
      
      {/* Placeholder identique SSR/client pendant la lecture de sessionStorage */}
      {!entryResolved && (
        <div
          className="fixed inset-0 z-[10000] bg-[#F4EFE8]"
          aria-hidden
        />
      )}

      {/* --- INTRO OVERLAY (STATE DRIVEN) --- */}
      {entryResolved && currentState !== 'EXPERIENCE_RUNNING' && (
          <div 
            ref={introOverlayRef}
            className="fixed inset-0 w-full h-full z-[10000]"
          >
            <InkReveal
                reveal={currentState === "INK_MORPH_REVEAL"}
                onComplete={onCurtainComplete}
            >
                {/* Cadre discret */}
                <div className="pointer-events-none absolute inset-0">
                  <div
                    className={`absolute left-1/2 top-0 h-12 w-px -translate-x-1/2 bg-[#2A1C15]/20 transition-opacity duration-700 md:h-16 ${isExiting ? "opacity-0" : "opacity-100"}`}
                  />
                  <div
                    className={`absolute bottom-0 left-1/2 h-12 w-px -translate-x-1/2 bg-[#2A1C15]/20 transition-opacity duration-700 md:h-16 ${isExiting ? "opacity-0" : "opacity-100"}`}
                  />
                </div>

                <div className="relative z-10 flex h-full min-h-[200px] w-full items-center justify-center px-8">
                  {currentState === "LOADING_ASSETS" && (
                    <div className="loader-wrapper flex flex-col items-center text-center">
                      <Logo className="mb-7 text-3xl text-[#2A1C15] md:mb-9 md:text-4xl" />
                      <p className="mb-2 font-serif text-2xl tracking-[-0.02em] text-[#2A1C15] md:text-4xl">
                        Genesis Connect
                      </p>
                      <p className="mb-9 font-sans text-[10px] font-medium uppercase tracking-[0.34em] text-[#2A1C15]/55 md:mb-11 md:text-[11px]">
                        {t("loading")}
                      </p>
                      <div className="mb-3 h-px w-36 overflow-hidden bg-[#2A1C15]/12 md:w-48">
                        <div className="loader-progress h-full w-full origin-left scale-x-0 bg-[#2A1C15]" />
                      </div>
                      <p className="font-sans text-[10px] tracking-[0.22em] text-[#2A1C15]/50 tabular-nums">
                        {Math.round(displayProgress)}%
                      </p>
                    </div>
                  )}

                  {(currentState === "INTRO_TEXT" ||
                    currentState === "INTRO_READY" ||
                    currentState === "INK_MORPH_REVEAL") && (
                    <div className="flex flex-col items-center text-center">
                      <div className="intro-element intro-logo-anim mb-6 md:mb-8">
                        <Logo className="text-3xl text-[#2A1C15] md:text-4xl" />
                      </div>

                      <div
                        className="intro-element intro-rule-anim mb-7 h-px w-10 origin-center bg-[#2A1C15]/35 md:mb-9 md:w-14"
                        aria-hidden
                      />

                      <div className="intro-element intro-text-anim mb-10 max-w-[min(14rem,85vw)] md:mb-12 md:max-w-lg">
                        <p className="font-serif text-[1.85rem] font-normal leading-[1.15] tracking-[-0.02em] text-[#2A1C15] md:text-5xl lg:text-[3.4rem]">
                          {t("intro")}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={handleEnter}
                        onPointerDown={() => initAudio()}
                        className="intro-element intro-button-anim group relative min-h-11 px-4 pb-2.5 pt-1 font-sans text-[10px] font-medium uppercase tracking-[0.38em] text-[#2A1C15]/70 transition-colors duration-500 hover:text-[#2A1C15] md:text-[11px] md:tracking-[0.42em]"
                        style={{
                          pointerEvents:
                            currentState === "INTRO_READY" ? "auto" : "none",
                        }}
                      >
                        {t("enter")}
                        <span className="absolute bottom-0 left-1/2 h-px w-full origin-center -translate-x-1/2 scale-x-[0.45] bg-[#2A1C15]/40 transition-transform duration-500 ease-out group-hover:scale-x-100 group-hover:bg-[#2A1C15]" />
                      </button>
                    </div>
                  )}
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
