"use client";

import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { ACESFilmicToneMapping } from "three";
import { measureStory, storyPosition } from "@/lib/story";
import { selectPaused, useStore } from "@/lib/store";
import { guessTier, quality } from "./config";
import { Scene } from "./Scene";

/**
 * The fixed full-screen 3D canvas behind the page.
 *
 * Rendering stops (frameloop "never") when:
 *  - a More sheet is open (the world pauses behind it), or
 *  - the hero film still fully covers the screen (nothing to see yet).
 * It renders for the first 1.5 s regardless, to compile shaders before reveal.
 */
export default function World() {
  const [tier] = useState(guessTier);
  const paused = useStore(selectPaused);
  const [warm, setWarm] = useState(true);
  const [visible, setVisible] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setWarm(false), 1500);
    const update = () => setVisible(storyPosition() > 0.3);
    const remeasure = () => {
      measureStory();
      update();
    };
    remeasure();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", remeasure);
    window.addEventListener("load", remeasure);
    const ro = new ResizeObserver(remeasure);
    ro.observe(document.body);
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", remeasure);
      window.removeEventListener("load", remeasure);
      ro.disconnect();
    };
  }, []);

  const q = quality[tier];
  const run = !paused && (warm || visible);

  return (
    <div className="world" data-ready={revealed || undefined} aria-hidden="true">
      <Canvas
        frameloop={run ? "always" : "never"}
        dpr={q.dpr}
        gl={{ antialias: q.antialias, powerPreference: "high-performance", toneMapping: ACESFilmicToneMapping }}
        camera={{ fov: 40, near: 0.3, far: 700, position: [12, 80, 172] }}
        onCreated={() => requestAnimationFrame(() => setRevealed(true))}
      >
        <Scene tier={tier} />
      </Canvas>
    </div>
  );
}
