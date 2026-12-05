"use client";

import { RefObject, useEffect, useState } from "react";

/** True while the element is within `margin` of the viewport. Used to pause WebGL canvases off screen. */
export function useInView(ref: RefObject<Element>, margin = "120px") {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin]);

  return inView;
}
