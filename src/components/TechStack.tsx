"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import { sphereLabels, stackBands } from "@/data/content";

const TechSpheres = dynamic(() => import("./three/TechSpheres"), { ssr: false });

export default function TechStack() {
  const reduced = useReducedMotion();

  return (
    <section id="stack" className="relative">
      <div className="relative h-[100svh] min-h-[600px] overflow-hidden">
        <h2 className="absolute inset-x-0 top-[24%] text-center font-display text-[clamp(2rem,6vw,5.25rem)] font-medium uppercase leading-none tracking-tight">
          My techstack
        </h2>
        <p className="absolute inset-x-6 top-[calc(24%+clamp(3rem,8vw,6.5rem))] text-center text-sm text-fog">
          Move your cursor through them.
        </p>
        {/* spheres float over the title, like the reference */}
        <div aria-hidden className="absolute inset-0">
          <TechSpheres still={!!reduced} />
        </div>
      </div>

      {/* full list for screen readers and crawlers */}
      <div className="sr-only">
        <h3>Everything I work with</h3>
        <ul>
          {sphereLabels.map((s) => (
            <li key={s.label}>{s.label}</li>
          ))}
        </ul>
        {stackBands.map((b) => (
          <div key={b.layer}>
            <h4>{b.layer}</h4>
            <ul>
              {b.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
