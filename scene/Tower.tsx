"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import {
  BufferGeometry,
  Float32BufferAttribute,
  LineBasicMaterial,
  Material,
  Mesh,
  MeshStandardMaterial,
  Object3D,
} from "three";
import { damp } from "@/lib/story";
import { dracoPath, FLOOR_HEIGHT, palette, TOWER_WIDTH, type TowerConfig } from "./config";

/**
 * <Tower />: a grey-box tower made of a dark shell, emissive edge lines and a
 * chrome cap. "Clear" (see-through) is faked: the shell's opacity drops and
 * the edges brighten. No glass, no transmission.
 *
 * To use a baked model: set `model` for this tower in scene/config.ts.
 * Name the outer-wall meshes "shell…" in Blender and they will fade like the
 * grey-box shell does; anything else in the file is left as authored.
 */
export function Tower({
  config,
  getClear,
}: {
  config: TowerConfig;
  /** Called every frame. 0 = solid, 1 = clear. */
  getClear: () => number;
}) {
  return (
    <group position={config.position} userData={{ towerId: config.id }}>
      {config.model ? (
        <TowerModel url={config.model} getClear={getClear} />
      ) : (
        <GreyBoxTower height={config.height} getClear={getClear} />
      )}
    </group>
  );
}

// ─── Edge lines: outline, floor rings and mullions, as one geometry ───────────
function edgeGeometry(height: number) {
  const w = TOWER_WIDTH / 2;
  const pts: number[] = [];
  const seg = (a: number[], b: number[]) => pts.push(...a, ...b);
  const corners = [
    [-w, -w],
    [w, -w],
    [w, w],
    [-w, w],
  ];
  // vertical corner edges
  for (const [x, z] of corners) seg([x, 0, z], [x, height, z]);
  // floor rings every FLOOR_HEIGHT (plus roof)
  for (let y = 0; y <= height + 0.01; y += FLOOR_HEIGHT) {
    for (let i = 0; i < 4; i++) {
      const [x1, z1] = corners[i];
      const [x2, z2] = corners[(i + 1) % 4];
      seg([x1, y, z1], [x2, y, z2]);
    }
  }
  // mullions on each face
  const step = TOWER_WIDTH / 4;
  for (let o = -w + step; o < w - 0.1; o += step) {
    seg([o, 0, w], [o, height, w]);
    seg([o, 0, -w], [o, height, -w]);
    seg([w, 0, o], [w, height, o]);
    seg([-w, 0, o], [-w, height, o]);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pts, 3));
  return g;
}

function GreyBoxTower({ height, getClear }: { height: number; getClear: () => number }) {
  const shell = useRef<MeshStandardMaterial>(null);
  const lines = useRef<LineBasicMaterial>(null);
  const clear = useRef(0);
  const edges = useMemo(() => edgeGeometry(height), [height]);
  useEffect(() => () => edges.dispose(), [edges]);

  useFrame((_, dt) => {
    clear.current = damp(clear.current, getClear(), 5, Math.min(dt, 0.1));
    const c = clear.current;
    if (shell.current) {
      shell.current.opacity = 0.96 - 0.89 * c;
      shell.current.emissiveIntensity = 0.5 * c; // green shown only as light
    }
    if (lines.current) lines.current.opacity = 0.22 + 0.7 * c;
  });

  return (
    <>
      {/* shell: drawn last, never writes depth, so the interior shows through when clear */}
      <mesh position={[0, height / 2, 0]} renderOrder={10}>
        <boxGeometry args={[TOWER_WIDTH, height, TOWER_WIDTH]} />
        <meshStandardMaterial
          ref={shell}
          color={palette.shell}
          emissive={palette.greenLight}
          emissiveIntensity={0}
          roughness={0.55}
          metalness={0.6}
          transparent
          opacity={0.96}
          depthWrite={false}
          side={2 /* DoubleSide */}
        />
      </mesh>
      <lineSegments geometry={edges} renderOrder={11}>
        <lineBasicMaterial ref={lines} color={palette.mint} transparent opacity={0.22} depthWrite={false} toneMapped={false} />
      </lineSegments>
      {/* chrome cap */}
      <mesh position={[0, height + 0.6, 0]}>
        <boxGeometry args={[TOWER_WIDTH + 0.6, 1.2, TOWER_WIDTH + 0.6]} />
        <meshStandardMaterial color="#c9ced6" metalness={1} roughness={0.18} />
      </mesh>
      {/* plinth */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[TOWER_WIDTH + 2.4, 1, TOWER_WIDTH + 2.4]} />
        <meshStandardMaterial color="#0f1114" metalness={0.8} roughness={0.35} />
      </mesh>
    </>
  );
}

function TowerModel({ url, getClear }: { url: string; getClear: () => number }) {
  useGLTF.setDecoderPath(dracoPath);
  const gltf = useGLTF(url, true);
  const shells = useMemo(() => {
    const list: Material[] = [];
    gltf.scene.traverse((o: Object3D) => {
      const m = o as Mesh;
      if (m.isMesh && m.name.toLowerCase().startsWith("shell")) {
        m.material = (m.material as Material).clone();
        m.material.transparent = true;
        m.material.depthWrite = false;
        m.renderOrder = 10;
        list.push(m.material);
      }
    });
    return list;
  }, [gltf]);
  const clear = useRef(0);

  useFrame((_, dt) => {
    clear.current = damp(clear.current, getClear(), 5, Math.min(dt, 0.1));
    for (const m of shells) m.opacity = 0.96 - 0.89 * clear.current;
  });

  return <primitive object={gltf.scene} />;
}
