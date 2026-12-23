"use client";

import { motion, useReducedMotion } from "motion/react";

const EASE = [0.16, 1, 0.3, 1] as const;

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

export default function Reveal({
  children,
  className = "",
  delay = 0,
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const instant = reduceMotion === true;

  return (
    <motion.div
      className={className}
      initial={instant ? false : { opacity: 0, y: 28, filter: "blur(8px)" }}
      whileInView={
        instant ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }
      }
      animate={instant ? { opacity: 1, y: 0, filter: "none" } : undefined}
      viewport={{ once: true, amount: 0.18, margin: "0px 0px -8% 0px" }}
      transition={{
        duration: instant ? 0 : 0.95,
        delay: instant ? 0 : delay / 1000,
        ease: EASE,
      }}
    >
      {children}
    </motion.div>
  );
}
