import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useRef } from "react";
import { getScrollSnapshot } from "../scrollBus";

/**
 * Clear scroll choreography — tracks Lenis progress with light lag,
 * keeps the bust readable while weaving left/right through the page.
 */
export function useModelScroll(groupRef: React.RefObject<THREE.Group | null>) {
  const smoothed = useRef(0);

  useFrame((_state, delta) => {
    if (!groupRef.current) return;

    const { progress } = getScrollSnapshot();
    const target = Math.min(Math.max(progress, 0), 1);

    // Snappy enough to feel tied to the wheel, soft enough to stay elegant
    smoothed.current = THREE.MathUtils.damp(
      smoothed.current,
      target,
      7.5,
      delta
    );

    const p = smoothed.current;
    const wave = Math.sin(p * Math.PI * 2);
    const wave2 = Math.sin(p * Math.PI * 3.2);

    // Lateral weave across the viewport (identity at p=0)
    groupRef.current.position.x = wave * 2.15 + wave2 * 0.35;
    // Soft vertical drift with the page
    groupRef.current.position.y = -p * 1.05 + Math.sin(p * Math.PI * 2.6) * 0.42;
    // Depth pulse so text can pass in front / behind
    groupRef.current.position.z = Math.sin(p * Math.PI * 2.1) * 1.15;
    // Turn toward / away while scrolling
    groupRef.current.rotation.y = wave * 0.78 + wave2 * 0.12;
    groupRef.current.rotation.x = Math.sin(p * Math.PI * 1.5) * 0.08;
  });
}
