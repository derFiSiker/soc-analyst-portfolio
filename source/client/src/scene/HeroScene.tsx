import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

/** Deterministic pseudo-random so the constellation is stable between renders. */
function seeded(seed: number) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

const SHARD_COLORS = ["#FF2E4D", "#2DE1FF", "#FDE100"];

function Shards() {
  const group = useRef<THREE.Group>(null);
  const shards = useMemo(() => {
    const rand = seeded(20261218);
    return Array.from({ length: 12 }, (_, i) => ({
      position: [(rand() - 0.5) * 17, (rand() - 0.5) * 8, -1 - rand() * 3] as [number, number, number],
      rotation: [rand() * Math.PI, rand() * Math.PI, 0] as [number, number, number],
      scale: 0.35 + rand() * 0.9,
      color: SHARD_COLORS[i % SHARD_COLORS.length],
      kind: i % 3,
    }));
  }, []);
  useFrame((state, delta) => {
    if (!group.current) return;
    const { x, y } = state.pointer;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, x * 0.16, 2.5, delta);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -y * 0.12, 2.5, delta);
  });
  return (
    <group ref={group}>
      {shards.map((s, i) => (
        <Float key={i} speed={1.4} rotationIntensity={0.7} floatIntensity={0.9}>
          <mesh position={s.position} rotation={s.rotation} scale={s.scale}>
            {s.kind === 0 ? <icosahedronGeometry args={[1, 0]} /> : s.kind === 1 ? <tetrahedronGeometry args={[1, 0]} /> : <octahedronGeometry args={[1, 0]} />}
            <meshBasicMaterial color={s.color} wireframe transparent opacity={0.42} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function Network() {
  const { positions, linePoints } = useMemo(() => {
    const rand = seeded(42);
    const pts = Array.from({ length: 26 }, () => new THREE.Vector3((rand() - 0.5) * 18, (rand() - 0.5) * 9, -2 - rand() * 2));
    const positions = new Float32Array(pts.length * 3);
    pts.forEach((p, i) => { positions[i * 3] = p.x; positions[i * 3 + 1] = p.y; positions[i * 3 + 2] = p.z; });
    const linePoints: Array<[number, number, number]> = [];
    pts.forEach((p, i) => {
      const next = pts[(i + 1) % pts.length];
      linePoints.push([p.x, p.y, p.z], [next.x, next.y, next.z]);
    });
    return { positions, linePoints };
  }, []);
  return (
    <group>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.09} color="#2DE1FF" transparent opacity={0.9} sizeAttenuation />
      </points>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[new Float32Array(linePoints.flat()), 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#FF2E4D" transparent opacity={0.22} />
      </lineSegments>
    </group>
  );
}

export default function HeroScene({ variant }: { variant?: string }) {
  const sparkColor = variant === "cyan" ? "#2DE1FF" : variant === "red" ? "#FF2E4D" : "#FDE100";
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 9], fov: 50 }} gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}>
      <Network />
      <Shards />
      <Sparkles count={90} scale={[20, 11, 5]} size={2.2} speed={0.25} color={sparkColor} opacity={0.65} />
      <Sparkles count={50} scale={[18, 10, 4]} size={1.6} speed={0.35} color="#2DE1FF" opacity={0.5} />
    </Canvas>
  );
}
