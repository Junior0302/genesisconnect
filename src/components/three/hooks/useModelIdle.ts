import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useRef } from "react";

/**
 * Procedural idle — readable head movement + breathe, still slow/soft.
 */
export function useModelIdle(idleRef: React.RefObject<THREE.Group | null>) {
  const t = useRef(0);

  useFrame((_state, delta) => {
    if (!idleRef.current) return;

    t.current += delta;
    const time = t.current;

    // Breathe — more readable
    const breathe = Math.sin(time * 0.9) * 0.09;
    idleRef.current.position.y = breathe;
    const pulse = 1 + Math.sin(time * 0.9) * 0.018;
    idleRef.current.scale.setScalar(pulse);

    // Head look-around — visible but calm (outer group also moves on scroll)
    const yaw =
      Math.sin(time * 0.28) * 0.22 +
      Math.sin(time * 0.11) * 0.08;
    const pitch =
      Math.sin(time * 0.22) * 0.09 +
      Math.sin(time * 0.09) * 0.04;
    const roll =
      Math.sin(time * 0.18) * 0.05 +
      Math.sin(time * 0.07) * 0.02;

    idleRef.current.rotation.y = yaw;
    idleRef.current.rotation.x = pitch;
    idleRef.current.rotation.z = roll;
  });
}
