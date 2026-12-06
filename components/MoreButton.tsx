"use client";

import { ui, type ChapterId } from "@/content/site";
import { setState } from "@/lib/store";

export function MoreButton({ chapter, label }: { chapter: ChapterId; label: string }) {
  return (
    <button
      type="button"
      className="more-btn"
      aria-haspopup="dialog"
      aria-label={`${ui.more}: ${label}`}
      onClick={() => setState({ sheetChapter: chapter })}
    >
      <span aria-hidden="true" className="more-btn__plus">+</span>
      {ui.more}
    </button>
  );
}
