import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useRef } from "react";
import { getScrollSnapshot } from "../scrollBus";

/**
 * Strong left/right weave on scroll — the main readable motion.
 * Rest pose stays identity so hero framing (right side) is preserved.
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
      8.5,
      delta
    );

    const p = smoothed.current;
    // Two clear left↔right sweeps across the page
    const lateral = Math.sin(p * Math.PI * 2.0);
    const accent = Math.sin(p * Math.PI * 4.0);

    groupRef.current.position.x = lateral * 3.6 + accent * 0.55;
    groupRef.current.position.y = Math.sin(p * Math.PI * 2.0) * 0.35;
    groupRef.current.position.z = Math.sin(p * Math.PI * 2.0) * 0.85;
    groupRef.current.rotation.y = lateral * 1.05 + accent * 0.15;
    groupRef.current.rotation.x = Math.sin(p * Math.PI * 1.4) * 0.06;
  });
}
