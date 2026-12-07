/**
 * Hero bust framing — lower + right so content stays readable.
 */
export const MODEL_CONFIG = {
  scale: 9.6,
  // Lower + right — aesthetic presence without covering the copy
  position: [3.35, -10.55, 0] as [number, number, number],

  scaleMobile: 6.0,
  positionMobile: [0.4, -7.15, 0] as [number, number, number],

  rotation: [0, 0.18, 0] as [number, number, number],
} as const;
