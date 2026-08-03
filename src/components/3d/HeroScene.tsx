"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

const PARTICLE_COUNT = 140;

function FloatingParticles() {
  const ref = useRef<THREE.Points>(null!);

  // Generate particle positions with a seeded PRNG — Math.random is impure
  // and must not run during render (React Compiler purity rule).
  // We use a simple mulberry32 PRNG for deterministic, stable positions.
  const positions = (() => {
    let seed = 0x4e6d2a1;
    const rand = () => {
      seed |= 0;
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const arr = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      arr[i * 3]     = (rand() - 0.5) * 24;
      arr[i * 3 + 1] = (rand() - 0.5) * 14;
      arr[i * 3 + 2] = (rand() - 0.5) * 8 - 2;
    }
    return arr;
  })();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    ref.current.rotation.y = t * 0.03;
    ref.current.rotation.x = Math.sin(t * 0.018) * 0.1;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#818cf8"
        transparent
        opacity={0.65}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function WireframeGlobe() {
  const ref = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    ref.current.rotation.x = t * 0.012;
    ref.current.rotation.y = t * 0.022;
  });

  return (
    <mesh ref={ref} position={[5.5, -0.5, -5]}>
      <icosahedronGeometry args={[3.8, 1]} />
      <meshBasicMaterial color="#6366f1" wireframe transparent opacity={0.08} />
    </mesh>
  );
}

export default function HeroScene() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-10"
      style={{ height: "90vh", pointerEvents: "none" }}
    >
      <Canvas
        camera={{ position: [0, 0, 10], fov: 55 }}
        gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
        style={{ background: "transparent" }}
        dpr={[1, 1.5]}
      >
        <FloatingParticles />
        <WireframeGlobe />
      </Canvas>
    </div>
  );
}
