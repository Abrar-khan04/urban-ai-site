"use client";

import { chapters, ui } from "@/content/site";
import { useStore } from "@/lib/store";
import { scrollToId } from "@/lib/scroll";

/** 7 ticks for screens 01–07. Screen 00 (the film) sits before the first tick. */
const railChapters = chapters.filter((c) => c.id !== "film");

export function ProgressRail() {
  const active = useStore((s) => s.activeChapter);

  return (
    <nav className="rail" aria-label={ui.railLabel}>
      <ol>
        {railChapters.map((c) => {
          const current = c.id === active;
          return (
            <li key={c.id}>
              <a
                href={`#${c.id}`}
                className="rail__tick"
                aria-current={current ? "step" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId(c.id);
                }}
              >
                <span className="rail__label">
                  {c.number} {c.name}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
