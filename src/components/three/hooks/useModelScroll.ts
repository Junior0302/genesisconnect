import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useRef } from "react";

type LenisLike = {
  scroll: number;
  limit: number;
};

declare global {
  interface Window {
    __lenis?: LenisLike;
  }
}

/**
 * Scroll choreography — model weaves left/right/depth so sections
 * at z-0 / z-20 can sit behind or in front of the bust.
 */
export function useModelScroll(groupRef: React.RefObject<THREE.Group | null>) {
  const smoothedProgress = useRef(0);

  useFrame((_state, delta) => {
    if (!groupRef.current) return;

    const lenis = typeof window !== "undefined" ? window.__lenis : undefined;
    const scrollY = lenis?.scroll ?? window.scrollY ?? 0;
    const maxScroll = Math.max(
      lenis?.limit ??
        document.documentElement.scrollHeight - window.innerHeight,
      1
    );
    const targetProgress = Math.min(Math.max(scrollY / maxScroll, 0), 1);

    smoothedProgress.current = THREE.MathUtils.damp(
      smoothedProgress.current,
      targetProgress,
      3.4,
      delta
    );

    const progress = smoothedProgress.current;

    // Lateral weave — crosses the page so text layers read in front/behind
    groupRef.current.position.x =
      -Math.sin(progress * Math.PI * 3.5) * 3.2 +
      Math.sin(progress * Math.PI * 5.0) * 1.1;

    groupRef.current.position.y = Math.sin(progress * Math.PI * 5.0) * 0.85;

    groupRef.current.position.z =
      1.4 + Math.cos(progress * Math.PI * 4.0) * 2.2;

    groupRef.current.rotation.y = Math.sin(progress * Math.PI * 4.0) * 1.35;
    groupRef.current.rotation.x = Math.sin(progress * Math.PI * 2.2) * 0.12;
  });
}
