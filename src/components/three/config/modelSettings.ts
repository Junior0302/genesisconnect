/**
 * Placement / scale for Meshy_AI_Crimson_Luxe.glb
 * Native bounds ≈ 0.73 × 1.90 × 0.38, centered near origin.
 * Camera at z=18 / fov=30 → visible height ≈ 9.6 at origin.
 */
export const MODEL_CONFIG = {
  // Desktop — bust fills the right half of the hero
  scale: 11,
  position: [1.15, -8.2, 0] as [number, number, number],

  // Mobile — centered, slightly smaller
  scaleMobile: 7.2,
  positionMobile: [0, -5.6, 0] as [number, number, number],

  rotation: [0, 0.15, 0] as [number, number, number],
} as const;
