"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { InstancedMesh, Matrix4, Object3D, Color } from "three";
import { useGLTF } from "@react-three/drei";
import { city, dracoPath, models, palette, quality, towerConfigs, type Tier } from "./config";

/**
 * The dark filler city around the five hero towers. Grey boxes, instanced
 * (two draw calls in total). To replace it with a baked model, set
 * `models.city` in scene/config.ts.
 */

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Block = { x: number; z: number; w: number; d: number; h: number; lit: number };

function makeBlocks(density: number): Block[] {
  const rand = mulberry32(7);
  const blocks: Block[] = [];
  for (let gx = -city.extent; gx <= city.extent; gx += city.spacing) {
    for (let gz = -city.extent - 40; gz <= city.extent; gz += city.spacing) {
      if (rand() > density) continue;
      const x = gx + (rand() - 0.5) * 4;
      const z = gz + (rand() - 0.5) * 4;
      const w = 5 + rand() * 5;
      const d = 5 + rand() * 5;

      // Keep clear of the hero towers and of the lane in front of each one (the flight path).
      let blocked = false;
      for (const t of towerConfigs) {
        const dx = x - t.position[0];
        const dz = z - t.position[2];
        if (Math.hypot(dx, dz) < city.clearance) blocked = true;
        if (Math.abs(dx) < 12 && dz > 0 && dz < 170) blocked = true;
      }
      if (blocked) continue;

      // Low near the camera lanes, taller toward the back so the skyline layers.
      const back = Math.max(0, -z - 50);
      const h = 6 + rand() ** 2 * (18 + back * 0.45);
      blocks.push({ x, z, w, d, h, lit: rand() });
    }
  }
  return blocks;
}

export function City({ tier }: { tier: Tier }) {
  if (models.city) return <CityModel url={models.city} />;
  return <GreyCity tier={tier} />;
}

function CityModel({ url }: { url: string }) {
  useGLTF.setDecoderPath(dracoPath);
  const gltf = useGLTF(url, true);
  return <primitive object={gltf.scene} />;
}

function GreyCity({ tier }: { tier: Tier }) {
  const bodies = useRef<InstancedMesh>(null);
  const lights = useRef<InstancedMesh>(null);
  const blocks = useMemo(() => makeBlocks(quality[tier].fillerDensity), [tier]);
  const lit = useMemo(() => blocks.filter((b) => b.lit > 0.62), [blocks]);

  useLayoutEffect(() => {
    const o = new Object3D();
    const m = new Matrix4();
    const c = new Color();
    const b = bodies.current;
    if (b) {
      blocks.forEach((k, i) => {
        o.position.set(k.x, k.h / 2, k.z);
        o.scale.set(k.w, k.h, k.d);
        o.updateMatrix();
        b.setMatrixAt(i, o.matrix);
        // slight variation in tone so the grid doesn't read as one flat slab
        c.set(palette.shell).multiplyScalar(0.7 + k.lit * 0.6);
        b.setColorAt(i, c);
      });
      b.instanceMatrix.needsUpdate = true;
      if (b.instanceColor) b.instanceColor.needsUpdate = true;
    }
    const l = lights.current;
    if (l) {
      lit.forEach((k, i) => {
        // a dim warm band of "lit floors" near the top of the building
        const bandY = k.h * (0.45 + (k.lit % 0.3));
        o.position.set(k.x, bandY, k.z);
        o.scale.set(k.w + 0.12, 0.5, k.d + 0.12);
        o.updateMatrix();
        l.setMatrixAt(i, m.copy(o.matrix));
      });
      l.instanceMatrix.needsUpdate = true;
    }
  }, [blocks, lit]);

  return (
    <group>
      {/* ground */}
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.02, -20]}>
        <planeGeometry args={[900, 900]} />
        <meshStandardMaterial color={palette.ground} roughness={0.95} metalness={0} />
      </mesh>
      <gridHelper args={[500, 70, "#1c2623", "#121816"]} position={[0, 0.02, -20]} />

      <instancedMesh ref={bodies} args={[undefined, undefined, blocks.length]} frustumCulled={false}>
        <boxGeometry />
        <meshStandardMaterial roughness={0.85} metalness={0.15} />
      </instancedMesh>

      <instancedMesh ref={lights} args={[undefined, undefined, lit.length]} frustumCulled={false}>
        <boxGeometry />
        <meshBasicMaterial color={palette.amber} transparent opacity={0.32} toneMapped={false} />
      </instancedMesh>
    </group>
  );
}
