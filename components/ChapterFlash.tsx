"use client";

import { useEffect, useRef, useState } from "react";
import { subscribe, getState } from "@/lib/store";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** Minimum gap between flashes, so a long jump never strobes (stays well under 3/s). */
const MIN_GAP_MS = 900;

/**
 * The one transition that marks every chapter change: a short colour-split
 * flash (a mint and a smoke band pulling apart from the centre line).
 * Purely decorative: aria-hidden, no pointer events, off for reduced motion.
 */
export function ChapterFlash() {
  const reduced = useReducedMotion();
  const [key, setKey] = useState(0);
  const last = useRef({ chapter: getState().activeChapter, at: 0 });

  useEffect(() => {
    if (reduced) return;
    return subscribe(() => {
      const { activeChapter } = getState();
      if (activeChapter === last.current.chapter) return;
      last.current.chapter = activeChapter;
      const now = performance.now();
      if (now - last.current.at < MIN_GAP_MS) return;
      last.current.at = now;
      setKey((k) => k + 1);
    });
  }, [reduced]);

  if (reduced || key === 0) return null;
  return (
    <div key={key} className="chapter-flash" aria-hidden="true">
      <span className="chapter-flash__a" />
      <span className="chapter-flash__b" />
    </div>
  );
}
