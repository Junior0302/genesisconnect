import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useRef } from "react";

/**
 * Soft idle — fades out when scroll returns to the standing rest pose.
 */
export function useModelIdle(idleRef: React.RefObject<THREE.Group | null>) {
  const t = useRef(0);

  useFrame((_state, delta) => {
    if (!idleRef.current) return;

    t.current += delta;
    const time = t.current;

    const parent = idleRef.current.parent as THREE.Object3D | null;
    const rest = Math.min(
      Math.max((parent?.userData?.scrollRest as number | undefined) ?? 0, 0),
      1
    );
    // rest=1 → standing like opening (no idle sway)
    const amp = 1 - rest;

    const breathe = Math.sin(time * 0.85) * 0.05 * amp;
    idleRef.current.position.y = breathe;
    const pulse = 1 + Math.sin(time * 0.85) * 0.01 * amp;
    idleRef.current.scale.setScalar(pulse);

    const yaw =
      (Math.sin(time * 0.24) * 0.1 + Math.sin(time * 0.09) * 0.04) * amp;
    const pitch =
      (Math.sin(time * 0.18) * 0.045 + Math.sin(time * 0.07) * 0.02) * amp;
    const roll =
      (Math.sin(time * 0.14) * 0.025 + Math.sin(time * 0.06) * 0.01) * amp;

    idleRef.current.rotation.y = yaw;
    idleRef.current.rotation.x = pitch;
    idleRef.current.rotation.z = roll;
  });
}
