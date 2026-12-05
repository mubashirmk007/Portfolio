"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export const SKIN = "#c9895f";
const SKIN_D = "#a96d49";
const CAP = "#d9d4de";
const DARK = "#14121a";
const SWEAT = "#211f29";

/** z of the head surface at (x, y), so face features sit on it. */
const surf = (x: number, y: number) => Math.sqrt(Math.max(0.02, 1 - x * x - (y / 1.08) * (y / 1.08))) * 0.98;

type Vec3 = [number, number, number];

/** The cartoon head with cap. Turns toward the pointer; `strength` scales how far. */
export function Head({ strength = 1 }: { strength?: number }) {
  const group = useRef<THREE.Group>(null);
  const eyeL = useRef<THREE.Mesh>(null);
  const eyeR = useRef<THREE.Mesh>(null);

  useFrame((state, dt) => {
    const { x, y } = state.pointer;
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, x * 0.6 * strength, 5, dt);
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -y * 0.32 * strength, 5, dt);
    }
    const ox = x * 0.035;
    const oy = y * 0.025;
    if (eyeL.current) eyeL.current.position.set(-0.36 + ox, 0.1 + oy, 0.935);
    if (eyeR.current) eyeR.current.position.set(0.36 + ox, 0.1 + oy, 0.935);
  });

  const eyeZ = surf(0.36, 0.1) - 0.03;
  const browZ = surf(0.38, 0.4) + 0.02;
  const mouthZ = surf(0, -0.46) + 0.0;

  return (
    <group ref={group}>
      {/* skull */}
      <mesh scale={[1, 1.08, 0.98]}>
        <sphereGeometry args={[1, 64, 48]} />
        <meshStandardMaterial color={SKIN} roughness={0.55} />
      </mesh>

      {/* ears */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.99, -0.08, 0]} scale={[0.55, 1, 0.8]}>
          <sphereGeometry args={[0.22, 24, 16]} />
          <meshStandardMaterial color={SKIN_D} roughness={0.6} />
        </mesh>
      ))}

      {/* eyes */}
      {[-1, 1].map((s) => (
        <mesh key={`w${s}`} position={[s * 0.36, 0.1, eyeZ]} scale={[1, 0.72, 0.45]}>
          <sphereGeometry args={[0.2, 32, 24]} />
          <meshStandardMaterial color="#f3f1f6" roughness={0.3} />
        </mesh>
      ))}
      <mesh ref={eyeL} position={[-0.36, 0.1, 0.935]} scale={[1, 1, 0.5]}>
        <sphereGeometry args={[0.085, 24, 16]} />
        <meshStandardMaterial color="#17151c" roughness={0.2} />
      </mesh>
      <mesh ref={eyeR} position={[0.36, 0.1, 0.935]} scale={[1, 1, 0.5]}>
        <sphereGeometry args={[0.085, 24, 16]} />
        <meshStandardMaterial color="#17151c" roughness={0.2} />
      </mesh>

      {/* brows */}
      <mesh position={[-0.38, 0.4, browZ]} rotation={[0, 0, 0.1]}>
        <boxGeometry args={[0.46, 0.09, 0.09]} />
        <meshStandardMaterial color={DARK} roughness={0.6} />
      </mesh>
      <mesh position={[0.38, 0.4, browZ]} rotation={[0, 0, -0.1]}>
        <boxGeometry args={[0.46, 0.09, 0.09]} />
        <meshStandardMaterial color={DARK} roughness={0.6} />
      </mesh>

      {/* nose */}
      <mesh position={[0, -0.14, surf(0, -0.14) + 0.01]} scale={[1.1, 0.9, 0.9]}>
        <sphereGeometry args={[0.12, 24, 16]} />
        <meshStandardMaterial color={SKIN_D} roughness={0.6} />
      </mesh>

      {/* smile */}
      <mesh position={[0, -0.3, mouthZ - 0.02]} rotation={[0, 0, Math.PI]}>
        <torusGeometry args={[0.3, 0.05, 12, 32, Math.PI]} />
        <meshStandardMaterial color={DARK} roughness={0.5} />
      </mesh>

      {/* cap: dome, dark band, flat bill */}
      <group position={[0, 0.5, 0]} rotation={[-0.12, 0, 0]}>
        <mesh scale={[1, 0.72, 1]}>
          <sphereGeometry args={[1.07, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={CAP} roughness={0.38} metalness={0.08} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
          <torusGeometry args={[1.065, 0.065, 16, 64]} />
          <meshStandardMaterial color={DARK} roughness={0.5} />
        </mesh>
        <mesh position={[0, 0, 0.45]}>
          <cylinderGeometry args={[1.02, 1.02, 0.07, 48, 1, false, -Math.PI / 2, Math.PI]} />
          <meshStandardMaterial color={CAP} roughness={0.4} />
        </mesh>
      </group>
    </group>
  );
}

