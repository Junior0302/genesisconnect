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
  // Mount WebGL only once the user is in (or past) the experience — keeps intro snappy
  const showScene =
    isHome &&
    enabled &&
    (currentState === "EXPERIENCE_RUNNING" ||
      currentState === "INK_MORPH_REVEAL");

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

    // Fast intro: do NOT wait for the 70MB+ GLB. Finish loader in ~1s.
    setLoadProgress(35);
    const t1 = window.setTimeout(() => {
      if (cancelled) return;
      setLoadProgress(70);
    }, 280);
    const t2 = window.setTimeout(() => {
      if (cancelled) return;
      setLoadProgress(100);
      setAssetsLoaded(true);
    }, 900);

    // Warm the GLB in the background so it's ready (or nearly) after Entrer
    void preloadModelWithProgress(() => {
      /* silent background progress */
    }).catch(() => {
      /* Scene/useGLTF will retry on mount */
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

  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 z-0 bg-[#2A1C15]"
        aria-hidden
      />
      {showScene ? <Scene /> : null}
    </>
  );
}
