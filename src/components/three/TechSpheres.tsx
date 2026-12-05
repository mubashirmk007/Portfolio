"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useInView } from "@/hooks/useInView";
import { sphereLabels } from "@/data/content";

type Item = (typeof sphereLabels)[number];

function makeTexture({ label, accent, ink }: Item) {
  const w = 1024;
  const h = 512;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  const base = g.createLinearGradient(0, 0, 0, h);
  base.addColorStop(0, "#ffffff");
  base.addColorStop(1, "#dcdbe3");
  g.fillStyle = base;
  g.fillRect(0, 0, w, h);

  if (accent) {
    g.fillStyle = accent;
    g.fillRect(w / 2, 0, w / 2, h);
  }
  g.textAlign = "center";
  g.textBaseline = "middle";
  const size = label.length > 8 ? 92 : 118;
  g.font = `800 ${size}px "Syne Variable", system-ui, sans-serif`;
  // light side shows the label in dark ink, colored side in its own ink
  g.fillStyle = "#14121a";
  g.fillText(label, w * 0.25, h / 2);
  g.fillStyle = accent ? (ink ?? "#ffffff") : "#14121a";
  g.fillText(label, w * 0.75, h / 2);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

type Body = { pos: THREE.Vector3; vel: THREE.Vector3; r: number; home: THREE.Vector3; spin: THREE.Vector3 };

function Cluster({ still }: { still: boolean }) {
  const { viewport } = useThree();
  const meshes = useRef<(THREE.Mesh | null)[]>([]);

  const textures = useMemo(() => sphereLabels.map(makeTexture), []);
  const bodies = useMemo<Body[]>(() => {
    // deterministic scatter so renders are stable
    let seed = 7;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    return sphereLabels.map((_, i) => {
      const r = 0.55 + rnd() * 0.4;
      const a = (i / sphereLabels.length) * Math.PI * 2 + rnd();
      const d = 1.2 + rnd() * 2.6;
      const home = new THREE.Vector3(Math.cos(a) * d * 1.5, Math.sin(a) * d * 0.7 - 0.4, (rnd() - 0.5) * 1.5);
      return {
        pos: home.clone().add(new THREE.Vector3((rnd() - 0.5) * 2, (rnd() - 0.5) * 2, 0)),
        vel: new THREE.Vector3(),
        r,
        home,
        spin: new THREE.Vector3((rnd() - 0.5) * 0.5, (rnd() - 0.5) * 0.7, (rnd() - 0.5) * 0.3),
      };
    });
  }, []);

  useFrame((state, dtRaw) => {
    const dt = Math.min(dtRaw, 0.033);
    const t = state.clock.elapsedTime;
    const halfW = viewport.width / 2 - 0.4;
    const halfH = viewport.height / 2 - 0.4;
    const px = (state.pointer.x * viewport.width) / 2;
    const py = (state.pointer.y * viewport.height) / 2;

    bodies.forEach((b, i) => {
      if (!still) {
        // drift back toward its own slot, scaled with the viewport
        const hx = b.home.x * Math.min(1, viewport.width / 11);
        const hy = b.home.y * Math.min(1, viewport.height / 7);
        b.vel.x += (hx - b.pos.x) * 0.9 * dt + Math.sin(t * 0.6 + i) * 0.05 * dt;
        b.vel.y += (hy - b.pos.y) * 0.9 * dt + Math.cos(t * 0.5 + i * 1.7) * 0.05 * dt;
        b.vel.z += (b.home.z - b.pos.z) * 0.9 * dt;

        // pointer pushes spheres away
        const dx = b.pos.x - px;
        const dy = b.pos.y - py;
        const dist = Math.hypot(dx, dy);
        const reach = b.r + 1.5;
        if (dist < reach && dist > 0.001) {
          const f = (1 - dist / reach) * 38 * dt;
          b.vel.x += (dx / dist) * f;
          b.vel.y += (dy / dist) * f;
        }

        // sphere to sphere collisions
        for (let j = i + 1; j < bodies.length; j++) {
          const o = bodies[j];
          const ddx = o.pos.x - b.pos.x;
          const ddy = o.pos.y - b.pos.y;
          const ddz = o.pos.z - b.pos.z;
          const d = Math.hypot(ddx, ddy, ddz);
          const min = b.r + o.r;
          if (d < min && d > 0.0001) {
            const push = ((min - d) / d) * 0.5;
            b.pos.x -= ddx * push;
            b.pos.y -= ddy * push;
            b.pos.z -= ddz * push;
            o.pos.x += ddx * push;
            o.pos.y += ddy * push;
            o.pos.z += ddz * push;
          }
        }

        b.vel.multiplyScalar(Math.pow(0.12, dt));
        b.pos.addScaledVector(b.vel, dt * 6);
        b.pos.x = THREE.MathUtils.clamp(b.pos.x, -halfW, halfW);
        b.pos.y = THREE.MathUtils.clamp(b.pos.y, -halfH, halfH);
      } else {
        b.pos.set(b.home.x * Math.min(1, viewport.width / 11), b.home.y * Math.min(1, viewport.height / 7), b.home.z);
      }

      const m = meshes.current[i];
      if (m) {
        m.position.copy(b.pos);
        if (!still) {
          m.rotation.x += b.spin.x * dt;
          m.rotation.y += b.spin.y * dt;
          m.rotation.z += b.spin.z * dt;
        }
      }
    });
  });

  return (
    <>
      {bodies.map((b, i) => (
        <mesh
          key={sphereLabels[i].label}
          ref={(el) => {
            meshes.current[i] = el;
          }}
          position={b.pos}
        >
          <sphereGeometry args={[b.r, 48, 32]} />
          <meshStandardMaterial map={textures[i]} roughness={0.42} metalness={0.02} />
        </mesh>
      ))}
    </>
  );
}

export default function TechSpheres({ still = false }: { still?: boolean }) {
  const holder = useRef<HTMLDivElement>(null);
  const active = useInView(holder);

  return (
    <div ref={holder} className="absolute inset-0">
      <Canvas
        frameloop={active ? "always" : "never"}
        dpr={[1, 1.6]}
        camera={{ position: [0, 0, 12], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.95} />
        <directionalLight position={[3, 4, 6]} intensity={2.4} />
        <directionalLight position={[-5, -2, 3]} intensity={1.4} color="#9d8cff" />
        <Cluster still={still} />
      </Canvas>
    </div>
  );
}
