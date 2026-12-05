"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { MotionValue, motion, useReducedMotion, useTransform } from "framer-motion";
import { whatIDo } from "@/data/content";
import { useSectionProgress } from "@/hooks/useSectionProgress";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const DeskScene = dynamic(() => import("./three/DeskScene"), { ssr: false });

function Corner({ className }: { className: string }) {
  return <span aria-hidden className={`absolute h-3 w-3 border-violet-soft/70 ${className}`} />;
}

function Card({ item, opacity }: { item: (typeof whatIDo)[number]; opacity?: MotionValue<number> }) {
  return (
    <motion.article style={opacity ? { opacity } : undefined} className="py-5 first:pt-0 last:pb-0">
      <h3 className="font-display text-lg font-extrabold uppercase tracking-[0.08em]">{item.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-white/70">{item.text}</p>
      <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`${item.title} technologies`}>
        {item.tags.map((t) => (
          <li key={t} className="rounded border border-white/20 px-2 py-0.5 text-[0.7rem] text-white/80">
            {t}
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

const title = (
  <h2 className="font-display text-[clamp(2.3rem,5.4vw,5rem)] font-extrabold uppercase leading-[0.95]">
    What
    <br />
    <span className="text-violet-soft">I do</span>
  </h2>
);

export default function WhatIDo() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const wide = useMediaQuery("(min-width: 1024px)");
  const scrollYProgress = useSectionProgress(ref);

  const o0 = useTransform(scrollYProgress, [0.06, 0.14], [0, 1]);
  const o1 = useTransform(scrollYProgress, [0.16, 0.26], [0, 1]);
  const o2 = useTransform(scrollYProgress, [0.28, 0.38], [0, 1]);
  const panelO = useTransform(scrollYProgress, [0.02, 0.08], [0, 1]);
  const titleX = useTransform(scrollYProgress, [0, 0.08], [-40, 0]);
  const fade = [o0, o1, o2];

  const sticky = wide && !reduced;

  if (!sticky) {
    return (
      <section id="what" className="relative px-6 py-24 md:px-[7vw]">
        {title}
        <div className="relative my-6 h-[56vh] min-h-[320px]">
          <DeskScene />
        </div>
        <div className="ghost-border divide-y divide-white/10 p-6">
          {whatIDo.map((w) => (
            <Card key={w.title} item={w} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section id="what" ref={ref} className="relative h-[260vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <DeskScene />
        <motion.div style={{ x: titleX }} className="absolute left-[8vw] top-[30%]">
          {title}
        </motion.div>

        <motion.div
          style={{ opacity: panelO }}
          className="ghost-border absolute right-[6vw] top-1/2 w-[min(34rem,40vw)] -translate-y-1/2 divide-y divide-white/10 bg-black/40 p-7 backdrop-blur-[2px]"
        >
          <Corner className="-left-px -top-px border-l border-t" />
          <Corner className="-right-px -top-px border-r border-t" />
          <Corner className="-bottom-px -left-px border-b border-l" />
          <Corner className="-bottom-px -right-px border-b border-r" />
          {whatIDo.map((w, i) => (
            <Card key={w.title} item={w} opacity={fade[i]} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
