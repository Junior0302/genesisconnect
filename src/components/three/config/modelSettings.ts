/**
 * Hero bust — large & centered on desktop; right-biased under 1024 so title stays clear.
 */
export const MODEL_CONFIG = {
  scale: 13.2,
  position: [0.15, -9.35, 0] as [number, number, number],

  scaleTablet: 10.4,
  positionTablet: [2.55, -9.7, 0] as [number, number, number],

  scaleMobile: 8.0,
  positionMobile: [0.2, -6.55, 0] as [number, number, number],

  rotation: [0, 0.12, 0] as [number, number, number],
} as const;
