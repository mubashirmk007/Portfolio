"use client";

import { RefObject, useEffect } from "react";
import { useMotionValue } from "framer-motion";

/**
 * 0 to 1 progress of a tall sticky section, read from the DOM on every scroll.
 * Unlike framer's cached offsets it stays correct when layout above or inside changes.
 * start/end are viewport fractions where progress is 0 and 1 (defaults: sticky travel).
 */
export function useSectionProgress(ref: RefObject<HTMLElement>, mode: "sticky" | { start: number; end: number } = "sticky") {
  const progress = useMotionValue(0);
  useEffect(() => {
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      let p: number;
      if (mode === "sticky") {
        const total = r.height - vh;
        p = total > 0 ? -r.top / total : 0;
      } else {
        const from = r.top - vh * mode.start; // section top meets start line
        const to = r.bottom - vh * mode.end; // section bottom meets end line
        p = from === to ? 0 : -from / (to - from);
      }
      progress.set(Math.min(1, Math.max(0, p)));
    };
    update();
    const t1 = window.setTimeout(update, 150); // ref may mount after a media-query rerender
    const t2 = window.setTimeout(update, 800);
    const ro = new ResizeObserver(update);
    if (ref.current) ro.observe(ref.current);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      ro.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, progress, typeof mode === "string" ? mode : `${mode.start}-${mode.end}`]);
  return progress;
}
