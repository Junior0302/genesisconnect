/**
 * Placement / scale for Meshy_AI_Crimson_Luxe.glb
 * Native bounds ≈ 0.73 × 1.90 × 0.38. Camera z=18 / fov=30.
 */
export const MODEL_CONFIG = {
  // Desktop — readable bust; scroll group adds lateral/depth weave
  scale: 12,
  position: [0.35, -8.6, 0] as [number, number, number],

  // Mobile — slightly smaller / higher
  scaleMobile: 7.5,
  positionMobile: [0, -5.8, 0] as [number, number, number],

  rotation: [0, 0.12, 0] as [number, number, number],
} as const;
