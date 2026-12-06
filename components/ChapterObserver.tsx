"use client";

import { useEffect } from "react";
import { chapters, type ChapterId } from "@/content/site";
import { setState } from "@/lib/store";

/**
 * Watches the sections and records:
 *  - which chapter crosses the middle of the screen (activeChapter), and
 *  - data-seen on each section once it has been reached (drives text reveals).
 */
export function ChapterObserver() {
  useEffect(() => {
    const sections = chapters
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => !!el);

    const active = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setState({ activeChapter: e.target.id as ChapterId });
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );

    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.seen = "true";
            seen.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -25% 0px" },
    );

    sections.forEach((s) => {
      active.observe(s);
      seen.observe(s);
    });
    return () => {
      active.disconnect();
      seen.disconnect();
    };
  }, []);

  return null;
}
