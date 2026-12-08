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
  const { setAssetsLoaded, setLoadProgress } = useTransition();

  const isHome = pathname === "/" || /^\/(fr|en|zh)\/?$/.test(pathname);

  // Mount + show Canvas under the intro overlay so the bust is ready when Entrer opens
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

    // Warm GLB first — Entrer waits so the bust is already on screen behind the curtain
    void preloadModelWithProgress((pct) => {
      if (cancelled || finished) return;
      setLoadProgress(Math.max(12, Math.min(96, Math.round(pct * 0.9 + 8))));
      if (pct >= 100) finish();
    })
      .then(() => finish())
      .catch(() => {
        finish();
      });

    // Soft ceiling if the network is very slow
    const safety = window.setTimeout(finish, 8000);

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
      {/* Home only — on other pages this fixed layer hid the content (Aide, etc.) */}
      {isHome ? (
        <div
          className="pointer-events-none fixed inset-0 z-0 bg-[#2A1C15]"
          aria-hidden
        />
      ) : null}
      {showScene ? (
        <div
          className="pointer-events-none fixed inset-0 z-[10] opacity-100"
          aria-hidden
        >
          <Scene />
        </div>
      ) : null}
    </>
  );
}
