"use client";

import { towers } from "@/content/site";
import { setState, useStore } from "@/lib/store";

/**
 * Keyboard / screen-reader path for choosing a company.
 * Mirrors clicking a tower in the 3D city (wired in Step 3).
 */
export function TowerPicker() {
  const selected = useStore((s) => s.selectedTower);
  return (
    <ul className="chips reveal" aria-label="Choose a company type">
      {towers.map((t) => (
        <li key={t.id}>
          <button
            type="button"
            className="chip"
            aria-pressed={selected === t.id}
            onClick={() => setState({ selectedTower: t.id })}
          >
            {t.label}
          </button>
        </li>
      ))}
    </ul>
  );
}
