"use client";

import { useGLTF } from "@react-three/drei";
import { useRef, useEffect, useState, useLayoutEffect } from "react";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { MODEL_CONFIG } from "./config/modelSettings";
import { useModelAnimation } from "./hooks/useModelAnimation";
import { useModelIdle } from "./hooks/useModelIdle";
import { useModelScroll } from "./hooks/useModelScroll";
import { MODEL_URL } from "./preloadModel";

/** Chemise noire inchangée + corps rouge bordeaux marron. */
const SHIRT_BLACK = new THREE.Color("#0A0908");
const BODY_BURGUNDY = new THREE.Color("#5C1E2A");

function tintBodyAndShirt(mat: THREE.MeshStandardMaterial) {
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uShirtBlack = { value: SHIRT_BLACK };
    shader.uniforms.uBodyBurgundy = { value: BODY_BURGUNDY };
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        /* glsl */ `
        #include <common>
        uniform vec3 uShirtBlack;
        uniform vec3 uBodyBurgundy;
        `
      )
      .replace(
        "#include <map_fragment>",
        /* glsl */ `
        #include <map_fragment>
        {
          float lum = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
          float chroma = max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b))
            - min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b));

          // Chemise : tissu clair OU col gris (basse chroma) — soft pour éviter le jagged
          float shirtMask = smoothstep(0.36, 0.64, lum);
          float collarFabric = (1.0 - smoothstep(0.06, 0.2, chroma))
            * smoothstep(0.14, 0.52, lum);
          shirtMask = clamp(max(shirtMask, collarFabric * 0.95), 0.0, 1.0);

          // Corps / tête : tout le reste → rouge bordeaux marron
          float bodyMask = 1.0 - shirtMask;
          vec3 body = uBodyBurgundy * (0.5 + lum * 0.95);

          diffuseColor.rgb = mix(diffuseColor.rgb, body, bodyMask * 0.94);
          diffuseColor.rgb = mix(diffuseColor.rgb, uShirtBlack, shirtMask * 0.97);
        }
        `
      );
  };
  mat.customProgramCacheKey = () => "body-burgundy-shirt-black-v2";
}

function hardenCollarGeometry(mesh: THREE.Mesh) {
  const geom = mesh.geometry;
  if (!geom?.attributes?.position) return;

  try {
    // Weld micro-gaps at the Meshy neck/collar seam
    const merged = mergeVertices(geom, 1e-4);
    merged.computeVertexNormals();
    mesh.geometry = merged;
  } catch {
    /* keep original geometry if merge fails */
  }
}

function prepareMaterials(root: THREE.Object3D) {
  root.traverse((child: THREE.Object3D) => {
    if (!(child as THREE.Mesh).isMesh) return;
    const mesh = child as THREE.Mesh;
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    mesh.frustumCulled = false;

    hardenCollarGeometry(mesh);

    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const mat of mats) {
      if (!mat || !("color" in mat)) continue;
      const std = mat as THREE.MeshStandardMaterial;

      std.metalness = Math.min(std.metalness ?? 1, 0.08);
      std.roughness = Math.max(std.roughness ?? 1, 0.6);
      std.envMapIntensity = 0.55;
      // DoubleSide fills the Meshy collar hole that FrontSide left open
      std.side = THREE.DoubleSide;
      std.polygonOffset = true;
      std.polygonOffsetFactor = -1;
      std.polygonOffsetUnits = -1;
      std.depthWrite = true;

      tintBodyAndShirt(std);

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
