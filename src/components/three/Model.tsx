"use client";

import { useGLTF } from "@react-three/drei";
import { useRef, useEffect, useState, useMemo } from "react";
import * as THREE from "three";
import { MODEL_CONFIG } from "./config/modelSettings";
import { useModelAnimation } from "./hooks/useModelAnimation";
import { useModelIdle } from "./hooks/useModelIdle";
import { useModelScroll } from "./hooks/useModelScroll";
import { useTransition } from "@/context/TransitionContext";

import { ThreeElements } from "@react-three/fiber";

const MODEL_URL = "/model/Meshy_AI_Crimson_Luxe.glb";

/** Cloth tint for bright albedo (shirt) — black test. */
const SHIRT_TINT = new THREE.Color("#0A0A0A");

/**
 * Remap bright albedo pixels (white shirt) toward a warm dark cloth.
 * Dark chrome / skin stay mostly intact (multiplicative + luminance mask).
 */
function tintBrightFabric(mat: THREE.Material) {
  const std = mat as THREE.MeshStandardMaterial;
  if (!("color" in std)) return;

  // Base multiply: pulls the whole albedo warmer/darker (safe even if shader fails)
  std.color.multiply(SHIRT_TINT);

  std.onBeforeCompile = (shader) => {
    shader.uniforms.uShirtTint = { value: SHIRT_TINT };
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "void main() {",
        /* glsl */ `
        uniform vec3 uShirtTint;
        void main() {
        `
      )
      .replace(
        "#include <map_fragment>",
        /* glsl */ `
        #include <map_fragment>
        {
          float fabricLum = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
          float shirtMask = smoothstep(0.32, 0.62, fabricLum);
          diffuseColor.rgb = mix(diffuseColor.rgb, uShirtTint, shirtMask);
        }
        `
      )
      // Fallback if map_fragment chunk name differs: also after color_fragment
      .replace(
        "#include <color_fragment>",
        /* glsl */ `
        #include <color_fragment>
        #ifndef CRIMSON_SHIRT_DONE
        #define CRIMSON_SHIRT_DONE
        {
          float fabricLum2 = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
          float shirtMask2 = smoothstep(0.38, 0.7, fabricLum2);
          diffuseColor.rgb = mix(diffuseColor.rgb, uShirtTint, shirtMask2 * 0.85);
        }
        #endif
        `
      );
  };
  std.customProgramCacheKey = () => "crimson-shirt-tint-black-v1";
  std.needsUpdate = true;
}

export default function Model(props: ThreeElements["group"]) {
  const { scene, animations } = useGLTF(MODEL_URL);
  const { setAssetsLoaded, setLoadProgress } = useTransition();
  const scrollRef = useRef<THREE.Group>(null);
  const idleRef = useRef<THREE.Group>(null);

  // Model parsed — wait 2 frames so the first paint exists before dismissing loader
  useEffect(() => {
    let cancelled = false;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        if (cancelled) return;
        setLoadProgress(100);
        setAssetsLoaded(true);
      });
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [setAssetsLoaded, setLoadProgress]);

  const cloned = useMemo(() => {
    const root = scene.clone(true);
    root.traverse((child: THREE.Object3D) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.frustumCulled = false;

        const sourceMaterials = Array.isArray(mesh.material)
          ? mesh.material
          : [mesh.material];

        const nextMaterials = sourceMaterials.map((mat) => {
          if (!mat) return mat;
          const clonedMat = mat.clone();
          clonedMat.side = THREE.FrontSide;
          if ("envMapIntensity" in clonedMat) {
            (clonedMat as THREE.MeshStandardMaterial).envMapIntensity = 1.05;
          }
          if ("roughness" in clonedMat) {
            const std = clonedMat as THREE.MeshStandardMaterial;
            std.roughness = Math.min(std.roughness ?? 0.8, 0.88);
          }
          tintBrightFabric(clonedMat);
          clonedMat.needsUpdate = true;
          return clonedMat;
        });

        mesh.material =
          nextMaterials.length === 1 ? nextMaterials[0] : nextMaterials;
      }
    });
    return root;
  }, [scene]);

  const [scale, setScale] = useState<number>(MODEL_CONFIG.scale);
  const [position, setPosition] = useState<[number, number, number]>(() => [
    ...MODEL_CONFIG.position,
  ] as [number, number, number]);

  useEffect(() => {
    const handleResize = () => {
      const isMobile = window.innerWidth < 768;
      setScale(isMobile ? MODEL_CONFIG.scaleMobile : MODEL_CONFIG.scale);
      const nextPosition = isMobile
        ? MODEL_CONFIG.positionMobile
        : MODEL_CONFIG.position;
      setPosition([...nextPosition] as [number, number, number]);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useModelAnimation(animations, scrollRef);
  useModelScroll(scrollRef);
  useModelIdle(idleRef);

  return (
    <group ref={scrollRef} {...props} dispose={null}>
      <group ref={idleRef}>
        <primitive object={cloned} scale={scale} position={position} />
      </group>
    </group>
  );
}

useGLTF.preload(MODEL_URL);
