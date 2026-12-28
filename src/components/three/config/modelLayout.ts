import { MODEL_CONFIG } from "./modelSettings";

/** Matches CAMERA_CONFIG: z = 18, fov = 30. */
const VISIBLE_HEIGHT = 2 * 18 * Math.tan((30 * Math.PI) / 180 / 2);

/** Shoulder half-width of Standing.fbx in local units (upper body crop). */
const SHOULDER_HALF_LOCAL = 0.2855;

const HERO_GAP_PX = 32;
const HERO_TEXT_FR = 1.15;
const HERO_BUST_FR = 0.85;

function rem(value: number) {
  return value * 16;
}

/** Keep in sync with --content-max / --page-gutter in globals.css. */
function getContentTokens(width: number) {
  if (width < 768) return { max: Number.POSITIVE_INFINITY, gutter: rem(1) };
  if (width < 1280) return { max: rem(72), gutter: rem(2) };
  if (width < 1800) return { max: rem(80), gutter: rem(2.5) };
  if (width < 2400) return { max: rem(96), gutter: rem(3.5) };
  if (width < 3200) return { max: rem(112), gutter: rem(4.5) };
  if (width < 3840) return { max: rem(128), gutter: rem(5.5) };
  return { max: rem(140), gutter: rem(6.5) };
}

function pixelToWorldX(pixelX: number, width: number, height: number) {
  return ((pixelX - width / 2) * VISIBLE_HEIGHT) / Math.max(height, 1);
}

/**
 * Rest X so the bust sits in the hero's right column on md+ screens.
 * Uses viewport height because camera width depends on aspect ratio.
 */
export function getModelBaseX(width: number, height: number = width) {
  if (width < 1024) return 0;

  const safeHeight = Math.max(height, 1);
  const { max, gutter } = getContentTokens(width);
  const shellW = Math.min(width, max);
  const shellLeft = (width - shellW) / 2;
  const innerLeft = shellLeft + gutter;
  const innerW = Math.max(shellW - gutter * 2, 1);
  const track = Math.max(innerW - HERO_GAP_PX, 1);
  const frac = HERO_TEXT_FR + HERO_BUST_FR;
  const textRight = innerLeft + (track * HERO_TEXT_FR) / frac;
  const columnCenter =
    textRight + HERO_GAP_PX + (track * HERO_BUST_FR) / frac / 2;

  const halfPx =
    SHOULDER_HALF_LOCAL *
    MODEL_CONFIG.scale *
    (safeHeight / VISIBLE_HEIGHT);
  const clearance = width < 1280 ? 16 : 28;
  const minCenter = textRight + clearance + halfPx;
  const maxCenter = width - 12 - halfPx * 0.42;
  const targetCenter = Math.min(
    Math.max(columnCenter, minCenter),
    Math.max(minCenter, maxCenter)
  );

  return pixelToWorldX(targetCenter, width, safeHeight);
}

/**
 * Rest Y. Phones and tablets lift the bust so the head sits near the top,
 * like desktop. Phones clip under the chest so the lower back and hips stay
 * hidden. Short screens stay a little lower so the crop remains under the fold.
 */
export function getModelBaseY(width: number, height: number = width) {
  if (width < 768) {
    if (height < 700) return 1.08;
    if (height < 800) return 1.28;
    return 1.52;
  }
  // Tablet uses the desktop mesh pose; lift it so the head is not sunk.
  if (width < 1024) {
    if (height < 800) return -1.05;
    return -0.72;
  }
  if (width >= 1800) return 0.28;
  return 0.18;
}

export function getModelSwayX(width: number) {
  return width < 1024 ? 0.22 : 0.85;
}

export function getModelSwayY(width: number) {
  return width < 1024 ? 0.28 : 0.7;
}
