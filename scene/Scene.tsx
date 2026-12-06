"use client";

import { lazy, Suspense, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { at } from "@/lib/story";
import { useStore } from "@/lib/store";
import { DEFAULT_TOWER, quality, towerConfigs, type Tier } from "./config";
import { CameraRig } from "./CameraRig";
import { City } from "./City";
import { Sky } from "./Sky";
import { StoryDriver } from "./StoryDriver";
import { Tower } from "./Tower";
import { world } from "./worldState";

// The interior is its own chunk: it only downloads once a tower is chosen
// (or the visitor scrolls toward the default one).
const Interior = lazy(() => import("./Interior"));

export function Scene({ tier }: { tier: Tier }) {
  const selected = useStore((s) => s.selectedTower);
  const activeId = selected ?? DEFAULT_TOWER;
  const active = towerConfigs.find((t) => t.id === activeId) ?? towerConfigs[0];

  // Mount the interior shortly before the camera reaches the wall; keep it after.
  const [showInterior, setShowInterior] = useState(false);
  const shown = useRef(false);
  useFrame(() => {
    if (!shown.current && (selected || world.story > at("fly", 0.15))) {
      shown.current = true;
      setShowInterior(true);
    }
  });

  return (
    <>
      <StoryDriver tower={active} />
      <CameraRig />
      <Sky />

      {/* dusk light: cool sky fill, low warm sun from the horizon */}
      <hemisphereLight args={["#3b4b52", "#1a120c", 0.9]} />
      <directionalLight position={[-120, 26, -160]} intensity={1.8} color="#ffb877" />
      <directionalLight position={[90, 60, 120]} intensity={0.35} color="#9fb6c4" />

      <City tier={tier} />
      {towerConfigs.map((t) => (
        <Tower key={t.id} config={t} getClear={() => (t.id === active.id ? world.activeClear : 0)} />
      ))}

      {showInterior && (
        <Suspense fallback={null}>
          <Interior tower={active} withLights={quality[tier].pointLights} />
        </Suspense>
      )}
    </>
  );
}
