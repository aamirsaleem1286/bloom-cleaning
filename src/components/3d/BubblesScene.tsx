"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { RisingBubbles, Sparkle, StudioEnvironment, useBubbleMaterial, useGyro, useOnScreen, useSparkleGeometry, type Quality } from "./shared";

const BIG: { p: [number, number, number]; s: number }[] = [
  { p: [-1.9, 0.5, 0], s: 0.95 },
  { p: [1.9, -0.5, -0.5], s: 0.72 },
  { p: [0.3, 1.3, -1], s: 0.45 },
  { p: [-0.6, -1.2, -0.3], s: 0.36 },
];

function BScene({ quality }: { quality: Quality }) {
  const group = useRef<THREE.Group>(null);
  const shell = useBubbleMaterial("#d6f5e8", 0.42);
  const mint = useBubbleMaterial("#a9e2ca", 0.36);
  const sparkle = useSparkleGeometry();
  const high = quality === "high";
  const gyro = useGyro(!high);

  useFrame((state) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const gy = gyro.current;
    const px = gy.active ? gy.x * 0.5 : state.pointer.x * 0.25;
    const py = gy.active ? gy.y * 0.3 : state.pointer.y * 0.15;
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, Math.sin(t * 0.12) * 0.15 + px, 0.05);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -py, 0.05);
  });

  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 5, 4]} intensity={1.1} />
      <pointLight position={[-3, 2, 2]} intensity={12} color="#9fe4c6" />
      <group ref={group}>
        {BIG.map((b, i) => (
          <Float key={i} speed={1 + i * 0.15} rotationIntensity={0.3} floatIntensity={0.6}>
            <mesh position={b.p} scale={b.s} material={i % 2 ? mint : shell}>
              <sphereGeometry args={[1, high ? 64 : 32, high ? 64 : 32]} />
            </mesh>
          </Float>
        ))}
        <Sparkle geometry={sparkle} position={[0.9, 0.2, 0.8]} scale={0.24} color="#5fd3a4" />
        <Sparkle geometry={sparkle} position={[-2.4, -1.3, 0.4]} scale={0.15} color="#ffffff" speed={1.2} />
        <RisingBubbles count={high ? 26 : 18} area={[7, 5, 2]} material={mint} maxScale={0.16} speed={0.3} />
      </group>
      <Sparkles count={high ? 60 : 24} scale={[7, 4, 3]} size={2} speed={0.3} opacity={0.6} color="#a7e2c9" />
      <StudioEnvironment />
    </>
  );
}

export default function BubblesScene({ quality = "high" }: { quality?: Quality }) {
  const [ref, visible] = useOnScreen<HTMLDivElement>();
  return (
    <div ref={ref} className="absolute inset-0" aria-hidden="true">
      <Canvas
        frameloop={visible ? "always" : "never"}
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={quality === "high" ? [1, 1.5] : [1, 1.25]}
        gl={{ antialias: quality === "high", alpha: true }}
      >
        <BScene quality={quality} />
      </Canvas>
    </div>
  );
}
