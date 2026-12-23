"use client";

import { useEffect, useState } from "react";

export function useIntroReady() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sync = () => {
      setReady(document.documentElement.dataset.intro === "ready");
    };

    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-intro"],
    });

    return () => observer.disconnect();
  }, []);

  return ready;
}
