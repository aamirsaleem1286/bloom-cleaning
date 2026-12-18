"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, MeshDistortMaterial, Sparkles, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";

function Bubble({ position, scale, speed, color, distort = 0.25 }: { position: [number, number, number]; scale: number; speed: number; color: string; distort?: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed + position[0]) * 0.18;
    ref.current.rotation.x = state.clock.elapsedTime * 0.15;
    ref.current.rotation.z = state.clock.elapsedTime * 0.1;
  });
  return (
    <Float speed={speed} rotationIntensity={0.4} floatIntensity={0.6}>
      <mesh ref={ref} position={position} scale={scale}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshDistortMaterial
          color={color}
          transparent
          opacity={0.55}
          roughness={0.05}
          metalness={0.1}
          distort={distort}
          speed={1.8}
          envMapIntensity={1.2}
        />
      </mesh>
    </Float>
  );
}

function GlassCore() {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.18;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.25) * 0.08;
  });
  return (
    <group ref={ref} position={[0.2, 0.1, 0]}>
      <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.8}>
        <mesh>
          <sphereGeometry args={[1.15, 64, 64]} />
          <MeshDistortMaterial
            color="#bfead8"
            transparent
            opacity={0.42}
            roughness={0.02}
            metalness={0.15}
            distort={0.18}
            speed={1.2}
            envMapIntensity={1.8}
          />
        </mesh>
        <mesh scale={0.72}>
          <sphereGeometry args={[1, 64, 64]} />
          <meshPhysicalMaterial color="#5fcfa3" transparent opacity={0.18} roughness={0.1} metalness={0.2} clearcoat={1} clearcoatRoughness={0.1} />
        </mesh>
        <mesh rotation={[Math.PI / 2.4, 0, 0]}>
          <torusGeometry args={[1.7, 0.035, 16, 120]} />
          <meshStandardMaterial color="#8fdcc0" metalness={0.6} roughness={0.2} transparent opacity={0.8} />
        </mesh>
        <mesh rotation={[Math.PI / 1.7, Math.PI / 4, 0]}>
          <torusGeometry args={[1.45, 0.02, 16, 120]} />
          <meshStandardMaterial color="#d7f5ea" metalness={0.5} roughness={0.25} transparent opacity={0.7} />
        </mesh>
      </Float>
    </group>
  );
}

function MiniBubbles() {
  const bubbles = useMemo(() => {
    const arr: { pos: [number, number, number]; scale: number; speed: number }[] = [];
    const seeds: [number, number, number][] = [
      [-2.4, 1.2, -1.2], [2.6, 0.9, -0.8], [-1.8, -1.2, -0.5], [2.2, -1.1, -1.4],
      [3.1, 0.2, -1.8], [-3.0, -0.2, -1.6], [1.4, 1.8, -1.5], [-0.8, 1.9, -1.1],
      [0.8, -1.9, -0.8], [-2.8, 0.8, -2.0], [3.3, -0.8, -2.2], [-1.2, -1.8, -1.3],
    ];
    seeds.forEach((p, i) => arr.push({ pos: p, scale: 0.08 + (i % 4) * 0.045, speed: 0.6 + (i % 5) * 0.12 }));
    return arr;
  }, []);
  return (
    <group>
      {bubbles.map((b, i) => (
        <Bubble key={i} position={b.pos} scale={b.scale} speed={b.speed} color={i % 2 === 0 ? "#d9f5ea" : "#aee6cd"} distort={0.15} />
      ))}
    </group>
  );
}

function Scene() {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    const mx = state.pointer.x * 0.25;
    const my = state.pointer.y * 0.15;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, mx, 0.03);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -my, 0.03);
  });
  return (
    <group ref={group}>
      <ambientLight intensity={0.9} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} color="#ffffff" />
      <pointLight position={[-4, 2, 3]} intensity={18} color="#9fe4c6" />
      <pointLight position={[4, -2, 2]} intensity={10} color="#d7fff0" />
      <GlassCore />
      <MiniBubbles />
      <Bubble position={[-2.1, 0.8, -0.4]} scale={0.42} speed={1.1} color="#c9efe1" distort={0.28} />
      <Bubble position={[2.5, -0.5, -0.6]} scale={0.32} speed={0.9} color="#b8e8d3" distort={0.3} />
      <Bubble position={[1.9, 1.4, -1]} scale={0.22} speed={1.3} color="#e8faf3" distort={0.2} />
      <Sparkles count={90} scale={[8, 5, 4]} size={2.2} speed={0.35} opacity={0.7} color="#9ddfc5" />
      <ContactShadows position={[0, -2.2, 0]} opacity={0.28} scale={10} blur={2.2} far={4} color="#5a8f7a" />
      <Environment preset="city" />
    </group>
  );
}

export default function HeroScene() {
  const reduced = useReducedMotion();
  if (reduced) {
    return (
      <div className="absolute inset-0 hero-mesh">
        <div className="absolute right-[10%] top-[20%] h-64 w-64 rounded-full bg-emerald-200/40 blur-3xl" />
        <div className="absolute right-[25%] top-[35%] h-40 w-40 rounded-full bg-white/70 blur-2xl" />
      </div>
    );
  }
  return (
    <div className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 6.2], fov: 45 }}
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
