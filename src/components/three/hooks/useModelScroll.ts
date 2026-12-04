import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useRef } from "react";

/**
 * Scroll choreography from genesis-final.
 * Moves / rotates the outer group; framing scale+Y stay on the inner primitive.
 */
export function useModelScroll(groupRef: React.RefObject<THREE.Group | null>) {
  const smoothedProgress = useRef(0);

  useFrame((_state, delta) => {
    if (!groupRef.current) return;

    const scrollY = window.scrollY;
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    const targetProgress = Math.min(scrollY / (maxScroll || 1), 1);

    smoothedProgress.current = THREE.MathUtils.lerp(
      smoothedProgress.current,
      targetProgress,
      delta * 1.8
    );

    const progress = smoothedProgress.current;

    // Lateral
    groupRef.current.position.x =
      -Math.sin(progress * Math.PI * 3.5) * 3.5 +
      Math.sin(progress * Math.PI * 5.0) * 1.2;

    // Vertical float around rest pose (keep bust in frame)
    groupRef.current.position.y =
      Math.sin(progress * Math.PI * 5.0) * 1.0;

    // Yaw
    groupRef.current.rotation.y =
      Math.sin(progress * Math.PI * 4.0) * 1.6;

    // Depth — stay closer to camera so the model reads clearly
    groupRef.current.position.z =
      2 + Math.cos(progress * Math.PI * 4.0) * 2.5;
  });
}
