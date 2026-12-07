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

    // Soft breathe — keep scroll choreography readable
    const breathe = Math.sin(time * 0.85) * 0.05;
    idleRef.current.position.y = breathe;
    const pulse = 1 + Math.sin(time * 0.85) * 0.01;
    idleRef.current.scale.setScalar(pulse);

    // Subtle look-around so it doesn't fight the scroll weave
    const yaw =
      Math.sin(time * 0.24) * 0.1 +
      Math.sin(time * 0.09) * 0.04;
    const pitch =
      Math.sin(time * 0.18) * 0.045 +
      Math.sin(time * 0.07) * 0.02;
    const roll =
      Math.sin(time * 0.14) * 0.025 +
      Math.sin(time * 0.06) * 0.01;

    idleRef.current.rotation.y = yaw;
    idleRef.current.rotation.x = pitch;
    idleRef.current.rotation.z = roll;
  });
}
