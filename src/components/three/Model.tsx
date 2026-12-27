"use client";

import { useFBX } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useEffect, useState, useMemo } from "react";
import * as THREE from "three";
import { createPremiumMaterial } from "./config/materials";
import { MODEL_CONFIG } from "./config/modelSettings";
import { useModelAnimation } from "./hooks/useModelAnimation";
import { useModelScroll } from "./hooks/useModelScroll";
import { MODEL_URL } from "./preloadModel";

import { ThreeElements } from "@react-three/fiber";

export default function Model(props: ThreeElements["group"]) {
  const fbx = useFBX(MODEL_URL);
  const ref = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Object3D>(fbx);
  const clipPlane = useMemo(
    () => new THREE.Plane(new THREE.Vector3(0, 1, 0), 0),
    []
  );
  const clipLocal = useMemo(() => new THREE.Vector3(), []);
  const clipWorld = useMemo(() => new THREE.Vector3(), []);

  const [scale, setScale] = useState<number>(MODEL_CONFIG.scale);
  const [position, setPosition] = useState<[number, number, number]>(() => [
    ...MODEL_CONFIG.position,
  ] as [number, number, number]);

  useEffect(() => {
    meshRef.current = fbx;
  }, [fbx]);

  useEffect(() => {
    const handleResize = () => {
      const isMobile = window.innerWidth < 768;

      setScale(isMobile ? MODEL_CONFIG.scaleMobile : MODEL_CONFIG.scale);
      const nextPosition = isMobile
        ? MODEL_CONFIG.positionMobile
        : MODEL_CONFIG.position;
      setPosition([...nextPosition] as [number, number, number]);

      const material = createPremiumMaterial(isMobile, [clipPlane]);
      if (typeof fbx.traverse !== "function") return;
      fbx.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          mesh.material = material;
          mesh.frustumCulled = false;
        }
      });
    };

    handleResize();

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [clipPlane, fbx]);

  useModelAnimation(fbx.animations, ref);
  useModelScroll(ref);

  useFrame(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const isMobile = window.innerWidth < 768;
    const chest = mesh.getObjectByName("mixamorigSpine1");
    const waist = mesh.getObjectByName("mixamorigSpine");
    if (isMobile && chest && waist) {
      chest.getWorldPosition(clipWorld);
      waist.getWorldPosition(clipLocal);
      // Phones lift the bust, so a waist clip would show the lower back and hips.
      // Stop under the chest and keep the head in frame.
      clipWorld.lerp(clipLocal, 0.18);
    } else if (waist) {
      // Show the full torso down to the waist, and hide the hips.
      waist.getWorldPosition(clipWorld);
    } else {
      clipLocal.set(
        0,
        isMobile ? MODEL_CONFIG.clipLocalYMobile : MODEL_CONFIG.clipLocalY,
        0
      );
      mesh.localToWorld(clipWorld.copy(clipLocal));
    }
    clipPlane.normal.set(0, 1, 0);
    clipPlane.constant = -clipWorld.y;
  });

  return (
    <group ref={ref} {...props} dispose={null}>
      <primitive object={fbx} scale={scale} position={position} />
    </group>
  );
}
