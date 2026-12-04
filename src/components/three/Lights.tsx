import { Environment } from "@react-three/drei";

export default function Lights() {
  return (
    <>
      {/* Soft fill so textured GLB is never pitch black */}
      <ambientLight intensity={0.55} />
      <hemisphereLight args={["#FFF5EB", "#2A1C15", 0.7]} />

      {/* Key Light: aimed at the bust framing (y ≈ 0) */}
      <spotLight
        position={[4, 6, 12]}
        angle={0.55}
        penumbra={0.85}
        intensity={2.4}
        castShadow
        shadow-bias={-0.0001}
        target-position={[0, 0, 0]}
      />

      {/* Fill */}
      <pointLight position={[-6, 2, 10]} intensity={1.1} color="#E8D5C4" />

      {/* Rim */}
      <spotLight
        position={[0, 4, -8]}
        intensity={2.2}
        color="#FFFFFF"
        angle={0.6}
        penumbra={1}
      />

      <Environment preset="city" environmentIntensity={0.85} />
    </>
  );
}
