import type { ChapterId } from "@/content/site";

/**
 * THE CAMERA PATH. One array of keyframes, in scroll order.
 *
 *   chapter + t : where on the scroll this keyframe sits
 *                 (t = 0 → chapter starts, t = 1 → next chapter starts)
 *   position    : camera position
 *   target      : point the camera looks at
 *   fov         : optional vertical field of view in degrees (default 40)
 *
 * Coordinates are RELATIVE TO THE CHOSEN TOWER'S BASE CENTRE (front face
 * toward +z, width 12, floors: sales y 28–36, operations 20–28,
 * finance 12–20, service 4–12). If the visitor picks another tower, the
 * whole path glides over to it.
 *
 * The camera moves along a smooth curve through these points and eases
 * toward it every frame, so keyframes can be spaced unevenly.
 *
 * To replace with a path from Blender: sample the camera once per keyframe,
 * convert to this format (Blender Z-up → here Y-up: [x, z, -y]) and paste.
 */
export type CameraKeyframe = {
  chapter: ChapterId;
  t: number;
  position: [number, number, number];
  target: [number, number, number];
  fov?: number;
};

export const cameraPath: CameraKeyframe[] = [
  // 00 FILM: behind the hero still; the city is revealed as the film scrolls away.
  { chapter: "film", t: 0, position: [12, 80, 172], target: [0, 30, 0], fov: 38 },
  { chapter: "film", t: 0.5, position: [10, 66, 142], target: [0, 29, 0], fov: 38 },

  // 01 FLY: dusk city → glide in → through the wall of the chosen tower.
  { chapter: "fly", t: 0, position: [7, 52, 108], target: [0, 30, 0], fov: 40 },
  { chapter: "fly", t: 0.3, position: [3.5, 39, 56], target: [0, 32, 0], fov: 40 },
  { chapter: "fly", t: 0.55, position: [1.5, 33, 19], target: [0, 32, 0], fov: 42 },
  { chapter: "fly", t: 0.8, position: [1.2, 32.4, 5], target: [-1.5, 31, -6], fov: 50 },

  // 02 MAP: inside, moving down floor by floor (short drift-hold on each).
  { chapter: "map", t: 0, position: [3.6, 32.2, 3.8], target: [-2.6, 30, -4.4], fov: 52 },
  { chapter: "map", t: 0.12, position: [3.2, 31.8, 3.4], target: [-2.6, 29.6, -4.4], fov: 52 },
  { chapter: "map", t: 0.27, position: [3.6, 24.2, 3.8], target: [-2.6, 22, -4.4], fov: 52 },
  { chapter: "map", t: 0.38, position: [3.2, 23.8, 3.4], target: [-2.6, 21.6, -4.4], fov: 52 },
  { chapter: "map", t: 0.53, position: [3.6, 16.2, 3.8], target: [-2.6, 14, -4.4], fov: 52 },
  { chapter: "map", t: 0.64, position: [3.2, 15.8, 3.4], target: [-2.6, 13.6, -4.4], fov: 52 },
  { chapter: "map", t: 0.79, position: [3.6, 8.2, 3.8], target: [-2.6, 6, -4.4], fov: 52 },
  { chapter: "map", t: 0.9, position: [3.2, 7.8, 3.4], target: [-2.6, 5.6, -4.4], fov: 52 },

  // 03 BUILD: step back out through the wall to see all four floors connected.
  { chapter: "build", t: 0.15, position: [12, 14, 22], target: [0, 18, 0], fov: 44 },
  { chapter: "build", t: 0.5, position: [17, 20, 31], target: [0, 20, 0], fov: 42 },
  { chapter: "build", t: 0.85, position: [21, 23, 38], target: [0, 20, 0], fov: 42 },

  // 04 SEE: pull back to the whole clear tower against the dark city.
  { chapter: "see", t: 0.3, position: [34, 30, 66], target: [0, 22, 0], fov: 40 },
  { chapter: "see", t: 0.75, position: [42, 34, 86], target: [0, 23, 0], fov: 40 },

  // 05–07: holding shots for now; refined in Step 4.
  { chapter: "proof", t: 0.5, position: [30, 30, 100], target: [0, 24, 0], fov: 40 },
  { chapter: "stay", t: 0.5, position: [-22, 26, 96], target: [0, 26, 0], fov: 40 },
  { chapter: "offer", t: 0.2, position: [0, 22, 76], target: [0, 24, 0], fov: 40 },
  { chapter: "offer", t: 1, position: [0, 20, 66], target: [0, 24, 0], fov: 40 },
];

export const DEFAULT_FOV = 40;
