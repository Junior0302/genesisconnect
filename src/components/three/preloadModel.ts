import { useFBX } from "@react-three/drei";

const MODEL_URL = "/model/Standing.fbx";
/** Size of Standing.fbx (CDN often omits Content-Length). */
const MODEL_BYTES_FALLBACK = 2_630_064;

let inflight: Promise<void> | null = null;

/**
 * Background download of Standing.fbx, then warm the FBX loader cache.
 * Do not store the raw ArrayBuffer in THREE.Cache: FBXLoader expects a parsed Group.
 */
export function preloadModelWithProgress(
  onProgress: (pct: number) => void
): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();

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
        reject(new Error(`FBX HTTP ${xhr.status}`));
        return;
      }
      useFBX.preload(MODEL_URL);
      onProgress(100);
      resolve();
    };

    xhr.onerror = () => {
      inflight = null;
      reject(new Error("FBX network error"));
    };

    xhr.send();
  });

  return inflight;
}

export { MODEL_URL };
