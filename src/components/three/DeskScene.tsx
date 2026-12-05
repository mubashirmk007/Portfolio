"use client";

import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useInView } from "@/hooks/useInView";
import { Limb, Seated } from "./Character";

const WHITE = "#f1eff6";
const WOOD = "#8a5a3a";

function Desk() {
  return (
    <group>
      {/* desk top and legs */}
      <mesh position={[1.4, -0.5, 0]}>
        <boxGeometry args={[3.4, 0.12, 1.8]} />
        <meshStandardMaterial color={WHITE} roughness={0.45} />
      </mesh>
      {[
        [0.05, 0.75],
        [0.05, -0.75],
        [2.75, 0.75],
        [2.75, -0.75],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, -1.35, z]}>
          <boxGeometry args={[0.08, 1.7, 0.08]} />
          <meshStandardMaterial color="#17161b" roughness={0.5} />
        </mesh>
      ))}

      {/* monitor, facing the figure */}
      <mesh position={[2.15, 0.25, 0]}>
        <boxGeometry args={[0.07, 1.15, 1.75]} />
        <meshStandardMaterial color="#e2607f" emissive="#a02245" emissiveIntensity={0.55} roughness={0.35} />
      </mesh>
      <mesh position={[2.22, 0.25, 0]}>
        <boxGeometry args={[0.04, 1.22, 1.82]} />
        <meshStandardMaterial color="#f0b8c6" roughness={0.4} />
      </mesh>
      <mesh position={[2.3, -0.2, 0]}>
        <boxGeometry args={[0.22, 0.5, 0.12]} />
        <meshStandardMaterial color="#d9d6e0" roughness={0.4} />
      </mesh>

      {/* keyboard and mug */}
      <mesh position={[0.95, -0.4, 0.05]}>
        <boxGeometry args={[0.95, 0.05, 0.4]} />
        <meshStandardMaterial color="#e9e6ef" roughness={0.5} />
      </mesh>
      <mesh position={[1.9, -0.28, 0.65]}>
        <cylinderGeometry args={[0.12, 0.12, 0.28, 24]} />
        <meshStandardMaterial color="#e2607f" roughness={0.4} />
      </mesh>

      {/* chair */}
      <mesh position={[-0.9, -0.58, 0]}>
        <boxGeometry args={[1.25, 0.1, 1.25]} />
        <meshStandardMaterial color={WHITE} roughness={0.45} />
      </mesh>
      <mesh position={[-1.55, 0.05, 0]} rotation={[0, 0, 0.12]}>
        <boxGeometry args={[0.1, 1.25, 1.15]} />
        <meshStandardMaterial color={WHITE} roughness={0.45} />
      </mesh>
      {[
        [-0.5, 0.45],
        [-0.5, -0.45],
        [-1.3, 0.45],
        [-1.3, -0.45],
      ].map(([x, z], i) => (
        <Limb key={i} a={[x, -0.62, z]} b={[x * 1.2, -2.15, z * 1.35]} r={0.045} color={WOOD} />
      ))}
    </group>
  );
}

function Rig() {
  const g = useRef<THREE.Group>(null);
  const narrow = useThree((t) => t.size.width) < 700;
  useFrame((state, dt) => {
    if (!g.current) return;
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, -0.55 + state.pointer.x * 0.18, 4, dt);
    g.current.position.y = Math.sin(state.clock.elapsedTime * 1.1) * 0.02;
  });
  return (
    <group ref={g} position={[narrow ? -0.9 : -2.2, -0.1, 0]} scale={narrow ? 0.62 : 0.8}>
      <Seated />
      <Desk />
      {/* soft floor pool of light */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.6, -2.2, 0]}>
        <circleGeometry args={[2.6, 48]} />
        <meshBasicMaterial color="#8b7cff" transparent opacity={0.16} />
      </mesh>
    </group>
  );
}

export default function DeskScene() {
  const holder = useRef<HTMLDivElement>(null);
  const active = useInView(holder);

  return (
    <div ref={holder} className="pointer-events-none absolute inset-0 z-10">
      <Canvas
        frameloop={active ? "always" : "never"}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.2, 9.5], fov: 30 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.6} />
        <hemisphereLight args={["#d6d0ff", "#140c2e", 0.55]} />
        <directionalLight position={[3, 4, 5]} intensity={2.2} />
        <directionalLight position={[-4, 1, -3]} intensity={5} color="#8b6cff" />
        <pointLight position={[3, 0.5, 1.5]} intensity={18} color="#ff6f9c" distance={6} />
        <Rig />
      </Canvas>
    </div>
  );
}
