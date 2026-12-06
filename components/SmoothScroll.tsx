"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { setLenis } from "@/lib/scroll";
import { subscribe, getState } from "@/lib/store";

/**
 * Lenis smooths the wheel only. It never changes scroll speed
 * (wheelMultiplier 1) and leaves touch scrolling native (syncTouch false).
 * Off entirely for reduced motion.
 */
export function SmoothScroll() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      wheelMultiplier: 1,
      smoothWheel: true,
      syncTouch: false,
      anchors: true,
    });
    setLenis(lenis);

    // Freeze page scroll while a More sheet is open.
    const unsub = subscribe(() => {
      if (getState().sheetChapter) lenis.stop();
      else lenis.start();
    });

    return () => {
      unsub();
      setLenis(null);
      lenis.destroy();
    };
  }, [reduced]);

  return null;
}
