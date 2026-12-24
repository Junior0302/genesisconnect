/**
 * Standing.fbx framing. Horizontal hero placement lives in modelLayout.ts
 * so the bust follows the page-shell column instead of the viewport center.
 *
 * The Mixamo idle clip stands the figure with feet near y=0 and the head near
 * y=1.89. Scale/position keep the head in frame. The clip sits under the chest
 * and above the hips.
 */
export const MODEL_CONFIG = {
  scale: 13,
  position: [0, -20.9, 0],

  scaleMobile: 9.0,
  positionMobile: [0, -15.15, 0],

  rotation: [0, 0, 0],

  /** Local Y on the animated mesh: under the chest, safely above the hips. */
  clipLocalY: 1.27,
} as const;
