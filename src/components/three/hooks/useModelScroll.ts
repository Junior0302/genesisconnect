import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useRef } from "react";

/**
 * Gentle scroll-linked motion — kept subtle so it never fights page scroll / pin.
 */
export function useModelScroll(groupRef: React.RefObject<THREE.Group | null>) {
  const smoothedProgress = useRef(0);

  useFrame((_state, delta) => {
    if (!groupRef.current) return;

    const scrollY = window.scrollY;
    const maxScroll = Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      1
    );
    const targetProgress = Math.min(scrollY / maxScroll, 1);

    smoothedProgress.current = THREE.MathUtils.damp(
      smoothedProgress.current,
      targetProgress,
      2.2,
      delta
    );

    const progress = smoothedProgress.current;

    groupRef.current.position.x =
      Math.sin(progress * Math.PI * 2.2) * 1.1;
    groupRef.current.position.y =
      Math.sin(progress * Math.PI * 2.8) * 0.35;
    groupRef.current.position.z =
      2.2 + Math.cos(progress * Math.PI * 2.2) * 0.9;
    groupRef.current.rotation.y =
      Math.sin(progress * Math.PI * 2.0) * 0.45;
  });
}
