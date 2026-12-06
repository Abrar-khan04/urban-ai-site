"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { BackSide, Color, Fog, PMREMGenerator, ShaderMaterial } from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { palette } from "./config";
import { world } from "./worldState";

/**
 * Dusk sky: dark above, warm haze at the horizon. A single gradient dome,
 * no textures. `world.dawn` (06 STAY) lerps night → dawn.
 */
const nightTop = new Color("#05080a");
const nightMid = new Color("#0d1417");
const nightHorizon = new Color("#2a1d15");
const dawnTop = new Color("#1b2c36");
const dawnMid = new Color("#7a6a62");
const dawnHorizon = new Color("#e9b784");

export function Sky() {
  const scene = useThree((s) => s.scene);
  const gl = useThree((s) => s.gl);
  const mat = useRef<ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTop: { value: nightTop.clone() },
      uMid: { value: nightMid.clone() },
      uHorizon: { value: nightHorizon.clone() },
    }),
    [],
  );

  // Fog: far buildings dissolve into the horizon colour.
  useEffect(() => {
    scene.fog = new Fog(palette.fog, 90, 340);
    return () => {
      scene.fog = null;
    };
  }, [scene]);

  // Chrome accents need something to reflect: a small built-in room, no download.
  useEffect(() => {
    const pmrem = new PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = 0.28;
    return () => {
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  useFrame(() => {
    const d = world.dawn;
    uniforms.uTop.value.copy(nightTop).lerp(dawnTop, d);
    uniforms.uMid.value.copy(nightMid).lerp(dawnMid, d);
    uniforms.uHorizon.value.copy(nightHorizon).lerp(dawnHorizon, d);
    if (scene.fog) (scene.fog as Fog).color.copy(uniforms.uHorizon.value).multiplyScalar(0.62);
  });

  return (
    <mesh renderOrder={-10} frustumCulled={false}>
      <sphereGeometry args={[480, 24, 16]} />
      <shaderMaterial
        ref={mat}
        side={BackSide}
        depthWrite={false}
        fog={false}
        uniforms={uniforms}
        vertexShader={/* glsl */ `
          varying float vH;
          void main() {
            vH = normalize(position).y;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={/* glsl */ `
          uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uHorizon;
          varying float vH;
          void main() {
            float h = clamp(vH, 0.0, 1.0);
            vec3 c = mix(uHorizon, uMid, smoothstep(0.0, 0.18, h));
            c = mix(c, uTop, smoothstep(0.12, 0.7, h));
            gl_FragColor = vec4(c, 1.0);
            #include <colorspace_fragment>
          }
        `}
      />
    </mesh>
  );
}
