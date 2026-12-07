"use client";

import { useEffect, useRef, ReactNode } from "react";
import gsap from "gsap";

interface InkRevealProps {
  onComplete: () => void;
  reveal: boolean;
  children?: ReactNode;
}

export default function InkReveal({ onComplete, reveal, children }: InkRevealProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);

  useEffect(() => {
    if (curtainRef.current) {
      gsap.set(curtainRef.current, {
        scaleY: 1,
        transformOrigin: "top center",
      });
    }
  }, []);

  useEffect(() => {
    if (!reveal || completedRef.current) return;

    const duration = 1.75;
    const smallPath =
      "M -44,-50 C -52.71,28.52 15.86,8.186 184,14.69 383.3,22.39 462.5,12.58 638,14 835.5,15.6 987,6.4 1194,13.86 1661,30.68 1652,-36.74 1582,-140.1 1512,-243.5 15.88,-589.5 -44,-50 Z";
    const bigPath =
      "M -600,-50 C -500,400 -200,1800 200,1800 500,1800 600,1400 800,1400 1000,1400 1200,1900 1500,1900 2000,1900 2200,500 2000,-100 1800,-600 0,-600 -600,-50 Z";

    const finish = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      onComplete();
    };

    const tl = gsap.timeline({ onComplete: finish });

    // 1. Contenu s'efface doucement
    if (contentRef.current) {
      const elements = contentRef.current.querySelectorAll(".intro-element");
      if (elements.length > 0) {
        tl.to(
          elements,
          {
            y: -22,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: "power2.inOut",
          },
          0
        );
      } else {
        tl.to(
          contentRef.current,
          { opacity: 0, duration: 0.4, ease: "power2.inOut" },
          0
        );
      }
    }

    // 2. Rideau encre : morph SVG + léger lift
    if (pathRef.current) {
      pathRef.current.setAttribute("d", bigPath);
      tl.to(
        pathRef.current,
        {
          attr: { d: smallPath },
          duration,
          ease: "power1.inOut",
        },
        0.35
      );
    }

    if (curtainRef.current) {
      tl.to(
        curtainRef.current,
        {
          yPercent: -8,
          duration: duration * 0.85,
          ease: "sine.inOut",
        },
        0.35
      );
    }

    // 3. Fond du rideau s'ouvre pour laisser voir le site
    if (rootRef.current) {
      tl.to(
        rootRef.current,
        {
          backgroundColor: "rgba(42,28,21,0)",
          duration: duration * 0.55,
          ease: "power1.inOut",
        },
        0.55
      );
    }

    return () => {
      tl.kill();
    };
  }, [reveal, onComplete]);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-50 h-full w-full overflow-hidden"
      style={{ backgroundColor: "#2A1C15" }}
    >
      <div
        ref={curtainRef}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full will-change-transform"
        style={{ transformOrigin: "top center" }}
      >
        <svg
          className="block h-full w-full"
          viewBox="0 0 1440 800"
          preserveAspectRatio="none"
        >
          <path
            ref={pathRef}
            d="M -600,-50 C -500,400 -200,1800 200,1800 500,1800 600,1400 800,1400 1000,1400 1200,1900 1500,1900 2000,1900 2200,500 2000,-100 1800,-600 0,-600 -600,-50 Z"
            fill="#F4EFE8"
          />
        </svg>
      </div>
      <div ref={contentRef} className="relative z-10 h-full w-full">
        {children}
      </div>
    </div>
  );
}
