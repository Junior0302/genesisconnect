/**
 * Placement / scale for Meshy_AI_Crimson_Luxe.glb
 * Keep the bust on the right so hero type stays readable (text z-20 over canvas z-10).
 */
export const MODEL_CONFIG = {
  // Desktop — right side of the hero
  scale: 11.5,
  position: [3.1, -8.4, 0] as [number, number, number],

  // Mobile — centered, smaller
  scaleMobile: 7.2,
  positionMobile: [0.2, -5.6, 0] as [number, number, number],

  rotation: [0, 0.18, 0] as [number, number, number],
} as const;
