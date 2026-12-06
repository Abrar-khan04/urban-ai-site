"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { PerspectiveCamera, Vector3 } from "three";
import { at, damp } from "@/lib/story";
import { cameraPath, DEFAULT_FOV } from "./cameraPath";
import { world } from "./worldState";

/**
 * Plays the camera path (scene/cameraPath.ts) against the scroll position.
 *
 * Between keyframes the camera follows a smooth curve (cubic Hermite with
 * finite-difference tangents), then eases toward that point each frame so
 * jumps from the progress rail glide instead of cutting.
 * The mouse (or a finger drag on phones) steers a few degrees either way.
 */

// Flatten keyframes once: [px,py,pz, tx,ty,tz, fov]
const keys = cameraPath
  .map((k) => ({ s: at(k.chapter, k.t), v: [...k.position, ...k.target, k.fov ?? DEFAULT_FOV] }))
  .sort((a, b) => a.s - b.s);

const tangents = keys.map((_, i) => {
  const a = keys[Math.max(0, i - 1)];
  const b = keys[Math.min(keys.length - 1, i + 1)];
  const ds = b.s - a.s || 1;
  return a.v.map((_, c) => (b.v[c] - a.v[c]) / ds);
});

const out = new Array(7).fill(0);

function sample(s: number) {
  if (s <= keys[0].s) {
    for (let c = 0; c < 7; c++) out[c] = keys[0].v[c];
    return out;
  }
  const last = keys.length - 1;
  if (s >= keys[last].s) {
    for (let c = 0; c < 7; c++) out[c] = keys[last].v[c];
    return out;
  }
  let i = 0;
  while (i < last - 1 && s > keys[i + 1].s) i++;
  const k0 = keys[i];
  const k1 = keys[i + 1];
  const dt = k1.s - k0.s;
  const t = (s - k0.s) / dt;
  const t2 = t * t;
  const t3 = t2 * t;
  const h00 = 2 * t3 - 3 * t2 + 1;
  const h10 = t3 - 2 * t2 + t;
  const h01 = -2 * t3 + 3 * t2;
  const h11 = t3 - t2;
  for (let c = 0; c < 7; c++) {
    out[c] = h00 * k0.v[c] + h10 * dt * tangents[i][c] + h01 * k1.v[c] + h11 * dt * tangents[i + 1][c];
  }
  return out;
}

const pos = new Vector3();
const look = new Vector3();
const initialised = { current: false };

export function CameraRig() {
  const camera = useThree((s) => s.camera) as PerspectiveCamera;
  const size = useThree((s) => s.size);

  const lookNow = useMemo(() => new Vector3(), []);
  const lastLift = useRef(-1);

  // Steering: mouse on desktop, finger drag on phones (page still scrolls).
  useEffect(() => {
    let tx = 0;
    let ty = 0;
    const onMouse = (e: MouseEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    let startX = 0;
    let startY = 0;
    const onTouchStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    };
    const onTouchMove = (e: TouchEvent) => {
      const dx = (e.touches[0].clientX - startX) / (window.innerWidth * 0.5);
      const dy = (e.touches[0].clientY - startY) / (window.innerHeight * 0.5);
      tx = Math.max(-1, Math.min(1, dx));
      ty = Math.max(-1, Math.min(1, dy * 0.4));
    };
    const onTouchEnd = () => {
      tx = 0;
      ty = 0;
    };
    window.addEventListener("mousemove", onMouse, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    let raf = 0;
    const tick = () => {
      world.steer.x += (tx - world.steer.x) * 0.06;
      world.steer.y += (ty - world.steer.y) * 0.06;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
    };
  }, []);

  useFrame((_, dt) => {
    dt = Math.min(dt, 0.1);
    const v = sample(world.story);
    pos.set(v[0] + world.towerPos.x, v[1], v[2] + world.towerPos.z);
    look.set(v[3] + world.towerPos.x, v[4], v[5] + world.towerPos.z);

    if (!initialised.current) {
      camera.position.copy(pos);
      lookNow.copy(look);
      initialised.current = true;
    } else {
      const k = 7;
      camera.position.x = damp(camera.position.x, pos.x, k, dt);
      camera.position.y = damp(camera.position.y, pos.y, k, dt);
      camera.position.z = damp(camera.position.z, pos.z, k, dt);
      lookNow.x = damp(lookNow.x, look.x, k, dt);
      lookNow.y = damp(lookNow.y, look.y, k, dt);
      lookNow.z = damp(lookNow.z, look.z, k, dt);
    }
    world.camY = camera.position.y;

    camera.lookAt(lookNow);
    // Steering: a few degrees, enough to feel alive without losing the path.
    camera.rotateY(-world.steer.x * 0.06);
    camera.rotateX(-world.steer.y * 0.035);

    // Wider screens look narrower; portrait phones need a wider field to keep the tower in frame.
    const aspect = size.width / size.height;
    const fov = aspect < 1 ? v[6] * Math.min(1.7, 1 / Math.max(aspect, 0.5) ** 0.6) : v[6];
    // On portrait phones the text block fills the lower half, so lift the 3D subject into the upper half.
    const lift = aspect < 1 ? 0.16 : 0;
    if (Math.abs(camera.fov - fov) > 0.01 || camera.aspect !== aspect || lift !== lastLift.current) {
      camera.fov = fov;
      if (lift) camera.setViewOffset(size.width, size.height, 0, size.height * lift, size.width, size.height);
      else camera.clearViewOffset();
      lastLift.current = lift;
      camera.updateProjectionMatrix();
    }
  }, -5);

  return null;
}
