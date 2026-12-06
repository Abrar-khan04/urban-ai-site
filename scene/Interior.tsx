"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Edges, useGLTF } from "@react-three/drei";
import {
  AdditiveBlending,
  CanvasTexture,
  Color,
  Mesh,
  MeshBasicMaterial,
  PointLight,
  SpriteMaterial,
} from "three";
import { floors } from "@/content/site";
import { damp } from "@/lib/story";
import { dracoPath, floorLevels, FLOOR_HEIGHT, models, palette, TOWER_WIDTH, type TowerConfig } from "./config";
import { world } from "./worldState";

/**
 * The inside of the chosen tower: four <Floor /> grey-boxes, the mint line
 * that connects them, and the amber "cost lights". Loaded as its own chunk
 * only when a tower is chosen (or the visitor scrolls toward the default one).
 */
export default function Interior({ tower, withLights }: { tower: TowerConfig; withLights: boolean }) {
  return (
    <group position={tower.position}>
      {floors.map((f, i) => (
        <Floor key={f.id} index={i} level={floorLevels[f.id]} withLight={withLights} />
      ))}
      <Connector />
    </group>
  );
}

// ─── Cost-light glow sprite (one shared radial texture) ───────────────────────
let glowTex: CanvasTexture | null = null;
function glowTexture() {
  if (glowTex) return glowTex;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.25, "rgba(255,255,255,0.55)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  glowTex = new CanvasTexture(c);
  return glowTex;
}

const amber = new Color(palette.amber);
const green = new Color(palette.greenLight);

/** Three cost lights per floor. Positions are local to the floor's base. */
const lightSpots: [number, number, number][] = [
  [-2.6, 2, -4.4],
  [2.8, 1.5, -3],
  [-3.5, 1.3, 2.8],
];

function CostLight({ floorIndex, position }: { floorIndex: number; position: [number, number, number] }) {
  const core = useRef<MeshBasicMaterial>(null);
  const halo = useRef<SpriteMaterial>(null);
  const tex = useMemo(glowTexture, []);
  const phase = useMemo(() => Math.random() * 6.28, []);

  useFrame(({ clock }) => {
    const glow = world.floorGlow[floorIndex];
    const fix = world.floorFix[floorIndex];
    const pulse = 0.9 + 0.1 * Math.sin(clock.elapsedTime * 1.6 + phase);
    if (core.current) {
      core.current.color.copy(amber).lerp(green, fix).multiplyScalar(0.45 + 0.55 * glow);
    }
    if (halo.current) {
      halo.current.color.copy(amber).lerp(green, fix);
      halo.current.opacity = (0.1 + 0.5 * glow) * pulse;
    }
  });

  return (
    <group position={position}>
      <mesh>
        <sphereGeometry args={[0.15, 16, 12]} />
        <meshBasicMaterial ref={core} color={palette.amber} toneMapped={false} />
      </mesh>
      <sprite scale={[3, 3, 1]} renderOrder={12}>
        <spriteMaterial
          ref={halo}
          map={tex}
          color={palette.amber}
          transparent
          opacity={0.4}
          depthWrite={false}
          depthTest={false}
          blending={AdditiveBlending}
          fog={false}
          toneMapped={false}
        />
      </sprite>
    </group>
  );
}

/** Grey-box block with a faint emissive outline so shapes read in the dark. */
function Block({ position, size, color }: { position: [number, number, number]; size: [number, number, number]; color: string }) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.6} metalness={0.35} />
      <Edges threshold={15} color={palette.mint} transparent opacity={0.28} toneMapped={false} />
    </mesh>
  );
}

// ─── <Floor /> ────────────────────────────────────────────────────────────────
export function Floor({ index, level, withLight }: { index: number; level: number; withLight: boolean }) {
  if (models.floor) return <FloorModel url={models.floor} index={index} level={level} />;

  const w = TOWER_WIDTH;
  const half = w / 2 - 0.5;
  return (
    <group position={[0, level, 0]}>
      {/* slab */}
      <Block position={[0, 0, 0]} size={[w - 0.4, 0.4, w - 0.4]} color="#2b3138" />
      {/* corner columns */}
      {[
        [-half, -half],
        [half, -half],
        [half, half],
        [-half, half],
      ].map(([x, z], i) => (
        <Block key={i} position={[x, FLOOR_HEIGHT / 2, z]} size={[0.5, FLOOR_HEIGHT, 0.5]} color="#3a414b" />
      ))}
      {/* service core: tucked in the back corner, out of the camera's line of sight */}
      <Block position={[3.6, FLOOR_HEIGHT / 2, -4.4]} size={[2.2, FLOOR_HEIGHT, 2.2]} color="#30363e" />
      {/* desks */}
      {[
        [-3.6, -0.6],
        [0.6, -1.4],
        [-3.8, 3.4],
        [3.2, 3.2],
      ].map(([x, z], i) => (
        <Block key={i} position={[x, 0.75, z]} size={[2.4, 1.1, 1.2]} color="#39414b" />
      ))}
      {lightSpots.map((p, i) => (
        <CostLight key={i} floorIndex={index} position={p} />
      ))}
      {withLight && <FloorLight index={index} />}
    </group>
  );
}

/** One real light per floor (high tier only): the amber/green wash on the room. */
function FloorLight({ index }: { index: number }) {
  const light = useRef<PointLight>(null);
  useFrame((_, dt) => {
    const l = light.current;
    if (!l) return;
    const target = 0.2 + 2.6 * world.floorGlow[index];
    l.intensity = damp(l.intensity, target, 8, Math.min(dt, 0.1));
    l.color.copy(amber).lerp(green, world.floorFix[index]);
  });
  return <pointLight ref={light} position={[0, 5, 0]} distance={20} decay={1.6} intensity={0} color={palette.amber} />;
}

function FloorModel({ url, level }: { url: string; index: number; level: number }) {
  useGLTF.setDecoderPath(dracoPath);
  const gltf = useGLTF(url, true);
  const clone = useMemo(() => gltf.scene.clone(true), [gltf]);
  return (
    <group position={[0, level, 0]}>
      <primitive object={clone} />
    </group>
  );
}

// ─── The mint line that connects the floors (03 BUILD) ────────────────────────
function Connector() {
  const bar = useRef<Mesh>(null);
  const top = floorLevels.sales + 6;
  const bottom = floorLevels.service + 1;
  const full = top - bottom;
  const mat = useRef<MeshBasicMaterial>(null);

  useFrame(() => {
    const b = bar.current;
    if (!b) return;
    const c = world.connect;
    b.visible = c > 0.001;
    // grows upward from the bottom floor
    b.scale.y = Math.max(0.0001, c);
    b.position.y = bottom + (full * c) / 2;
    if (mat.current) mat.current.opacity = 0.9;
  });

  return (
    <mesh ref={bar} position={[0, bottom, 0]} visible={false}>
      <boxGeometry args={[0.22, full, 0.22]} />
      <meshBasicMaterial ref={mat} color={palette.mint} transparent opacity={0.9} toneMapped={false} />
    </mesh>
  );
}
