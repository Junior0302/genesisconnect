import { Suspense } from "react";
import { Environment } from "@react-three/drei";

function SoftEnvironment() {
  return <Environment preset="city" environmentIntensity={0.65} />;
}

export default function Lights() {
  // Always mount HDR while the Canvas is up (incl. intro warm-up).
  // Deferring it until EXPERIENCE_RUNNING made the bust flash black, then
  // suddenly pick up color when the env map arrived.
  return (
    <>
      <ambientLight intensity={1.15} />
      <hemisphereLight args={["#FFF5EB", "#2A1C15", 1.25]} />

      <spotLight
        position={[5, 7, 14]}
        angle={0.6}
        penumbra={0.9}
        intensity={2.6}
        castShadow={false}
        target-position={[0, 0.4, 0]}
      />

      <pointLight position={[-7, 3, 10]} intensity={1.5} color="#E8D5C4" />

      <spotLight
        position={[-2, 5, -6]}
        intensity={1.6}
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
