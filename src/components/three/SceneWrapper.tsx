"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useTransition } from "@/context/TransitionContext";

const Scene = dynamic(() => import("./Scene"), {
  ssr: false,
  loading: () => <div className="fixed inset-0 z-[-1] bg-[#2A1C15]" />,
});

export default function SceneWrapper() {
  const [enabled, setEnabled] = useState(false);
  const pathname = usePathname();
  const { setAssetsLoaded } = useTransition();

  const isHome = pathname === "/" || /^\/(fr|en|zh)\/?$/.test(pathname);

  useEffect(() => {
    if (!isHome) {
      setAssetsLoaded(true);
    }
  }, [isHome, setAssetsLoaded]);

  useEffect(() => {
    if (!isHome) return;
    const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setEnabled(!reducedMotionMq.matches);
    };
    update();

    if (typeof reducedMotionMq.addEventListener === "function") {
      reducedMotionMq.addEventListener("change", update);
      return () => {
        reducedMotionMq.removeEventListener("change", update);
      };
    }

    reducedMotionMq.addListener(update);
    return () => {
      reducedMotionMq.removeListener(update);
    };
  }, [isHome]);

  if (!isHome) {
    return <div className="fixed inset-0 z-[-1] bg-[#2A1C15]" />;
  }

  if (!enabled) {
    return <div className="fixed inset-0 z-[-1] bg-[#2A1C15]" />;
  }

  return (
    <>
      <div className="fixed inset-0 z-[-1] bg-[#2A1C15]" />
      <Scene />
    </>
  );
}
