import { Suspense } from "react";
import { Environment } from "@react-three/drei";
import { useTransition } from "@/context/TransitionContext";

function SoftEnvironment() {
  return <Environment preset="city" environmentIntensity={0.7} />;
}

export default function Lights() {
  const { currentState } = useTransition();
  // Defer HDR until after intro — otherwise LoadingManager sticks at ~33%
  // (1 finished item / 3 total) while the huge GLB is still downloading.
  const enableEnv = currentState === "EXPERIENCE_RUNNING";

  return (
    <>
      <ambientLight intensity={0.9} />
      <hemisphereLight args={["#FFF5EB", "#2A1C15", 1.1]} />

      <spotLight
        position={[5, 7, 14]}
        angle={0.6}
        penumbra={0.9}
        intensity={2.8}
        castShadow={false}
        target-position={[0, 0.4, 0]}
      />

      <pointLight position={[-7, 3, 10]} intensity={1.4} color="#E8D5C4" />

      <spotLight
        position={[-2, 5, -6]}
        intensity={1.8}
        color="#FFFFFF"
        angle={0.7}
        penumbra={1}
        castShadow={false}
      />

      {enableEnv ? (
        <Suspense fallback={null}>
          <SoftEnvironment />
        </Suspense>
      ) : null}
    </>
  );
}
