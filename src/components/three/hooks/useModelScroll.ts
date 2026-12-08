import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useRef } from "react";
import { getScrollSnapshot } from "../scrollBus";

/**
 * Subtle left/right weave — enough to slip in front of a few z-0 text blocks
 * without covering the whole page.
 */
export function useModelScroll(groupRef: React.RefObject<THREE.Group | null>) {
  const smoothed = useRef(0);

  useFrame((_state, delta) => {
    if (!groupRef.current) return;

    const { progress } = getScrollSnapshot();
    const target = Math.min(Math.max(progress, 0), 1);

    smoothed.current = THREE.MathUtils.damp(
      smoothed.current,
      target,
      7.2,
      delta
    );

    const p = smoothed.current;
    const lateral = Math.sin(p * Math.PI * 2.0);
    const accent = Math.sin(p * Math.PI * 3.4);

    // Moderate lateral — centered hero, light weave
    groupRef.current.position.x = lateral * 2.4 + accent * 0.4;
    groupRef.current.position.y = Math.sin(p * Math.PI * 2.0) * 0.28;
    // Depth pulse supports the CSS z-layering (devant / derrière)
    groupRef.current.position.z = Math.sin(p * Math.PI * 2.0) * 1.05;
    groupRef.current.rotation.y = lateral * 0.72 + accent * 0.1;
    groupRef.current.rotation.x = Math.sin(p * Math.PI * 1.4) * 0.05;
  });
}
