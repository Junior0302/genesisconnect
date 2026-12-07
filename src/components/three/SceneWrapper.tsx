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

  // Warm Canvas during intro (hidden), reveal after Entrer
  const showScene = isHome && enabled;
  const sceneVisible = currentState === "EXPERIENCE_RUNNING";

  useEffect(() => {
    if (!isHome) {
      setLoadProgress(100);
      setAssetsLoaded(true);
      setEnabled(false);
      return;
    }

    const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cancelled = false;
    let finished = false;

    const finish = () => {
      if (cancelled || finished) return;
      finished = true;
      setLoadProgress(100);
      setAssetsLoaded(true);
    };

    const applyMotion = () => {
      const allow3d = !reducedMotionMq.matches;
      setEnabled(allow3d);
      return allow3d;
    };

    if (!applyMotion()) {
      finish();
      return;
    }

    setLoadProgress(12);

    void preloadModelWithProgress((pct) => {
      if (cancelled || finished) return;
      // Map GLB bytes into the visible loader range
      setLoadProgress(Math.max(12, Math.min(96, Math.round(pct * 0.9 + 8))));
      if (pct >= 100) finish();
    })
      .then(() => finish())
      .catch(() => {
        // Scene/useGLTF retries on mount — don't trap the intro
        finish();
      });

    // Soft ceiling so Entrer always appears even on slow networks
    const safety = window.setTimeout(finish, 4500);

    const onMotionChange = () => {
      if (!applyMotion()) finish();
    };

    if (typeof reducedMotionMq.addEventListener === "function") {
      reducedMotionMq.addEventListener("change", onMotionChange);
      return () => {
        cancelled = true;
        window.clearTimeout(safety);
        reducedMotionMq.removeEventListener("change", onMotionChange);
      };
    }

    reducedMotionMq.addListener(onMotionChange);
    return () => {
      cancelled = true;
      window.clearTimeout(safety);
      reducedMotionMq.removeListener(onMotionChange);
    };
  }, [isHome, setAssetsLoaded, setLoadProgress]);

  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 z-0 bg-[#2A1C15]"
        aria-hidden
      />
      {showScene ? (
        <div
          className={`pointer-events-none fixed inset-0 z-[10] transition-opacity duration-700 ease-out ${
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
