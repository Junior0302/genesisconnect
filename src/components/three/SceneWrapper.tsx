"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useGLTF } from "@react-three/drei";
import { useTransition } from "@/context/TransitionContext";

const MODEL_URL = "/model/Meshy_AI_Crimson_Luxe.glb";

const Scene = dynamic(() => import("./Scene"), {
  ssr: false,
  loading: () => null,
});

export default function SceneWrapper() {
  const [enabled, setEnabled] = useState(false);
  const pathname = usePathname();
  const { setAssetsLoaded, setLoadProgress } = useTransition();

  const isHome = pathname === "/" || /^\/(fr|en|zh)\/?$/.test(pathname);

  useEffect(() => {
    if (!isHome) {
      setLoadProgress(100);
      setAssetsLoaded(true);
      setEnabled(false);
      return;
    }

    useGLTF.preload(MODEL_URL);

    const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      const allow3d = !reducedMotionMq.matches;
      setEnabled(allow3d);
      if (!allow3d) {
        setLoadProgress(100);
        setAssetsLoaded(true);
      }
    };
    update();

    if (typeof reducedMotionMq.addEventListener === "function") {
      reducedMotionMq.addEventListener("change", update);
      return () => reducedMotionMq.removeEventListener("change", update);
    }

    reducedMotionMq.addListener(update);
    return () => reducedMotionMq.removeListener(update);
  }, [isHome, setAssetsLoaded, setLoadProgress]);

  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 z-0 bg-[#2A1C15]"
        aria-hidden
      />
      {isHome && enabled ? <Scene /> : null}
    </>
  );
}
