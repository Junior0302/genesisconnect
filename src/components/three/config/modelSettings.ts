/**
 * Placement / scale for Meshy_AI_Crimson_Luxe.glb
 * Same mechanism as genesis-final (Standing.fbx): fixed scale + Y offset,
 * camera at z=18 / fov=30. Values keep the bust in the visible frustum.
 */
export const MODEL_CONFIG = {
  // Desktop — bust fills the view (head near upper third)
  scale: 13,
  position: [0, -9.5, 0] as [number, number, number],

  // Mobile — slightly smaller / higher
  scaleMobile: 8.5,
  positionMobile: [0, -6.2, 0] as [number, number, number],

  rotation: [0, 0, 0] as [number, number, number],
} as const;
