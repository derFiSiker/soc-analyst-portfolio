import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Line } from "@react-three/drei";
import * as THREE from "three";

/** Floating 3D network graph behind the DOM topology cards: hub + ring, dashed strings. */
const HUB: [number, number, number] = [0, 0, 0];
const RING: Array<{ pos: [number, number, number]; color: string; hub?: boolean }> = [
  { pos: [-3.4, 1.5, 0], color: "#2DE1FF" },
  { pos: [0, 0, 0], color: "#FDE100", hub: true },
  { pos: [3.4, 1.4, -0.4], color: "#2DE1FF" },
  { pos: [3.2, -1.5, 0.3], color: "#2DE1FF" },
  { pos: [-3.3, -1.4, -0.3], color: "#FF2E4D" },
  { pos: [0.4, -2.1, -0.8], color: "#2DE1FF" },
];

function Graph() {
  const group = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.07;
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, state.pointer.y * -0.14, 2, delta);
  });
  const strings = useMemo(() => RING.filter((n) => !n.hub).map((n) => [HUB, n.pos] as Array<[number, number, number]>), []);
  return (
    <group ref={group}>
      {RING.map((n, i) => (
        <Float key={i} speed={1.6} rotationIntensity={0.25} floatIntensity={0.5}>
          <mesh position={n.pos}>
            <sphereGeometry args={[n.hub ? 0.34 : 0.2, 24, 24]} />
            <meshStandardMaterial color={n.color} emissive={n.color} emissiveIntensity={n.hub ? 0.9 : 0.45} roughness={0.35} />
          </mesh>
        </Float>
      ))}
      {strings.map((points, i) => (
        <Line key={i} points={points} color={RING[i + 1]?.color ?? "#2DE1FF"} lineWidth={1.2} transparent opacity={0.55} dashed dashSize={0.16} gapSize={0.1} />
      ))}
    </group>
  );
}

export default function TopologyScene() {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0.4, 8.2], fov: 48 }} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.7} />
      <pointLight position={[4, 4, 6]} intensity={26} color="#2DE1FF" />
      <pointLight position={[-5, -3, 4]} intensity={16} color="#FF2E4D" />
      <Graph />
    </Canvas>
  );
}
