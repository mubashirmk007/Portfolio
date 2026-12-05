"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { Project, projects } from "@/data/content";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const palettes: [string, string][] = [
  ["#2a1f6e", "#8b7cff"],
  ["#173b5e", "#5cc8ff"],
  ["#2c2640", "#c3b7ff"],
  ["#3d1c4d", "#ff7ac8"],
  ["#17383a", "#6ee7c8"],
];
const lines = [
  "0,34 14,28 28,31 42,20 56,24 70,12 84,16 100,6",
  "0,30 16,32 30,22 46,26 60,14 76,18 100,8",
  "0,36 12,30 26,34 40,18 58,22 72,10 100,14",
  "0,28 18,24 32,30 48,16 64,20 80,8 100,12",
  "0,32 14,36 30,24 44,28 62,16 78,20 100,10",
];

/** Abstract app mock per project: no screenshots are used, so nothing client-confidential is shown. */
function Art({ i }: { i: number }) {
  const [a, b] = palettes[i % palettes.length];
  return (
    <div
      aria-hidden
      className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-white/12"
      style={{ background: `linear-gradient(140deg, ${a} 0%, #07050d 78%)` }}
    >
      <div className="absolute inset-x-0 top-0 flex h-6 items-center gap-1.5 border-b border-white/10 bg-black/30 px-3">
        <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
      </div>
      <div className="absolute bottom-0 left-0 top-6 w-[16%] border-r border-white/10 bg-black/25 p-2">
        {[0, 1, 2, 3].map((k) => (
          <span key={k} className="mb-2 block h-1.5 rounded-sm bg-white/20" style={{ width: `${90 - k * 14}%` }} />
        ))}
      </div>
      <div className="absolute bottom-0 left-[16%] right-0 top-6 p-3">
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((k) => (
            <div key={k} className="rounded border border-white/10 bg-white/[0.06] p-2">
              <span className="block h-1 w-1/2 rounded-sm bg-white/35" />
              <span className="mt-2 block h-2.5 w-3/4 rounded-sm" style={{ background: b, opacity: 0.8 - k * 0.15 }} />
            </div>
          ))}
        </div>
        <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="mt-3 h-[44%] w-full">
          <polyline points={lines[i % lines.length]} fill="none" stroke={b} strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
          <polyline points={`${lines[i % lines.length]} 100,40 0,40`} fill={b} opacity="0.14" />
        </svg>
      </div>
    </div>
  );
}

function Card({ p, i, onOpen }: { p: Project; i: number; onOpen: (i: number, el: HTMLElement) => void }) {
  return (
    <button
      type="button"
      onClick={(e) => onOpen(i, e.currentTarget)}
      className="group block w-full text-left"
      aria-haspopup="dialog"
    >
      <div className="flex items-baseline justify-between">
        <span className="font-display text-4xl font-extrabold text-white md:text-5xl">{String(i + 1).padStart(2, "0")}</span>
        <span className="font-display text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-fog">View details</span>
      </div>
      <div className="mt-4 transition-transform duration-300 group-hover:-translate-y-1">
        <Art i={i} />
      </div>
      <h3 className="mt-5 font-display text-xl font-bold leading-tight group-hover:text-violet-soft md:text-2xl">{p.name}</h3>
      <p className="mt-1 text-sm text-fog">{p.domain}</p>
      <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Main technologies">
        {p.tech.slice(0, 4).map((t) => (
          <li key={t} className="rounded border border-white/20 px-2 py-0.5 text-[0.7rem] text-white/80">
            {t}
          </li>
        ))}
      </ul>
    </button>
  );
}

