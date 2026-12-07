/**
 * Hero bust framing — lower + right so content stays readable.
 */
export const MODEL_CONFIG = {
  scale: 10.2,
  // Lower in frame so the bust doesn't sit over the copy
  position: [3.15, -10.05, 0] as [number, number, number],

  scaleMobile: 6.4,
  positionMobile: [0.35, -6.85, 0] as [number, number, number],

  rotation: [0, 0.18, 0] as [number, number, number],
} as const;
