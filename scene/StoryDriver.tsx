"use client";

import { useFrame } from "@react-three/fiber";
import { floors } from "@/content/site";
import { at, clamp01, damp, smoothstep, storyPosition } from "@/lib/story";
import { floorLevels, type TowerConfig } from "./config";
import { world } from "./worldState";

/**
 * Runs first every frame: turns the scroll position into the shared numbers
 * (story position, which floors glow, which are fixed, how clear the tower is).
 * Everything scroll-driven is a pure function of `world.story`, so scrolling
 * backwards plays it all in reverse.
 */
export function StoryDriver({ tower }: { tower: TowerConfig }) {
  useFrame((_, dt) => {
    dt = Math.min(dt, 0.1);
    const s = storyPosition();
    world.story = s;

    // The camera path glides over to whichever tower is chosen.
    const [tx, , tz] = tower.position;
    if (world.towerPos.lengthSq() === 0) world.towerPos.set(tx, 0, tz);
    world.towerPos.x = damp(world.towerPos.x, tx, 2.4, dt);
    world.towerPos.z = damp(world.towerPos.z, tz, 2.4, dt);

    // The tower turns clear as the camera approaches, and stays clear.
    world.activeClear = smoothstep(at("fly", 0.45), at("fly", 0.85), s);

    // 02 MAP: cost lights glow as the camera passes their floor.
    const mapAmt =
      smoothstep(at("map", 0), at("map", 0.06), s) * (1 - smoothstep(at("map", 0.94), at("build", 0.08), s));
    const camY = world.camY;
    for (let i = 0; i < floors.length; i++) {
      const level = floorLevels[floors[i].id];
      const prox = 1 - smoothstep(2.5, 8, Math.abs(camY - (level + 4)));
      const target = 0.62 + (0.16 + 0.84 * prox - 0.62) * mapAmt;
      world.floorGlow[i] = damp(world.floorGlow[i], target, 8, dt);

      // 03 BUILD: floors turn from cost to fixed one after another (top to bottom).
      const a = 0.18 + i * 0.13;
      world.floorFix[i] = smoothstep(at("build", a), at("build", a + 0.24), s);
    }
    world.connect = smoothstep(at("build", 0.08), at("build", 0.62), s);
    world.dawn = clamp01(smoothstep(at("stay", 0.1), at("stay", 0.9), s));
  }, -10);

  return null;
}
