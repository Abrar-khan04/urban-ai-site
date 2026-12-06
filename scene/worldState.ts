import { Vector3 } from "three";
import { floors } from "@/content/site";

/**
 * Per-frame shared values for the 3D world. Plain mutable object (not React
 * state) so nothing re-renders 60 times a second. One driver component
 * (StoryDriver) writes it at the start of every frame; everything else reads.
 */
export const world = {
  /** Story position, in chapters (see lib/story.ts). */
  story: 0,
  /** Smoothed base position of the tower the camera path is attached to. */
  towerPos: new Vector3(),
  /** Camera height relative to the ground (updated by the camera rig). */
  camY: 40,
  /** Mouse / touch steering, each -1…1. */
  steer: { x: 0, y: 0 },
  /** 0…1: how much the active tower is see-through (flight, build, see). */
  activeClear: 0,
  /** Per floor (same order as `floors`): glow of the amber cost light, 0…1. */
  floorGlow: floors.map(() => 0.6),
  /** Per floor: 0 = cost (amber) … 1 = fixed (green light). */
  floorFix: floors.map(() => 0),
  /** 0…1: the mint line connecting the floors. */
  connect: 0,
  /** 0 = night … 1 = dawn (06 STAY, Step 4). */
  dawn: 0,
};