/** Head, neck and shoulders. Used by the hero. */
export function Bust() {
  const root = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!root.current) return;
    const t = state.clock.elapsedTime;
    root.current.position.y = Math.sin(t * 1.2) * 0.035;
    root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, state.pointer.x * 0.12, 4, 0.016);
  });

  return (
    <group ref={root}>
      <Head />
      <mesh position={[0, -1.18, 0]}>
        <cylinderGeometry args={[0.4, 0.46, 0.6, 32]} />
        <meshStandardMaterial color={SKIN_D} roughness={0.6} />
      </mesh>
      <mesh position={[0, -2.3, 0]} scale={[2.0, 1.35, 1.0]}>
        <sphereGeometry args={[1, 64, 32]} />
        <meshStandardMaterial color={SWEAT} roughness={0.75} />
      </mesh>
      <mesh position={[0, -1.12, 0.05]} rotation={[Math.PI / 2.15, 0, 0]}>
        <torusGeometry args={[0.46, 0.09, 16, 48]} />
        <meshStandardMaterial color={DARK} roughness={0.6} />
      </mesh>
    </group>
  );
}

/** Capsule between two points. */
export function Limb({ a, b, r, color }: { a: Vec3; b: Vec3; r: number; color: string }) {
  const { pos, quat, len } = useMemo(() => {
    const va = new THREE.Vector3(...a);
    const vb = new THREE.Vector3(...b);
    const dir = vb.clone().sub(va);
    return {
      pos: va.clone().add(vb).multiplyScalar(0.5),
      quat: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize()),
      len: dir.length(),
    };
  }, [a, b]);

  return (
    <mesh position={pos} quaternion={quat}>
      <capsuleGeometry args={[r, Math.max(0.01, len - 2 * r), 8, 16]} />
      <meshStandardMaterial color={color} roughness={0.7} />
    </mesh>
  );
}

/** Full seated figure at a desk. Used by the "what I do" scene. */
export function Seated() {
  const A: Vec3 = [-0.45, 0.95, 0.42];
  const hand: Vec3 = [0.75, -0.3, 0.3];
  const elbow: Vec3 = [0.1, 0.1, 0.5];
  const hip: Vec3 = [-0.65, -0.3, 0.25];
  const knee: Vec3 = [0.55, -0.45, 0.25];
  const foot: Vec3 = [0.65, -1.95, 0.25];

  return (
    <group>
      {/* torso */}
      <mesh position={[-0.55, 0.35, 0]} rotation={[0, 0, -0.14]}>
        <capsuleGeometry args={[0.5, 0.75, 12, 24]} />
        <meshStandardMaterial color={SWEAT} roughness={0.75} />
      </mesh>
      {/* head */}
      <group position={[-0.3, 1.5, 0]} rotation={[0, 1.05, 0]} scale={0.52}>
        <Head strength={0.5} />
      </group>
      <mesh position={[-0.42, 1.0, 0]}>
        <cylinderGeometry args={[0.17, 0.2, 0.3, 16]} />
        <meshStandardMaterial color={SKIN_D} roughness={0.6} />
      </mesh>
      {/* arms */}
      <Limb a={A} b={elbow} r={0.14} color={SWEAT} />
      <Limb a={elbow} b={hand} r={0.12} color={SWEAT} />
      <mesh position={hand}>
        <sphereGeometry args={[0.13, 16, 12]} />
        <meshStandardMaterial color={SKIN} roughness={0.55} />
      </mesh>
      <Limb a={[A[0], A[1], -A[2]]} b={[elbow[0], elbow[1], -elbow[2]]} r={0.14} color={SWEAT} />
      <Limb a={[elbow[0], elbow[1], -elbow[2]]} b={[hand[0], hand[1], -hand[2] + 0.1]} r={0.12} color={SWEAT} />
      <mesh position={[hand[0], hand[1], -hand[2] + 0.1]}>
        <sphereGeometry args={[0.13, 16, 12]} />
        <meshStandardMaterial color={SKIN} roughness={0.55} />
      </mesh>
      {/* legs */}
      {[1, -1].map((s) => (
        <group key={s}>
          <Limb a={[hip[0], hip[1], s * hip[2]]} b={[knee[0], knee[1], s * knee[2]]} r={0.2} color="#121116" />
          <Limb a={[knee[0], knee[1], s * knee[2]]} b={[foot[0], foot[1] + 0.1, s * foot[2]]} r={0.17} color="#121116" />
          <mesh position={[foot[0] + 0.12, foot[1] - 0.02, s * foot[2]]}>
            <boxGeometry args={[0.5, 0.2, 0.3]} />
            <meshStandardMaterial color="#e8e6ee" roughness={0.45} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
