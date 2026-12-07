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

/** Warm brown shirt + brown skin remaps for the Meshy albedo. */
const SHIRT_BROWN = new THREE.Color("#5C3826");
const SKIN_BROWN = new THREE.Color("#8B5A3C");

function tintBrownBody(mat: THREE.MeshStandardMaterial) {
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uShirtBrown = { value: SHIRT_BROWN };
    shader.uniforms.uSkinBrown = { value: SKIN_BROWN };
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "void main() {",
        /* glsl */ `
        uniform vec3 uShirtBrown;
        uniform vec3 uSkinBrown;
        void main() {
        `
      )
      .replace(
        "#include <map_fragment>",
        /* glsl */ `
        #include <map_fragment>
        {
          float lum = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
          float redBias = diffuseColor.r - max(diffuseColor.g, diffuseColor.b);

          // Bright fabric → marron chemise
          float shirtMask = smoothstep(0.32, 0.58, lum);
          // Darker / redder head → peau marron
          float skinMask = (1.0 - smoothstep(0.18, 0.52, lum)) * smoothstep(-0.05, 0.18, redBias);
          skinMask = max(skinMask, (1.0 - shirtMask) * 0.85);

          vec3 shirt = uShirtBrown * (0.42 + lum * 0.7);
          vec3 skin = uSkinBrown * (0.55 + lum * 1.05);

          diffuseColor.rgb = mix(diffuseColor.rgb, skin, clamp(skinMask, 0.0, 1.0) * 0.94);
          diffuseColor.rgb = mix(diffuseColor.rgb, shirt, shirtMask * 0.96);
        }
        `
      );
  };
  mat.customProgramCacheKey = () => "crimson-brown-shirt-skin-v1";
}

function prepareMaterials(root: THREE.Object3D) {
  root.traverse((child: THREE.Object3D) => {
    if (!(child as THREE.Mesh).isMesh) return;
    const mesh = child as THREE.Mesh;
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    mesh.frustumCulled = false;

    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const mat of mats) {
      if (!mat || !("color" in mat)) continue;
      const std = mat as THREE.MeshStandardMaterial;

      // Kill chrome look so brown skin reads as skin, not metal
      std.metalness = Math.min(std.metalness ?? 1, 0.08);
      std.roughness = Math.max(std.roughness ?? 1, 0.58);
      std.envMapIntensity = 0.55;
      std.side = THREE.FrontSide;

      tintBrownBody(std);

      if (std.map) {
        std.map.colorSpace = THREE.SRGBColorSpace;
        std.map.needsUpdate = true;
      }
      std.needsUpdate = true;
    }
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
      const isMobile = window.innerWidth < 768;
      setScale(isMobile ? MODEL_CONFIG.scaleMobile : MODEL_CONFIG.scale);
      const nextPosition = isMobile
        ? MODEL_CONFIG.positionMobile
        : MODEL_CONFIG.position;
      setPosition([...nextPosition] as [number, number, number]);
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
