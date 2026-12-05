"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/** Lavender cursor like the reference. Only on devices with a fine pointer; the native cursor returns if JS fails. */
export default function CursorDot() {
  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 520, damping: 38, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 520, damping: 38, mass: 0.4 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null;
      setHover(!!t?.closest("a, button, summary, [role='button'], input, textarea, label"));
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[100]"
    >
      <motion.div
        animate={{ scale: hover ? 1.9 : 1 }}
        transition={{ type: "spring", stiffness: 380, damping: 26 }}
        className="-ml-[11px] -mt-[11px] flex h-[22px] w-[22px] items-center justify-center rounded-full bg-violet-soft shadow-[0_0_24px_6px_rgba(139,124,255,0.55)]"
      >
        <span className="h-[6px] w-[6px] rounded-full bg-void" />
      </motion.div>
    </motion.div>
  );
}
