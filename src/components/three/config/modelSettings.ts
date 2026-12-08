/**
 * Stable hero framing — right side, readable with hero copy.
 * (Restored after accidental center/scale thrash.)
 */
export const MODEL_CONFIG = {
  scale: 11,
  position: [2.6, -8.5, 0] as [number, number, number],

  scaleMobile: 7.2,
  positionMobile: [0.1, -5.7, 0] as [number, number, number],

  rotation: [0, 0.15, 0] as [number, number, number],
} as const;
