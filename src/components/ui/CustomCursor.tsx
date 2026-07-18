"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useTransition } from "@/context/TransitionContext";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);
  const { currentState } = useTransition();

  const isIntroHidden =
    currentState === "LOADING_ASSETS" || currentState === "INTRO_TEXT";

  const canUseCustomCursor = useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  }, []);

  const isActive = canUseCustomCursor && !isIntroHidden;
  // Never hide the system cursor until the custom one has actually moved into view.
  const hidesSystemCursor = isActive && hasMoved;

  useEffect(() => {
    if (hidesSystemCursor) {
      document.body.setAttribute("data-custom-cursor", "true");
    } else {
      document.body.removeAttribute("data-custom-cursor");
    }
    return () => {
      document.body.removeAttribute("data-custom-cursor");
    };
  }, [hidesSystemCursor]);

  useGSAP(() => {
    const cursor = cursorRef.current;
    if (!cursor || !isActive) return;

    gsap.set(cursor, {
      xPercent: -50,
      yPercent: -50,
      opacity: hasMoved ? 1 : 0,
    });

    const moveCursor = (e: MouseEvent) => {
      if (!hasMoved) {
        gsap.set(cursor, { x: e.clientX, y: e.clientY, opacity: 1 });
        setHasMoved(true);
        return;
      }

      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.15,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", moveCursor);
    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, [hasMoved, isActive]);

  useEffect(() => {
    if (!isActive) return;

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isClickable = Boolean(
        target.closest("a, button, input, textarea, [role='button'], .cursor-pointer")
      );
      setIsHovering(isClickable);
    };

    window.addEventListener("mouseover", handleMouseOver);
    return () => {
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [isActive]);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || !isActive || !hasMoved) return;

    gsap.to(cursor, {
      scale: isHovering ? 2.5 : 1,
      opacity: isHovering ? 0.5 : 1,
      duration: 0.3,
      ease: "power2.out",
    });
  }, [isHovering, isActive, hasMoved]);

  if (!isActive) return null;

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 z-[13000] h-3 w-3 rounded-full bg-[#FAF9F6] pointer-events-none mix-blend-difference"
      aria-hidden
    />
  );
}
