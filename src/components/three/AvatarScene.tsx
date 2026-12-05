"use client";

import { useRef } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { useInView } from "@/hooks/useInView";
import { Bust } from "./Character";

function Fit({ children }: { children: React.ReactNode }) {
  const narrow = useThree((t) => t.size.width) < 700;
  return (
    <group scale={narrow ? 0.6 : 1} position={[0, narrow ? 0.9 : 0, 0]}>
      {children}
    </group>
  );
}

export default function AvatarScene() {
  const holder = useRef<HTMLDivElement>(null);
  const active = useInView(holder);

  return (
    <div ref={holder} className="absolute inset-0">
      <Canvas
        frameloop={active ? "always" : "never"}
        dpr={[1, 1.75]}
        camera={{ position: [0, -0.45, 7.6], fov: 30 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.5} />
        <hemisphereLight args={["#cfc8ff", "#120b2a", 0.5]} />
        <directionalLight position={[2.5, 3, 5]} intensity={2.4} />
        <directionalLight position={[-4, 1.5, -3]} intensity={7} color="#8b6cff" />
        <directionalLight position={[4.5, -1, 2]} intensity={1.4} color="#7a5cff" />
        <Fit>
          <Bust />
        </Fit>
      </Canvas>
    </div>
  );
}
