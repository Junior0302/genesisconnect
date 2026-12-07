import { Suspense } from "react";
import { Environment } from "@react-three/drei";

function SoftEnvironment() {
  return <Environment preset="city" environmentIntensity={0.7} />;
}

export default function Lights() {
  return (
    <>
      {/* Diffuse fill — keeps the bust readable even without HDR */}
      <ambientLight intensity={0.9} />
      <hemisphereLight args={["#FFF5EB", "#2A1C15", 1.1]} />

      {/* Key */}
      <spotLight
        position={[5, 7, 14]}
        angle={0.6}
        penumbra={0.9}
        intensity={2.8}
        castShadow={false}
        target-position={[0, 0.4, 0]}
      />

      {/* Fill */}
      <pointLight position={[-7, 3, 10]} intensity={1.4} color="#E8D5C4" />

      {/* Rim */}
      <spotLight
        position={[-2, 5, -6]}
        intensity={1.8}
        color="#FFFFFF"
        angle={0.7}
        penumbra={1}
        castShadow={false}
      />

      {/* Non-blocking: model must render even if HDR CDN stalls */}
      <Suspense fallback={null}>
        <SoftEnvironment />
      </Suspense>
    </>
  );
}
