import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

/** Sparse dark shards + ink particles over the yellow closing field. */
function Shard({ position, scale, speed }: { position: [number, number, number]; scale: number; speed: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => { if (ref.current) { ref.current.rotation.y += delta * speed; ref.current.rotation.x += delta * speed * 0.6; } });
  return (
    <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={ref} position={position} scale={scale}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#101315" wireframe transparent opacity={0.5} />
      </mesh>
    </Float>
  );
}

export default function ClosingScene() {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 8], fov: 50 }} gl={{ alpha: true, antialias: true }}>
      <Sparkles count={80} scale={[18, 10, 4]} size={2} speed={0.3} color="#101315" opacity={0.55} />
      <Shard position={[-4.6, 1.4, -1]} scale={0.8} speed={0.25} />
      <Shard position={[4.8, -1.2, -1.5]} scale={1.1} speed={0.18} />
      <Shard position={[3.4, 2.0, -2]} scale={0.45} speed={0.4} />
    </Canvas>
  );
}
