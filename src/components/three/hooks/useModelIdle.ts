import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";

/**
 * Soft idle — calm breathe / look, does not fight framing.
 */
export function useModelIdle(idleRef: React.RefObject<Group | null>) {
  const t = useRef(0);

  useFrame((_state, delta) => {
    if (!idleRef.current) return;

    t.current += delta;
    const time = t.current;

    const breathe = Math.sin(time * 0.85) * 0.05;
    idleRef.current.position.y = breathe;
    idleRef.current.scale.setScalar(1 + Math.sin(time * 0.85) * 0.01);

    idleRef.current.rotation.y =
      Math.sin(time * 0.24) * 0.1 + Math.sin(time * 0.09) * 0.04;
    idleRef.current.rotation.x =
      Math.sin(time * 0.18) * 0.045 + Math.sin(time * 0.07) * 0.02;
    idleRef.current.rotation.z =
      Math.sin(time * 0.14) * 0.025 + Math.sin(time * 0.06) * 0.01;
  });
}
