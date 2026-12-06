"use client";

import { useSyncExternalStore } from "react";
import type { ChapterId, TowerId } from "@/content/site";

/**
 * Tiny global store shared by the HTML layer and (from Step 2) the 3D canvas.
 * No dependency needed; components subscribe with useStore(selector).
 */
export type SiteState = {
  /** Chapter currently filling most of the viewport. */
  activeChapter: ChapterId;
  /** Chapter whose "More" sheet is open, or null. The 3D world pauses while set. */
  sheetChapter: ChapterId | null;
  /** Tower the visitor chose in 01 FLY (its interior loads on demand). */
  selectedTower: TowerId | null;
  soundOn: boolean;
};

let state: SiteState = {
  activeChapter: "film",
  sheetChapter: null,
  selectedTower: null,
  soundOn: false,
};

const listeners = new Set<() => void>();

export function getState(): SiteState {
  return state;
}

export function setState(patch: Partial<SiteState>) {
  const next = { ...state, ...patch };
  if (Object.keys(patch).every((k) => next[k as keyof SiteState] === state[k as keyof SiteState])) return;
  state = next;
  listeners.forEach((l) => l());
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useStore<T>(selector: (s: SiteState) => T): T {
  return useSyncExternalStore(
    subscribe,
    () => selector(state),
    () => selector(state),
  );
}

/** True while anything should freeze the 3D world (e.g. a More sheet is open). */
export const selectPaused = (s: SiteState) => s.sheetChapter !== null;
