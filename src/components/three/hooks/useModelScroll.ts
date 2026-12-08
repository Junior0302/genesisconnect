import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useRef } from "react";
import { getScrollSnapshot } from "../scrollBus";

/**
 * Weave during scroll, then return to the standing rest pose at the end
 * (same as the start — envelope is 0 at p=0 and p=1).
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
    // 0 at start & end → model stands like the opening pose again
    const envelope = Math.sin(p * Math.PI);
    const lateral = Math.sin(p * Math.PI * 2);
    const accent = Math.sin(p * Math.PI * 4);

    groupRef.current.position.x =
      envelope * (lateral * 2.4 + accent * 0.35);
    groupRef.current.position.y = envelope * Math.sin(p * Math.PI * 2) * 0.28;
    groupRef.current.position.z = envelope * Math.sin(p * Math.PI * 2) * 1.0;
    groupRef.current.rotation.y =
      envelope * (lateral * 0.72 + accent * 0.08);
    groupRef.current.rotation.x =
      envelope * Math.sin(p * Math.PI * 2) * 0.05;
  });
}
