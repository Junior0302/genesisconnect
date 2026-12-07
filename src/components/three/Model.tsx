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

/** Chemise marron sombre / quasi noir + peau marron (même material Meshy). */
const SHIRT_DARK = new THREE.Color("#14100D");
const SKIN_BROWN = new THREE.Color("#5A3A28");

function forceBrownBody(mat: THREE.MeshStandardMaterial) {
  mat.color.copy(SHIRT_DARK);
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uShirtDark = { value: SHIRT_DARK };
    shader.uniforms.uSkinBrown = { value: SKIN_BROWN };
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        /* glsl */ `
        #include <common>
        uniform vec3 uShirtDark;
        uniform vec3 uSkinBrown;
        `
      )
      .replace(
        "#include <map_fragment>",
        /* glsl */ `
        #include <map_fragment>
        {
          float lum = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
          // Bright fabric → chemise sombre ; darker head → peau marron
          float shirtMask = smoothstep(0.28, 0.55, lum);
          float skinMask = 1.0 - smoothstep(0.12, 0.48, lum);

          vec3 shirt = uShirtDark * (0.7 + lum * 0.45);
          vec3 skin = uSkinBrown * (0.55 + lum * 0.95);

          diffuseColor.rgb = mix(diffuseColor.rgb, skin, skinMask * 0.92);
          diffuseColor.rgb = mix(diffuseColor.rgb, shirt, shirtMask * 0.97);
        }
        `
      );
  };
  mat.customProgramCacheKey = () => "shirt-dark-skin-brown-v3";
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

      std.metalness = 0.03;
      std.roughness = 0.74;
      std.envMapIntensity = 0.35;
      std.side = THREE.FrontSide;
      forceBrownBody(std);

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
