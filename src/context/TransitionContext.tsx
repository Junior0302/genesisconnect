"use client";

import React, { createContext, useContext, useMemo, useState, useRef, useEffect, ReactNode } from "react";
import { useRouter, usePathname } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useSoundContext } from "./SoundContext";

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
  const [currentState, setCurrentState] = useState<IntroState>('EXPERIENCE_RUNNING');
  const [assetsLoaded, setAssetsLoaded] = useState(true);

  // 1. INITIALISATION
  useGSAP(() => {
    document.body.style.overflow = "";
    setAssetsLoaded(true);
    setCurrentState("EXPERIENCE_RUNNING");
    try {
      sessionStorage.setItem("hasEntered", "true");
    } catch {}
  }, []);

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

  useEffect(() => {
    if (pathname !== "/") return;
    if (hasPrefetchedRef.current) return;
    const r = router as unknown as { prefetch?: (href: string) => void | Promise<void> };
    if (typeof r.prefetch !== "function") return;
    hasPrefetchedRef.current = true;
    void r.prefetch("/work");
    void r.prefetch("/studio");
    void r.prefetch("/help");
    void r.prefetch("/contact");
  }, [pathname, router]);

  useGSAP(() => {
    if (currentState !== "EXPERIENCE_RUNNING") return;
    document.body.style.overflow = "";
    document.body.style.cursor = isTouchDevice ? "default" : "none";
    try {
      sessionStorage.setItem("hasEntered", "true");
    } catch {}
  }, [currentState, isTouchDevice]);

  // --- LOGIQUE TRANSITION PAGE (Inchangée mais connectée au contexte) ---
  const getTransitionText = (current: string, target: string) => {
    const curr = current.replace(/\/$/, "") || "/";
    const next = target.replace(/\/$/, "") || "/";

    if (curr === "/") {
        if (next === "/formation") return t('narrative.home_training');
        if (next === "/about" || next === "/studio") return t('narrative.home_about');
        if (next === "/work") return t('narrative.home_work');
        if (next === "/help") return t('narrative.home_vision');
        if (next === "/contact") return t('narrative.home_contact');
    }

    if (next === "/") {
        return t('narrative.back_home');
    }

    if (curr === "/studio" || curr === "/about") {
        if (next === "/formation") return t('narrative.home_training');
        if (next === "/work") return t('narrative.home_work');
        if (next === "/help") return t('narrative.home_vision');
        if (next === "/contact") return t('narrative.home_contact');
    }

    if (curr === "/work") {
        if (next === "/formation") return t('narrative.home_training');
        if (next === "/studio" || next === "/about") return t('narrative.home_about');
        if (next === "/help") return t('narrative.home_vision');
        if (next === "/contact") return t('narrative.home_contact');
    }

    if (curr === "/help") {
        if (next === "/formation") return t('narrative.home_training');
        if (next === "/work") return t('narrative.home_work');
        if (next === "/studio" || next === "/about") return t('narrative.home_about');
        if (next === "/contact") return t('narrative.home_contact');
    }

    if (curr === "/contact") {
        if (next === "/formation") return t('narrative.home_training');
        if (next === "/studio" || next === "/about") return t('narrative.home_about');
        if (next === "/work") return t('narrative.home_work');
        if (next === "/help") return t('narrative.home_vision');
    }

    if (curr === "/formation") {
        if (next === "/studio" || next === "/about") return t('narrative.home_about');
        if (next === "/work") return t('narrative.home_work');
        if (next === "/help") return t('narrative.home_vision');
        if (next === "/contact") return t('narrative.home_contact');
    }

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
