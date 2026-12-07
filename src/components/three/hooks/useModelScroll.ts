import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useRef } from "react";

type LenisLike = { scroll: number; limit: number };

/**
 * Scroll weave — Lenis-aware so the bust actually tracks smooth scroll.
 * Lateral / depth motion lets z-0 text sit behind and z-20 text sit in front.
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
      3.2,
      delta
    );

    const p = smoothedProgress.current;

    groupRef.current.position.x =
      -Math.sin(p * Math.PI * 3.4) * 3.0 + Math.sin(p * Math.PI * 5.0) * 1.0;
    groupRef.current.position.y = Math.sin(p * Math.PI * 4.8) * 0.8;
    groupRef.current.position.z = 1.2 + Math.cos(p * Math.PI * 3.8) * 2.0;
    groupRef.current.rotation.y = Math.sin(p * Math.PI * 3.8) * 1.25;
    groupRef.current.rotation.x = Math.sin(p * Math.PI * 2.1) * 0.1;
  });
}
