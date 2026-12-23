"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

export default function ScrollProgress() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    restDelta: 0.001,
  });

  if (reduceMotion) return null;

  return (
    <motion.div
      aria-hidden
      className="scroll-progress pointer-events-none fixed left-0 right-0 top-0 z-[110] h-[1.5px] origin-left bg-[#D4AF37]"
      style={{ scaleX }}
    />
  );
}