function Modal({ index, onClose }: { index: number; onClose: () => void }) {
  const p = projects[index];
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", key);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={p.name}
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 30, opacity: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-white/15 bg-night p-6 md:p-9"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-lg hover:border-violet hover:text-violet"
        >
          <span aria-hidden>×</span>
        </button>
        <p className="font-display text-sm font-semibold text-violet-soft">{String(index + 1).padStart(2, "0")}</p>
        <h3 className="mt-1 pr-10 font-display text-2xl font-extrabold md:text-4xl">{p.name}</h3>
        <p className="mt-1 text-fog">{p.domain}</p>
        <div className="mt-6">
          <Art i={index} />
        </div>
        <p className="mt-6 leading-relaxed text-white/85">{p.summary}</p>
        <ul className="mt-5 space-y-3">
          {p.points.map((pt) => (
            <li key={pt} className="flex gap-3 text-sm leading-relaxed text-white/75 md:text-base">
              <span aria-hidden className="mt-[0.75em] h-px w-4 shrink-0 bg-violet" />
              <span>{pt}</span>
            </li>
          ))}
        </ul>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
          {p.tech.map((t) => (
            <li key={t} className="rounded-full border border-violet/50 px-3 py-1 text-xs text-violet-soft">
              {t}
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
}

export default function Work() {
  const [open, setOpen] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const wide = useMediaQuery("(min-width: 1024px)");
  const horizontal = wide && !reduced;

  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  // progress read straight from the DOM each scroll, so it stays right when layout above changes
  const scrollYProgress = useMotionValue(0);
  const [dwell, setDwell] = useState(0);
  const split = distance + dwell > 0 ? distance / (distance + dwell) : 1;
  const x = useTransform(scrollYProgress, [0, split, 1], [0, -distance, -distance]);

  useEffect(() => {
    if (!horizontal) return;
    const measure = () => {
      const t = track.current;
      const last = t?.lastElementChild as HTMLElement | null;
      if (!t || !last) return;
      const padRight = parseFloat(getComputedStyle(t).paddingRight) || 0;
      const end = last.offsetLeft + last.offsetWidth + padRight;
      setDistance(Math.max(0, Math.ceil(end - document.documentElement.clientWidth)));
      setDwell(Math.round(window.innerHeight * 0.3));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) {
      ro.observe(track.current);
      Array.from(track.current.children).forEach((c) => ro.observe(c));
    }
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);
    document.fonts?.ready.then(measure);
    return () => {
      window.removeEventListener("load", measure);
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [horizontal]);

  useEffect(() => {
    if (!horizontal) return;
    const update = () => {
      const el = section.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      scrollYProgress.set(total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [horizontal, distance, dwell, scrollYProgress]);

  const openAt = useCallback((i: number, el: HTMLElement) => {
    opener.current = el;
    setOpen(i);
  }, []);
  const close = useCallback(() => {
    setOpen(null);
    opener.current?.focus();
  }, []);

  const heading = (
    <h2 className="font-display text-[clamp(2.2rem,5vw,4.5rem)] font-semibold leading-[1.05]">
      My <span className="text-violet-soft">Work</span>
    </h2>
  );

  return (
    <>
      {horizontal ? (
        <section id="work" ref={section} style={{ height: `calc(${distance + dwell}px + 100vh)` }} className="relative">
          <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
            <div className="px-[7vw]">{heading}</div>
            <motion.div ref={track} style={{ x }} className="mt-10 flex w-max gap-14 px-[7vw]">
              {projects.map((p, i) => (
                <div key={p.name} className="w-[min(30rem,34vw)] shrink-0 border-l border-white/10 pl-6">
                  <Card p={p} i={i} onOpen={openAt} />
                </div>
              ))}
            </motion.div>
          </div>
        </section>
      ) : (
        <section id="work" className="relative px-6 py-24 md:px-[7vw]">
          {heading}
          <div className="mt-12 grid gap-14 md:grid-cols-2">
            {projects.map((p, i) => (
              <Card key={p.name} p={p} i={i} onOpen={openAt} />
            ))}
          </div>
        </section>
      )}
      <AnimatePresence>{open !== null && <Modal key="modal" index={open} onClose={close} />}</AnimatePresence>
    </>
  );
}
