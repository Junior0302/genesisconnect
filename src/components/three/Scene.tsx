"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect } from "react";
import { useTransition } from "@/context/TransitionContext";
import { usePathname } from "next/navigation";
import Model from "./Model";
import Lights from "./Lights";
import { CAMERA_CONFIG } from "./config/cameraSettings";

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

  // Last-resort — parse/GPU of 810k tris can still take a while after download
  useEffect(() => {
    if (!isHome) return;
    const timer = window.setTimeout(() => {
      setLoadProgress(100);
      setAssetsLoaded(true);
    }, 60000);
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
        zIndex: 25,
        pointerEvents: "none",
      }}
      className="pointer-events-none"
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.toneMappingExposure = 1.15;
      }}
    >
      <Lights />
      <Suspense fallback={null}>
        <Model />
      </Suspense>
    </Canvas>
  );
}
