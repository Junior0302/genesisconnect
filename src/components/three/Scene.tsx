"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect } from "react";
import { useProgress } from "@react-three/drei";
import { useTransition } from "@/context/TransitionContext";
import { usePathname } from "next/navigation";
import Model from "./Model";
import Lights from "./Lights";
import { CAMERA_CONFIG } from "./config/cameraSettings";

function LoadReporter() {
  const { progress, active } = useProgress();
  const { setLoadProgress } = useTransition();

  useEffect(() => {
    // Never claim 100 here — Model confirms after first real paint
    const next = active ? Math.min(99, Math.max(progress, 1)) : Math.max(progress, 1);
    setLoadProgress(next);
  }, [progress, active, setLoadProgress]);

  return null;
}

export default function Scene() {
  const { setAssetsLoaded, setLoadProgress } = useTransition();
  const pathname = usePathname();
  const isHome = pathname === "/" || /^\/(fr|en|zh)\/?$/.test(pathname);

  useEffect(() => {
    if (!isHome) {
      setLoadProgress(100);
      setAssetsLoaded(true);
    }
  }, [isHome, setAssetsLoaded, setLoadProgress]);

  // Last-resort only — heavy GLB can exceed a minute on slow networks
  useEffect(() => {
    if (!isHome) return;
    const timer = window.setTimeout(() => {
      setLoadProgress(100);
      setAssetsLoaded(true);
    }, 90000);
    return () => window.clearTimeout(timer);
  }, [isHome, setAssetsLoaded, setLoadProgress]);

  if (!isHome) return null;

  return (
    <Canvas
      shadows={false}
      dpr={[1, 1.5]}
      camera={CAMERA_CONFIG}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        failIfMajorPerformanceCaveat: false,
      }}
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        // Above page chrome (hero z-20) so the bust isn't trapped under main's opacity layer
        zIndex: 25,
        pointerEvents: "none",
      }}
      className="pointer-events-none"
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.toneMappingExposure = 1.15;
      }}
    >
      <LoadReporter />
      <Lights />
      <Suspense fallback={null}>
        <Model />
      </Suspense>
    </Canvas>
  );
}
