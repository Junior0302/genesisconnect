"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { useIntroReady } from "@/hooks/useIntroReady";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Template({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();
  const introReady = useIntroReady();
  const [entered, setEntered] = useState(false);

  if (reduceMotion) {
    return children;
  }

  return (
    <>
      {children}
      {!entered ? (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed -inset-4 z-[85] bg-[#2A1C15]"
          initial={{ opacity: 1, y: 10 }}
          animate={
            introReady ? { opacity: 0, y: -8 } : { opacity: 1, y: 10 }
          }
          transition={{ duration: 0.95, ease: EASE }}
          onAnimationComplete={() => {
            if (introReady) setEntered(true);
          }}
        />
      ) : null}
    </>
  );
}
