import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useRef } from "react";

type LenisLike = { scroll: number; limit: number };

/**
 * Gentle Lenis-aware weave — identity at rest so framing stays readable.
 * Amplitude stays in-frame so the bust never flies off during scroll.
 */
export function useModelScroll(groupRef: React.RefObject<THREE.Group | null>) {
  const smoothedProgress = useRef(0);

  useFrame((_state, delta) => {
    if (!groupRef.current) return;

    const lenis = (window as Window & { __lenis?: LenisLike }).__lenis;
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
      2.4,
      delta
    );

    const p = smoothedProgress.current;

    groupRef.current.position.x = Math.sin(p * Math.PI * 2.2) * 1.35;
    groupRef.current.position.y = Math.sin(p * Math.PI * 2.8) * 0.4;
    groupRef.current.position.z = Math.sin(p * Math.PI * 1.6) * 0.7;
    groupRef.current.rotation.y = Math.sin(p * Math.PI * 2.0) * 0.55;
    groupRef.current.rotation.x = Math.sin(p * Math.PI * 1.4) * 0.06;
  });
}
