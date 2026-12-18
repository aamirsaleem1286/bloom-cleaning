"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles, MeshDistortMaterial, Environment } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";

function FloatingBubble({ p, s, c }: { p: [number, number, number]; s: number; c: string }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.position.y = p[1] + Math.sin(state.clock.elapsedTime * 0.6 + p[0] * 1.3) * 0.25;
    ref.current.position.x = p[0] + Math.cos(state.clock.elapsedTime * 0.25 + p[1]) * 0.08;
  });
  return (
    <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.5}>
      <mesh ref={ref} position={p} scale={s}>
        <sphereGeometry args={[1, 48, 48]} />
        <MeshDistortMaterial color={c} transparent opacity={0.45} roughness={0.05} metalness={0.1} distort={0.2} speed={1.5} />
      </mesh>
    </Float>
  );
}

function BScene() {
  const group = useRef<THREE.Group>(null);
  const items = useMemo(() => [
    { p: [-2.2, 0.6, 0] as [number,number,number], s: 0.9, c: "#bfead8" },
    { p: [2.1, -0.4, -0.5] as [number,number,number], s: 0.7, c: "#d4f3e7" },
    { p: [0.2, 1.2, -1] as [number,number,number], s: 0.45, c: "#a9e2ca" },
    { p: [-0.8, -1.1, -0.3] as [number,number,number], s: 0.35, c: "#e6faf3" },
    { p: [2.8, 1.0, -1.2] as [number,number,number], s: 0.28, c: "#c8ecde" },
    { p: [-2.8, -0.8, -1.1] as [number,number,number], s: 0.3, c: "#dff7ee" },
  ], []);
  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.12) * 0.12;
  });
  return (
    <group ref={group}>
      <ambientLight intensity={1} />
      <directionalLight position={[4, 5, 4]} intensity={1.1} />
      <pointLight position={[-3, 2, 2]} intensity={12} color="#9fe4c6" />
      {items.map((it, i) => <FloatingBubble key={i} p={it.p} s={it.s} c={it.c} />)}
      <Sparkles count={70} scale={[7, 4, 3]} size={2} speed={0.3} opacity={0.6} color="#a7e2c9" />
      <Environment preset="city" />
    </group>
  );
}

export default function BubblesScene() {
  const reduced = useReducedMotion();
  if (reduced) return <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 to-white" />;
  return (
    <div className="absolute inset-0">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
        <BScene />
      </Canvas>
    </div>
  );
}
