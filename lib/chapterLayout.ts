import type { ChapterId } from "@/content/site";

/**
 * Scroll length of each chapter, in viewport heights, when motion is allowed.
 * Longer chapters give the 3D camera more scroll to travel through (Step 2).
 * With reduced motion every chapter is just as tall as its content.
 */
export const chapterLength: Record<ChapterId, number> = {
  film: 1.6,
  fly: 2.4,
  map: 2.8,
  build: 2.4,
  see: 2,
  proof: 1.6,
  stay: 2,
  offer: 1.6,
};
