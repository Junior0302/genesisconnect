import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useRef } from "react";
import { getScrollSnapshot } from "../scrollBus";

/**
 * Weave through the page, then clearly return to the standing opening pose
 * before the bottom of the page (same rest as p=0).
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
      8,
      delta
    );

    const p = smoothed.current;

    // Full weave in the first ~80%, then hard rest (standing like the start)
    const weaveSpan = 0.8;
    const local = Math.min(p / weaveSpan, 1);
    const envelope = p >= weaveSpan ? 0 : Math.sin(local * Math.PI);

    const lateral = Math.sin(local * Math.PI * 2);
    const accent = Math.sin(local * Math.PI * 4);

    groupRef.current.position.x =
      envelope * (lateral * 2.4 + accent * 0.35);
    groupRef.current.position.y = envelope * Math.sin(local * Math.PI * 2) * 0.28;
    groupRef.current.position.z = envelope * Math.sin(local * Math.PI * 2) * 1.0;
    groupRef.current.rotation.y =
      envelope * (lateral * 0.72 + accent * 0.08);
    groupRef.current.rotation.x =
      envelope * Math.sin(local * Math.PI * 2) * 0.05;

    // Expose rest factor for idle damping (1 = standing still like opening)
    (
      groupRef.current as THREE.Group & { userData: { scrollRest?: number } }
    ).userData.scrollRest = 1 - envelope;
  });
}
