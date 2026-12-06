"use client";

import { useEffect, useRef } from "react";
import { chapterById, ui } from "@/content/site";
import { setState, useStore } from "@/lib/store";

/**
 * One shared sheet for every chapter's deeper text.
 * Native <dialog> gives us focus trapping, Esc to close and an inert page.
 * Desktop: slides in from the right. Phone: rises from the bottom (CSS).
 */
export function MoreSheet() {
  const id = useStore((s) => s.sheetChapter);
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const chapter = id ? chapterById[id] : null;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (id && !dialog.open) {
      opener.current = document.activeElement as HTMLElement | null;
      dialog.showModal();
      document.documentElement.classList.add("sheet-open");
    } else if (!id && dialog.open) {
      dialog.close();
    }
  }, [id]);

  const onClose = () => {
    document.documentElement.classList.remove("sheet-open");
    setState({ sheetChapter: null });
    opener.current?.focus();
  };

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby="sheet-title"
      onClose={onClose}
      onClick={(e) => {
        // Click on the backdrop (the dialog element itself) closes.
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      {chapter && (
        <div className="sheet__body">
          <div className="sheet__top">
            <p className="label">
              {chapter.number} {chapter.name}
            </p>
            <button type="button" className="sheet__close" onClick={() => ref.current?.close()} autoFocus>
              {ui.close}
            </button>
          </div>
          <h2 id="sheet-title" className="sheet__title">
            {chapter.more.title}
          </h2>
          {chapter.more.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      )}
    </dialog>
  );
}
