import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useRef } from "react";
import { getScrollSnapshot } from "../scrollBus";

/**
 * Gentle Lenis weave — returns to the standing opening pose near page end.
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
      2.6,
      delta
    );

    const p = smoothed.current;
    // Weave for most of the page, rest (opening pose) for the last stretch
    const weaveSpan = 0.82;
    const local = Math.min(p / weaveSpan, 1);
    const envelope = p >= weaveSpan ? 0 : Math.sin(local * Math.PI);

    groupRef.current.position.x =
      envelope * Math.sin(local * Math.PI * 2) * 1.35;
    groupRef.current.position.y =
      envelope * Math.sin(local * Math.PI * 2.4) * 0.35;
    groupRef.current.position.z =
      envelope * Math.sin(local * Math.PI * 1.8) * 0.65;
    groupRef.current.rotation.y =
      envelope * Math.sin(local * Math.PI * 2) * 0.5;
  });
}
