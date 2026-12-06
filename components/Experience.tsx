"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "@/lib/useReducedMotion";

// three.js and the scene are a separate chunk: they never block the first screen.
const World = dynamic(() => import("@/scene/World"), { ssr: false });

/**
 * Mounts the 3D world behind the page. Nothing is mounted for visitors who
 * prefer reduced motion (they get the 8 stills instead).
 */
export function Experience() {
  const reduced = useReducedMotion();
  if (reduced) return null;
  return <World />;
}
