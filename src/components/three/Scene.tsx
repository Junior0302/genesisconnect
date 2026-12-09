"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { usePathname } from "next/navigation";
import Model from "./Model";
import Lights from "./Lights";
import { CAMERA_CONFIG } from "./config/cameraSettings";

export default function Scene() {
  const pathname = usePathname();
  const isHome = pathname === "/" || /^\/(fr|en|zh)\/?$/.test(pathname);

  if (!isHome) return null;

  return (
    <Canvas
      shadows={false}
      dpr={[1, 1.25]}
      camera={CAMERA_CONFIG}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        failIfMajorPerformanceCaveat: false,
        // Helps Meshy neck/collar depth fighting
        logarithmicDepthBuffer: true,
      }}
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        // Between z-0 (text behind) and z-20 (text in front)
        zIndex: 10,
        pointerEvents: "none",
      }}
      className="pointer-events-none"
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.toneMappingExposure = 1.1;
      }}
    >
      <Lights />
      <Suspense fallback={null}>
        <Model />
      </Suspense>
    </Canvas>
  );
}
