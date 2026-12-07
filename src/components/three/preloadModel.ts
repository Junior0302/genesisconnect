import * as THREE from "three";

const MODEL_URL = "/model/Meshy_AI_Crimson_Luxe.glb";
/** Known size when CDN omits Content-Length (common on Vercel). */
const MODEL_BYTES_FALLBACK = 72_027_428;

let inflight: Promise<void> | null = null;

/**
 * Download the hero GLB with real byte progress and seed THREE.Cache
 * so useGLTF / FileLoader reuse the same buffer (no second fetch).
 */
export function preloadModelWithProgress(
  onProgress: (pct: number) => void
): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();

  THREE.Cache.enabled = true;
  if (THREE.Cache.get(MODEL_URL)) {
    onProgress(94);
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
      // Leave headroom for parse + first paint (Model → 100)
      const pct = Math.min(92, Math.round((event.loaded / total) * 92));
      onProgress(pct);
    };

    xhr.onload = () => {
      if (xhr.status < 200 || xhr.status >= 300) {
        inflight = null;
        reject(new Error(`GLB HTTP ${xhr.status}`));
        return;
      }
      THREE.Cache.add(MODEL_URL, xhr.response);
      onProgress(94);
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
