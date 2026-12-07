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
  const [modelBuffered, setModelBuffered] = useState(false);
  const pathname = usePathname();
  const { setAssetsLoaded, setLoadProgress } = useTransition();

  const isHome = pathname === "/" || /^\/(fr|en|zh)\/?$/.test(pathname);

  useEffect(() => {
    if (!isHome) {
      setLoadProgress(100);
      setAssetsLoaded(true);
      setEnabled(false);
      setModelBuffered(false);
      return;
    }

    const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cancelled = false;

    const applyMotion = () => {
      const allow3d = !reducedMotionMq.matches;
      setEnabled(allow3d);
      if (!allow3d) {
        setLoadProgress(100);
        setAssetsLoaded(true);
        setModelBuffered(false);
      }
      return allow3d;
    };

    if (!applyMotion()) {
      return;
    }

    // Download first (byte progress), then mount Canvas so useGLTF hits THREE.Cache
    void preloadModelWithProgress((pct) => {
      if (!cancelled) setLoadProgress(pct);
    })
      .then(() => {
        if (cancelled) return;
        setLoadProgress(96);
        setModelBuffered(true);
      })
      .catch(() => {
        if (cancelled) return;
        // Still mount Scene — useGLTF will fetch as fallback
        setModelBuffered(true);
      });

    const onMotionChange = () => {
      applyMotion();
    };

    if (typeof reducedMotionMq.addEventListener === "function") {
      reducedMotionMq.addEventListener("change", onMotionChange);
      return () => {
        cancelled = true;
        reducedMotionMq.removeEventListener("change", onMotionChange);
      };
    }

    reducedMotionMq.addListener(onMotionChange);
    return () => {
      cancelled = true;
      reducedMotionMq.removeListener(onMotionChange);
    };
  }, [isHome, setAssetsLoaded, setLoadProgress]);

  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 z-0 bg-[#2A1C15]"
        aria-hidden
      />
      {isHome && enabled && modelBuffered ? <Scene /> : null}
    </>
  );
}
