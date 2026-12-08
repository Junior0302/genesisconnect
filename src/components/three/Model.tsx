"use client";

import { useGLTF } from "@react-three/drei";
import { useRef, useEffect, useState, useLayoutEffect } from "react";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import * as THREE from "three";
import { MODEL_CONFIG } from "./config/modelSettings";
import { useModelAnimation } from "./hooks/useModelAnimation";
import { useModelIdle } from "./hooks/useModelIdle";
import { useModelScroll } from "./hooks/useModelScroll";
import { MODEL_URL } from "./preloadModel";

const SKIN_R = 138;
const SKIN_G = 92;
const SKIN_B = 64;

/**
 * Bake shirt→black / head→brown into the albedo so lighting can't wash it out.
 */
function bakeShirtBlackMap(map: THREE.Texture): THREE.Texture {
  const img = map.image as
    | HTMLImageElement
    | HTMLCanvasElement
    | ImageBitmap
    | undefined;

  if (!img || !("width" in img) || !img.width || !img.height) {
    return map;
  }

  const canvas = document.createElement("canvas");
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return map;

  ctx.drawImage(img as CanvasImageSource, 0, 0);
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;

  // Soft shirt mask — hard skin/shirt cuts caused jagged collar artifacts
  const shirtMask = new Float32Array(canvas.width * canvas.height);
  for (let y = 0, p = 0; y < canvas.height; y++) {
    for (let x = 0; x < canvas.width; x++, p++) {
      const i = p * 4;
      const r = data[i] / 255;
      const g = data[i + 1] / 255;
      const b = data[i + 2] / 255;
      const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      const redBias = r - Math.max(g, b);

      // 0 = peau, 1 = chemise (smooth)
      let shirt = (lum - 0.18) / 0.38;
      if (shirt < 0) shirt = 0;
      else if (shirt > 1) shirt = 1;
      // Redder / darker head stays skin even if mid-luma (collar zone)
      if (redBias > 0.04 && lum < 0.4) shirt *= 0.15;
      else if (redBias > 0.02 && lum < 0.32) shirt *= 0.4;
      shirtMask[p] = shirt;
    }
  }

  // Blur mask 1px to erase collar stair-steps
  const blurred = new Float32Array(shirtMask.length);
  const w = canvas.width;
  const h = canvas.height;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let sum = 0;
      let count = 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
          sum += shirtMask[ny * w + nx];
          count++;
        }
      }
      blurred[y * w + x] = sum / count;
    }
  }

  for (let p = 0; p < blurred.length; p++) {
    const i = p * 4;
    const r = data[i] / 255;
    const g = data[i + 1] / 255;
    const b = data[i + 2] / 255;
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    const shirt = blurred[p];
    const skinShade = 0.55 + lum * 1.15;
    const skinR = Math.min(255, SKIN_R * skinShade);
    const skinG = Math.min(255, SKIN_G * skinShade);
    const skinB = Math.min(255, SKIN_B * skinShade);
    const fold = Math.min(18, lum * 22);
    data[i] = Math.round(skinR * (1 - shirt) + fold * shirt);
    data[i + 1] = Math.round(skinG * (1 - shirt) + fold * shirt);
    data[i + 2] = Math.round(skinB * (1 - shirt) + fold * shirt);
  }

  ctx.putImageData(imageData, 0, 0);

  const baked = new THREE.CanvasTexture(canvas);
  baked.colorSpace = THREE.SRGBColorSpace;
  baked.flipY = map.flipY;
  baked.wrapS = map.wrapS;
  baked.wrapT = map.wrapT;
  baked.magFilter = map.magFilter;
  baked.minFilter = map.minFilter;
  baked.needsUpdate = true;
  return baked;
}

function prepareMaterials(root: THREE.Object3D) {
  root.traverse((child: THREE.Object3D) => {
    if (!(child as THREE.Mesh).isMesh) return;
    const mesh = child as THREE.Mesh;
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    mesh.frustumCulled = false;

    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    const nextMats = mats.map((mat) => {
      if (!mat || !("color" in mat)) return mat;
      const std = (mat as THREE.MeshStandardMaterial).clone();

      // Keep white multiply so baked brown skin stays visible (black would crush it)
      std.color.set("#ffffff");
      std.metalness = 0;
      std.roughness = 0.86;
      std.envMapIntensity = 0.12;
      std.side = THREE.FrontSide;

      // Kill any leftover custom shaders from earlier attempts
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      delete (std as any).onBeforeCompile;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      delete (std as any).customProgramCacheKey;

      if (std.map) {
        std.map = bakeShirtBlackMap(std.map);
      }

      std.needsUpdate = true;
      return std;
    });

    mesh.material = Array.isArray(mesh.material) ? nextMats : nextMats[0];
  });
}

export default function Model(props: ThreeElements["group"]) {
  const { scene, animations } = useGLTF(MODEL_URL);
  const scrollRef = useRef<THREE.Group>(null);
  const idleRef = useRef<THREE.Group>(null);
  const preparedRef = useRef(false);
  const [ready, setReady] = useState(false);
  const framesRef = useRef(0);

  useLayoutEffect(() => {
    if (preparedRef.current) return;
    preparedRef.current = true;
    prepareMaterials(scene);
  }, [scene]);

  useFrame(() => {
    if (ready) return;
    framesRef.current += 1;
    if (framesRef.current >= 3) setReady(true);
  });

  const [scale, setScale] = useState<number>(MODEL_CONFIG.scale);
  const [position, setPosition] = useState<[number, number, number]>(() => [
    ...MODEL_CONFIG.position,
  ] as [number, number, number]);
  const [rotation, setRotation] = useState<[number, number, number]>(() => [
    ...MODEL_CONFIG.rotation,
  ] as [number, number, number]);

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      if (w < 768) {
        setScale(MODEL_CONFIG.scaleMobile);
        setPosition([...MODEL_CONFIG.positionMobile] as [number, number, number]);
      } else if (w < 1024) {
        setScale(MODEL_CONFIG.scaleTablet);
        setPosition([...MODEL_CONFIG.positionTablet] as [number, number, number]);
      } else {
        setScale(MODEL_CONFIG.scale);
        setPosition([...MODEL_CONFIG.position] as [number, number, number]);
      }
      setRotation([...MODEL_CONFIG.rotation] as [number, number, number]);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useModelAnimation(animations, scrollRef);
  useModelScroll(scrollRef);
  useModelIdle(idleRef);

  return (
    <group ref={scrollRef} {...props} dispose={null} visible={ready}>
      <group ref={idleRef}>
        <primitive
          object={scene}
          scale={scale}
          position={position}
          rotation={rotation}
        />
      </group>
    </group>
  );
}
