"use client";

import { useRef } from "react";
import { useSectionProgress } from "@/hooks/useSectionProgress";
import { motion, useReducedMotion, useTransform } from "framer-motion";
import { experience, profile, timeline } from "@/data/content";

export default function Career() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const scrollYProgress = useSectionProgress(ref, { start: 0.75, end: 0.6 });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const dotTop = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="career" className="relative px-6 py-28 md:px-[7vw] md:py-40">
      <h2 className="text-center font-display text-[clamp(2.2rem,5vw,4.5rem)] font-semibold leading-[1.05]">
        My career &amp;
        <br />
        <span className="text-violet-soft">experience</span>
      </h2>

      <div ref={ref} className="relative mx-auto mt-20 max-w-5xl">
        {/* the line, and the glow that draws down it */}
        <div aria-hidden className="absolute bottom-0 left-2 top-0 w-px bg-white/12 md:left-1/2">
          <motion.div
            style={{ scaleY: reduced ? 1 : scaleY }}
            className="h-full w-full origin-top bg-gradient-to-b from-violet-deep via-violet to-violet-soft shadow-[0_0_14px_2px_rgba(139,124,255,0.7)]"
          />
          {!reduced && (
            <motion.span
              style={{ top: dotTop }}
              className="absolute left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-soft shadow-[0_0_22px_8px_rgba(139,124,255,0.75)]"
            />
          )}
        </div>

        <ol className="space-y-24 md:space-y-32">
          {timeline.map((t, i) => (
            <motion.li
              key={t.title}
              initial={reduced ? false : { opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-12% 0px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: i * 0.04 }}
              className="grid gap-5 pl-9 md:grid-cols-2 md:gap-x-24 md:pl-0"
            >
              <div className="md:text-right">
                <p className="font-display text-3xl font-semibold text-white md:text-4xl">{t.when}</p>
                <h3 className="mt-3 font-display text-lg font-bold leading-snug">
                  {t.link ? (
                    <a
                      href={profile.certificate}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-violet decoration-2 underline-offset-4 hover:text-violet-soft"
                    >
                      {t.title}
                    </a>
                  ) : (
                    t.title
                  )}
                </h3>
                <p className="mt-1 text-sm text-fog">{t.place}</p>
              </div>

              <div className="text-sm leading-relaxed text-white/75 md:text-base">
                <p>{t.text}</p>
                {t.more && (
                  <details className="group mt-4">
                    <summary className="inline-flex cursor-pointer list-none items-center gap-2 font-display text-sm font-semibold text-violet-soft hover:text-violet [&::-webkit-details-marker]:hidden">
                      <span className="group-open:hidden">All responsibilities</span>
                      <span className="hidden group-open:inline">Hide responsibilities</span>
                      <span aria-hidden>+</span>
                    </summary>
                    <ul className="mt-4 space-y-3">
                      <li className="text-fog">{experience.client}</li>
                      {experience.points.map((p) => (
                        <li key={p} className="flex gap-3">
                          <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-violet" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
