"use client";

import { useGLTF } from "@react-three/drei";
import { useRef, useEffect, useState, useMemo } from "react";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import * as THREE from "three";
import { MODEL_CONFIG } from "./config/modelSettings";
import { useModelAnimation } from "./hooks/useModelAnimation";
import { useModelIdle } from "./hooks/useModelIdle";
import { useModelScroll } from "./hooks/useModelScroll";
import { useTransition } from "@/context/TransitionContext";

const MODEL_URL = "/model/Meshy_AI_Crimson_Luxe.glb";

/** Soft cloth remap — avoid nuking the whole albedo to near-black. */
const SHIRT_TINT = new THREE.Color("#1A1210");

function prepareMaterial(mat: THREE.Material) {
  const std = mat as THREE.MeshStandardMaterial;
  if (!("color" in std)) return;

  // Meshy export is fully metallic — force readable diffuse under local lights
  if ("metalness" in std) {
    std.metalness = Math.min(std.metalness ?? 1, 0.28);
  }
  if ("roughness" in std) {
    std.roughness = Math.max(std.roughness ?? 1, 0.42);
  }
  if ("envMapIntensity" in std) {
    std.envMapIntensity = 0.9;
  }

  std.side = THREE.DoubleSide;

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
          float shirtMask = smoothstep(0.4, 0.72, fabricLum);
          diffuseColor.rgb = mix(diffuseColor.rgb, uShirtTint, shirtMask * 0.7);
        }
        `
      );
  };
  std.customProgramCacheKey = () => "crimson-shirt-tint-v2";
  std.needsUpdate = true;
}

export default function Model(props: ThreeElements["group"]) {
  const { scene, animations } = useGLTF(MODEL_URL);
  const { setAssetsLoaded, setLoadProgress } = useTransition();
  const scrollRef = useRef<THREE.Group>(null);
  const idleRef = useRef<THREE.Group>(null);
  const paintedRef = useRef(false);

  const cloned = useMemo(() => {
    const root = scene.clone(true);
    root.traverse((child: THREE.Object3D) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        // 810k tris — shadow maps would stall many GPUs
        mesh.castShadow = false;
        mesh.receiveShadow = false;
        mesh.frustumCulled = false;

        const sourceMaterials = Array.isArray(mesh.material)
          ? mesh.material
          : [mesh.material];

        const nextMaterials = sourceMaterials.map((mat) => {
          if (!mat) return mat;
          const clonedMat = mat.clone();
          prepareMaterial(clonedMat);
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

  // Confirm readiness only after the mesh has actually entered the render loop
  useFrame(() => {
    if (paintedRef.current) return;
    paintedRef.current = true;
    setLoadProgress(100);
    setAssetsLoaded(true);
  });

  useModelAnimation(animations, scrollRef);
  useModelScroll(scrollRef);
  useModelIdle(idleRef);

  return (
    <group ref={scrollRef} {...props} dispose={null}>
      <group ref={idleRef}>
        <primitive
          object={cloned}
          scale={scale}
          position={position}
          rotation={rotation}
        />
      </group>
    </group>
  );
}

useGLTF.preload(MODEL_URL);
