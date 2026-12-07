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
  const { progress } = useProgress();
  const { setLoadProgress } = useTransition();

  useEffect(() => {
    // Progress only — Model confirms readiness after first paint
    setLoadProgress(Math.min(99, Math.max(progress, 1)));
  }, [progress, setLoadProgress]);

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

  // Hard fallback if GLB stalls — keep loader up while the heavy model downloads
  useEffect(() => {
    if (!isHome) return;
    const timer = window.setTimeout(() => {
      setLoadProgress(100);
      setAssetsLoaded(true);
    }, 28000);
    return () => window.clearTimeout(timer);
  }, [isHome, setAssetsLoaded, setLoadProgress]);

  if (!isHome) return null;

  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={CAMERA_CONFIG}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="!fixed !inset-0 !h-full !w-full !z-10 pointer-events-none"
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
    >
      <LoadReporter />
      <Suspense fallback={null}>
        <Lights />
        <Model />
      </Suspense>
    </Canvas>
  );
}
