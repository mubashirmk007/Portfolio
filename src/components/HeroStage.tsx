"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { motion, useReducedMotion, useTransform } from "framer-motion";
import { about, profile } from "@/data/content";
import { useSectionProgress } from "@/hooks/useSectionProgress";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const AvatarScene = dynamic(() => import("./three/AvatarScene"), { ssr: false });

export default function HeroStage() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const scrollYProgress = useSectionProgress(ref);

  const wide = useMediaQuery("(min-width: 768px)");
  const avatarX = useTransform(scrollYProgress, [0.32, 0.58], wide ? ["-19vw", "-17vw"] : ["0vw", "0vw"]);
  const introO = useTransform(scrollYProgress, [0, 0.26, 0.38], [1, 1, 0]);
  const introY = useTransform(scrollYProgress, [0.26, 0.38], [0, -40]);
  const aboutO = useTransform(scrollYProgress, [0.42, 0.58, 0.9, 1], [0, 1, 1, 0]);
  const aboutY = useTransform(scrollYProgress, [0.42, 0.58], [40, 0]);
  const hintO = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

  const intro = (
    <>
      <p className="font-display text-sm text-fog md:text-lg">Hi, I&apos;m Mubshir M K. A Full Stack</p>
      <h1 className="mt-1 font-display text-[clamp(1.9rem,4.1vw,4.25rem)] font-extrabold uppercase leading-[0.95]">
        <span className="sr-only">Developer. Mubshir M K, full stack developer</span>
        <span aria-hidden className="block text-violet/60">
          Engineer
        </span>
        <span aria-hidden className="-mt-[0.1em] block">
          Developer
        </span>
      </h1>
    </>
  );

  const aboutBlock = (
    <>
      <p className="eyebrow">About me</p>
      <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-white/85 md:text-lg">{about}</p>
      <div className="mt-7 flex flex-wrap items-center gap-4 font-display text-sm font-semibold">
        <a
          href={profile.resume}
          download
          className="rounded-full bg-violet px-6 py-3 text-void transition-colors hover:bg-violet-soft"
        >
          Download resume
        </a>
        <a href="#contact" className="underline decoration-violet decoration-2 underline-offset-8 hover:text-violet">
          Get in touch
        </a>
      </div>
    </>
  );

  if (reduced) {
    return (
      <section id="top" className="relative">
        <div className="relative h-[70vh] overflow-hidden">
          <AvatarScene />
        </div>
        <div className="relative px-6 pb-20 md:px-[7vw]">
          {intro}
          <span id="about" className="block h-px" />
          <div className="mt-12">{aboutBlock}</div>
        </div>
      </section>
    );
  }

  return (
    <section id="top" ref={ref} className="relative h-[280vh]">
      <span id="about" className="absolute left-0 top-[48%] h-px w-px" />
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* violet pool behind the shoulders */}
        <div
          aria-hidden
          className="absolute left-1/2 top-[58%] h-[60vh] w-[70vw] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(109,74,255,0.35),transparent)] blur-2xl"
        />
        <motion.div style={{ x: avatarX }} className="absolute inset-0">
          <AvatarScene />
        </motion.div>

        <div className="pointer-events-none absolute inset-x-6 bottom-[9vh] md:inset-x-auto md:bottom-auto md:right-[7vw] md:top-1/2 md:-translate-y-1/2">
          <motion.div style={{ opacity: introO, y: introY }}>{intro}</motion.div>
        </div>

        <div className="absolute inset-x-6 bottom-[8vh] md:inset-x-auto md:bottom-auto md:right-[7vw] md:top-1/2 md:w-[min(34rem,40vw)] md:-translate-y-1/2">
          <motion.div style={{ opacity: aboutO, y: aboutY }}>{aboutBlock}</motion.div>
        </div>

        <motion.div
          aria-hidden
          style={{ opacity: hintO }}
          className="absolute bottom-8 right-6 flex items-center gap-3 font-display text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-fog md:right-12"
        >
          Scroll
          <span className="block h-px w-10 bg-fog" />
        </motion.div>
      </div>
    </section>
  );
}
