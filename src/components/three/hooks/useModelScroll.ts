import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useRef } from "react";
import { getScrollSnapshot } from "../scrollBus";
import {
  getModelBaseX,
  getModelBaseY,
  getModelSwayX,
  getModelSwayY,
} from "../config/modelLayout";

/**
 * Scroll choreography for Standing.fbx — lateral sweep, float, turn, and depth.
 * Rest pose is locked to the content column, not the viewport center.
 */
export function useModelScroll(groupRef: React.RefObject<THREE.Group | null>) {
  const smoothedProgress = useRef(0);

  useFrame((_state, delta) => {
    if (!groupRef.current) return;

    const { progress: targetProgress } = getScrollSnapshot();
    const clamped = Math.min(Math.max(targetProgress, 0), 1);

    smoothedProgress.current = THREE.MathUtils.lerp(
      smoothedProgress.current,
      clamped,
      delta * 1.8
    );

    const progress = smoothedProgress.current;
    const width = typeof window === "undefined" ? 1280 : window.innerWidth;
    const height = typeof window === "undefined" ? 800 : window.innerHeight;

    const baseX = getModelBaseX(width, height);
    const baseY = getModelBaseY(width, height);
    const swayX = getModelSwayX(width);
    const swayY = getModelSwayY(width);

    groupRef.current.position.x =
      baseX +
      -Math.sin(progress * Math.PI * 3.5) * swayX +
      Math.sin(progress * Math.PI * 5.0) * swayX * 0.35;

    // Float only downward so the waist never rides back into the frame.
    groupRef.current.position.y =
      baseY - Math.abs(Math.sin(progress * Math.PI * 5.0)) * swayY;

    groupRef.current.rotation.y = Math.sin(progress * Math.PI * 4.0) * 1.6;

    groupRef.current.position.z = Math.cos(progress * Math.PI * 4.0) * 4.0;
  });
}
