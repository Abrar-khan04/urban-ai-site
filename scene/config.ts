import { towers, floors, type TowerId } from "@/content/site";

/**
 * Scene configuration: everything about the 3D world that isn't code.
 *
 * Units are metres-ish. The ground is y = 0. Each tower stands on its base
 * centre; its front face points toward +z (toward the visitor).
 */

// ─── Colours (brand palette; green appears only as light) ─────────────────────
export const palette = {
  cream: "#FFF9F2",
  green: "#0D3E35",
  mint: "#DDF1EC",
  black: "#0A0A0A",
  graphite: "#6E7180",
  smoke: "#D3D6E0",
  amber: "#E0A458",
  /** Light colour used for "fixed" floors: mint pushed toward green. Light only. */
  greenLight: "#9FE3CC",
  /** Warm dusk haze at the horizon. */
  haze: "#2a1d15",
  /** Fog colour (distant buildings dissolve into this). */
  fog: "#17120f",
  /** Grey-box surfaces. */
  shell: "#1a1d22",
  ground: "#0b0c0e",
} as const;

// ─── Model slots (swap grey-box for baked Blender .glb files) ─────────────────
/**
 * Set a path (e.g. "/models/tower-trading.glb") to replace a grey-box
 * component with a baked model. null = grey-box primitives.
 * Models are loaded only when first shown, and keep the same position,
 * hover and click behaviour as the grey-box they replace.
 */
export const models = {
  /** Interior floor shell (one model reused for all four floors). */
  floor: null as string | null,
  /** Offer-screen emblem (Step 4). */
  emblem: null as string | null,
  /** Background city (all filler buildings as one baked model). */
  city: null as string | null,
};

/** Where the Draco decoder lives (copied from three.js into /public/draco). */
export const dracoPath = "/draco/";

// ─── The five hero towers (01 FLY) ────────────────────────────────────────────
export type TowerConfig = {
  id: TowerId;
  /** Base centre, world space. */
  position: [number, number, number];
  height: number;
  /** Baked model for this tower's shell, or null for grey-box. */
  model: string | null;
};

/** Order and ids come from `towers` in content/site.ts. */
const towerLayout: Record<TowerId, Omit<TowerConfig, "id">> = {
  trading: { position: [-46, 0, -26], height: 52, model: null },
  "real-estate": { position: [-24, 0, 2], height: 42, model: null },
  healthcare: { position: [0, 0, 22], height: 44, model: null },
  hospitality: { position: [24, 0, 0], height: 48, model: null },
  logistics: { position: [46, 0, -28], height: 40, model: null },
};

/** Nearest tower to the visitor: the one the scroll-only path flies into. */
export const DEFAULT_TOWER: TowerId = "healthcare";

export const towerConfigs: TowerConfig[] = towers.map((t) => ({ id: t.id, ...towerLayout[t.id] }));

/** Footprint of a hero tower (square), and the interior floor layout. */
export const TOWER_WIDTH = 12;
export const FLOOR_HEIGHT = 8;
/** Base height (y) of each interior floor, in the order of `floors` (top → bottom). */
export const floorLevels: Record<(typeof floors)[number]["id"], number> = {
  sales: 28,
  operations: 20,
  finance: 12,
  service: 4,
};

// ─── Background city (dark filler) ────────────────────────────────────────────
export const city = {
  /** Half-size of the filler grid, and spacing between plots. */
  extent: 150,
  spacing: 14,
  /** Keep filler clear of the hero towers by this radius. */
  clearance: 16,
};

// ─── Quality tiers ────────────────────────────────────────────────────────────
/**
 * "high" for laptops/desktops, "low" for phones and weak GPUs.
 * Step 4 adds detect-gpu + PerformanceMonitor to pick and adjust the tier.
 */
export type Tier = "high" | "low";

export const quality: Record<Tier, { dpr: [number, number]; fillerDensity: number; pointLights: boolean; antialias: boolean }> = {
  high: { dpr: [1, 1.75], fillerDensity: 1, pointLights: true, antialias: true },
  low: { dpr: [1, 1.25], fillerDensity: 0.45, pointLights: false, antialias: false },
};

export function guessTier(): Tier {
  if (typeof window === "undefined") return "high";
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const small = Math.min(window.innerWidth, window.innerHeight) < 600;
  return coarse || small ? "low" : "high";
}
