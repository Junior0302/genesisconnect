"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useTransition } from "@/context/TransitionContext";

function isFinePointer() {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(pointer: fine)").matches &&
    window.matchMedia("(hover: hover)").matches
  );
}

function isClickableTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return Boolean(
    target.closest(
      "a, button, input, textarea, select, summary, [role='button'], .cursor-pointer"
    )
  );
}

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const hoveringRef = useRef(false);
  const [enabled, setEnabled] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);
  const { currentState } = useTransition();
  const introBlocking =
    currentState === "LOADING_ASSETS" || currentState === "INTRO_TEXT";

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const hover = window.matchMedia("(hover: hover)");
    const sync = () => setEnabled(isFinePointer());
    sync();
    fine.addEventListener("change", sync);
    hover.addEventListener("change", sync);
    return () => {
      fine.removeEventListener("change", sync);
      hover.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (enabled && !introBlocking) {
      root.dataset.customCursor = "on";
    } else {
      delete root.dataset.customCursor;
    }
    return () => {
      delete root.dataset.customCursor;
    };
  }, [enabled, introBlocking]);

  useGSAP(() => {
    const cursor = cursorRef.current;
    if (!cursor || !enabled || introBlocking) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    gsap.set(cursor, {
      xPercent: -50,
      yPercent: -50,
      opacity: hasMoved ? 1 : 0,
    });

    const moveCursor = (event: MouseEvent) => {
      if (!hasMoved) {
        gsap.to(cursor, { opacity: 1, duration: reduceMotion ? 0 : 0.35 });
        setHasMoved(true);
      }

      gsap.to(cursor, {
        x: event.clientX,
        y: event.clientY,
        duration: reduceMotion ? 0 : 0.16,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    window.addEventListener("mousemove", moveCursor);
    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, [enabled, hasMoved, introBlocking]);

  useEffect(() => {
    if (!enabled || introBlocking) return;

    const handlePointer = (event: MouseEvent) => {
      const cursor = cursorRef.current;
      if (!cursor) return;
      const hovering = isClickableTarget(event.target);
      if (hovering === hoveringRef.current) return;
      hoveringRef.current = hovering;
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      gsap.to(cursor, {
        scale: hovering ? 2.4 : 1,
        opacity: hovering ? 0.55 : 1,
        duration: reduceMotion ? 0 : 0.28,
        ease: "power2.out",
      });
    };

    window.addEventListener("mouseover", handlePointer);
    return () => {
      window.removeEventListener("mouseover", handlePointer);
    };
  }, [enabled, introBlocking]);

  if (!enabled || introBlocking) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[11000] h-3 w-3 rounded-full bg-[#FAF9F6] mix-blend-difference"
    />
  );
}
