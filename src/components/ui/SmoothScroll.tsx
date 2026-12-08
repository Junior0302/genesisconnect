"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setScrollSnapshot } from "@/components/three/scrollBus";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    try {
      if ("scrollRestoration" in history) {
        history.scrollRestoration = "manual";
      }
    } catch {
      /* ignore */
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.4,
      autoRaf: false,
    });

    (
      window as Window & {
        __lenis?: Lenis;
      }
    ).__lenis = lenis;

    // Boot at the top — never mid-page after load / intro
    lenis.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);

    const publishScroll = () => {
      const limit = Math.max(lenis.limit || 1, 1);
      setScrollSnapshot({
        scroll: lenis.scroll,
        limit,
        progress: lenis.progress,
      });
      ScrollTrigger.update();
    };

    lenis.on("scroll", publishScroll);
    publishScroll();

    let wasPending =
      document.documentElement.dataset.intro !== "ready";

    const syncIntroLock = () => {
      const pending = document.documentElement.dataset.intro === "pending";
      if (pending) {
        wasPending = true;
        lenis.stop();
        lenis.scrollTo(0, { immediate: true });
        window.scrollTo(0, 0);
        return;
      }

      // Only snap to top when leaving the intro — not on later attribute noise
      if (wasPending) {
        wasPending = false;
        lenis.start();
        const pinToTop = () => {
          lenis.scrollTo(0, { immediate: true });
          window.scrollTo(0, 0);
          document.documentElement.scrollTop = 0;
          document.body.scrollTop = 0;
        };
        pinToTop();
        // ScrollTrigger.refresh can shove the page to a pin/footer — re-pin after
        requestAnimationFrame(() => {
          ScrollTrigger.refresh();
          pinToTop();
          requestAnimationFrame(pinToTop);
          window.setTimeout(pinToTop, 50);
          window.setTimeout(pinToTop, 200);
        });
        return;
      }

      lenis.start();
    };

    syncIntroLock();
    const introObserver = new MutationObserver(syncIntroLock);
    introObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-intro"],
    });

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      introObserver.disconnect();
      gsap.ticker.remove(onTick);
      const w = window as Window & {
        __lenis?: Lenis;
      };
      if (w.__lenis === lenis) delete w.__lenis;
      lenis.destroy();
    };
  }, []);

  return null;
}
