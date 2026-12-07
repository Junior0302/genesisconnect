import { Suspense } from "react";
import { Environment } from "@react-three/drei";

function SoftEnvironment() {
  return <Environment preset="city" environmentIntensity={0.65} />;
}

export default function Lights() {
  // Always warm HDR with the Canvas (incl. intro). Deferring it caused a black flash.
  return (
    <>
      <ambientLight intensity={1.1} />
      <hemisphereLight args={["#FFF5EB", "#2A1C15", 1.2]} />

      <spotLight
        position={[5, 7, 14]}
        angle={0.6}
        penumbra={0.9}
        intensity={2.5}
        castShadow={false}
        target-position={[0, 0.4, 0]}
      />

      <pointLight position={[-7, 3, 10]} intensity={1.45} color="#E8D5C4" />

      <spotLight
        position={[-2, 5, -6]}
        intensity={1.55}
        color="#FFFFFF"
        angle={0.7}
        penumbra={1}
        castShadow={false}
      />

      <Suspense fallback={null}>
        <SoftEnvironment />
      </Suspense>
    </>
  );
}
