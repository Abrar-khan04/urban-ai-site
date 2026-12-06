import { chapters, type ChapterId } from "@/content/site";

/**
 * "Story position": one number that says how far the visitor has scrolled
 * through the story, measured in chapters.
 *
 *   0.0 = top of 00 FILM, 1.0 = top of 01 FLY, 1.5 = halfway through 01 FLY …
 *
 * Everything scroll-driven in the 3D world (camera path, lights, the tower
 * turning clear) reads this value, so it always matches the HTML on screen,
 * and scrolling back simply plays everything in reverse.
 */

export const chapterOrder: ChapterId[] = chapters.map((c) => c.id);

/** Story position of a point inside a chapter (t = 0…1 through that chapter's scroll). */
export function at(chapter: ChapterId, t = 0): number {
  return chapterOrder.indexOf(chapter) + t;
}

let tops: number[] = [];
let heights: number[] = [];

/** Re-measure section offsets. Cheap; call on resize / layout change. */
export function measureStory() {
  tops = [];
  heights = [];
  for (const id of chapterOrder) {
    const el = document.getElementById(id);
    if (!el) return;
    const r = el.getBoundingClientRect();
    tops.push(r.top + window.scrollY);
    heights.push(r.height);
  }
}

/** Current story position from the window's scroll offset. */
export function storyPosition(scrollY = window.scrollY): number {
  if (tops.length !== chapterOrder.length) measureStory();
  const n = tops.length;
  if (n === 0) return 0;
  for (let i = 0; i < n; i++) {
    const end = tops[i] + heights[i];
    if (scrollY < end || i === n - 1) {
      const t = heights[i] > 0 ? (scrollY - tops[i]) / heights[i] : 0;
      return Math.min(n, Math.max(0, i + t));
    }
  }
  return n;
}

// ─── Small easing helpers shared by the scene ─────────────────────────────────

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

/** 0 before `a`, 1 after `b`, smooth in between. */
export function smoothstep(a: number, b: number, x: number) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

/** Frame-rate independent exponential damping toward `target`. */
export function damp(current: number, target: number, lambda: number, dt: number) {
  return current + (target - current) * (1 - Math.exp(-lambda * dt));
}
