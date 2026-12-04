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

    // Head look-around — clearer arcs, still slow
    const yaw =
      Math.sin(time * 0.32) * 0.38 +
      Math.sin(time * 0.13) * 0.16;
    const pitch =
      Math.sin(time * 0.26) * 0.16 +
      Math.sin(time * 0.1) * 0.07;
    const roll =
      Math.sin(time * 0.2) * 0.09 +
      Math.sin(time * 0.08) * 0.04;

    idleRef.current.rotation.y = yaw;
    idleRef.current.rotation.x = pitch;
    idleRef.current.rotation.z = roll;
  });
}
