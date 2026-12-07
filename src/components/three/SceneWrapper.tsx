"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useTransition } from "@/context/TransitionContext";
import { preloadModelWithProgress } from "./preloadModel";

const Scene = dynamic(() => import("./Scene"), {
  ssr: false,
  loading: () => null,
});

export default function SceneWrapper() {
  const [enabled, setEnabled] = useState(false);
  const pathname = usePathname();
  const { setAssetsLoaded, setLoadProgress, currentState } = useTransition();

  const isHome = pathname === "/" || /^\/(fr|en|zh)\/?$/.test(pathname);

  // Mount WebGL during intro (hidden under curtain) so the bust is ready when it opens
  const showScene = isHome && enabled;

  useEffect(() => {
    if (!isHome) {
      setLoadProgress(100);
      setAssetsLoaded(true);
      setEnabled(false);
      return;
    }

    const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cancelled = false;

    const applyMotion = () => {
      const allow3d = !reducedMotionMq.matches;
      setEnabled(allow3d);
      return allow3d;
    };

    if (!applyMotion()) {
      setLoadProgress(100);
      setAssetsLoaded(true);
      return;
    }

    // Fast intro — do not block Entrer on GLB
    setLoadProgress(40);
    const t1 = window.setTimeout(() => {
      if (!cancelled) setLoadProgress(75);
    }, 220);
    const t2 = window.setTimeout(() => {
      if (cancelled) return;
      setLoadProgress(100);
      setAssetsLoaded(true);
    }, 700);

    void preloadModelWithProgress(() => {
      /* background warm cache */
    }).catch(() => {
      /* Scene/useGLTF retries on mount */
    });

    const onMotionChange = () => {
      const ok = applyMotion();
      if (!ok) {
        setLoadProgress(100);
        setAssetsLoaded(true);
      }
    };

    if (typeof reducedMotionMq.addEventListener === "function") {
      reducedMotionMq.addEventListener("change", onMotionChange);
      return () => {
        cancelled = true;
        window.clearTimeout(t1);
        window.clearTimeout(t2);
        reducedMotionMq.removeEventListener("change", onMotionChange);
      };
    }

    reducedMotionMq.addListener(onMotionChange);
    return () => {
      cancelled = true;
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      reducedMotionMq.removeListener(onMotionChange);
    };
  }, [isHome, setAssetsLoaded, setLoadProgress]);

  // Reveal only after the curtain has fully opened — Canvas already warmed
  // under opacity-0 with lights + env map compiling in the background.
  const sceneVisible = currentState === "EXPERIENCE_RUNNING";

  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 z-0 bg-[#2A1C15]"
        aria-hidden
      />
      {showScene ? (
        <div
          className={`pointer-events-none fixed inset-0 z-[10] transition-opacity duration-[900ms] ease-out ${
            sceneVisible ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden
        >
          <Scene />
        </div>
      ) : null}
    </>
  );
}
