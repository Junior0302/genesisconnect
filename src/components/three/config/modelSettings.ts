/**
 * Standing.fbx framing. Horizontal hero placement lives in modelLayout.ts
 * so the bust follows the page-shell column instead of the viewport center.
 *
 * The Mixamo idle clip stands the figure with feet near y=0 and the head near
 * y=1.89. Scale/position keep the head in frame and drop the waist below the
 * camera so the lower torso never enters the viewport.
 */
export const MODEL_CONFIG = {
  scale: 13,
  position: [0, -21.35, 0],

  scaleMobile: 8.6,
  positionMobile: [0, -15.9, 0],

  rotation: [0, 0, 0],

  /** Local Y on the animated mesh: chest, safely above the hips. */
  clipLocalY: 1.26,
} as const;
