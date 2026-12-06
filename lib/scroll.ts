"use client";

import type Lenis from "lenis";

/**
 * Single shared Lenis instance (null when reduced motion is on, or before mount).
 * Use scrollToId() rather than touching Lenis directly so the reduced-motion
 * path keeps working.
 */
let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

export function getLenis() {
  return lenis;
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) {
    lenis.scrollTo(el, { duration: 1.2 });
  } else {
    el.scrollIntoView({ behavior: "auto", block: "start" });
  }
  history.replaceState(null, "", `#${id}`);
}
