import * as THREE from "three";

const MODEL_URL = "/model/Meshy_AI_Crimson_Luxe.glb";
/** Approx size of optimized GLB (CDN often omits Content-Length). */
const MODEL_BYTES_FALLBACK = 9_086_340;

let inflight: Promise<void> | null = null;

/**
 * Background download of the hero GLB into THREE.Cache.
 * Intro no longer waits on this — call for warm cache only.
 */
export function preloadModelWithProgress(
  onProgress: (pct: number) => void
): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();

  THREE.Cache.enabled = true;
  if (THREE.Cache.get(MODEL_URL)) {
    onProgress(100);
    return Promise.resolve();
  }

  if (inflight) return inflight;

  inflight = new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", MODEL_URL, true);
    xhr.responseType = "arraybuffer";

    xhr.onprogress = (event) => {
      const total = event.lengthComputable
        ? event.total
        : MODEL_BYTES_FALLBACK;
      if (!total) return;
      onProgress(Math.min(99, Math.round((event.loaded / total) * 100)));
    };

    xhr.onload = () => {
      if (xhr.status < 200 || xhr.status >= 300) {
        inflight = null;
        reject(new Error(`GLB HTTP ${xhr.status}`));
        return;
      }
      THREE.Cache.add(MODEL_URL, xhr.response);
      onProgress(100);
      resolve();
    };

    xhr.onerror = () => {
      inflight = null;
      reject(new Error("GLB network error"));
    };

    xhr.send();
  });

  return inflight;
}

export { MODEL_URL };
