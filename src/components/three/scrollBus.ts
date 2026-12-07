/**
 * Shared scroll snapshot — Lenis writes, R3F reads in the same visual frame.
 */
export type ScrollSnapshot = {
  scroll: number;
  limit: number;
  progress: number;
};

let snapshot: ScrollSnapshot = { scroll: 0, limit: 1, progress: 0 };

export function setScrollSnapshot(next: ScrollSnapshot) {
  snapshot = next;
}

export function getScrollSnapshot(): ScrollSnapshot {
  if (typeof window === "undefined") return snapshot;

  const lenis = (
    window as Window & {
      __lenis?: { scroll: number; limit: number; progress: number };
    }
  ).__lenis;

  if (lenis) {
    const limit = Math.max(lenis.limit || snapshot.limit || 1, 1);
    const scroll = lenis.scroll ?? 0;
    const progress =
      typeof lenis.progress === "number"
        ? lenis.progress
        : Math.min(Math.max(scroll / limit, 0), 1);
    return { scroll, limit, progress };
  }

  const limit = Math.max(
    document.documentElement.scrollHeight - window.innerHeight,
    1
  );
  const scroll = window.scrollY || 0;
  return {
    scroll,
    limit,
    progress: Math.min(Math.max(scroll / limit, 0), 1),
  };
}
