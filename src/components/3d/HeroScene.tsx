"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { introDelay } from "@/components/layout/IntroSplash";
import { RisingBubbles, Sparkle, StudioEnvironment, useBubbleMaterial, useGyro, useOnScreen, useSparkleGeometry, type Quality } from "./shared";

/** The big centre bubble: an iridescent soap bubble with orbiting rings and a soft mint core. */
function HeroBubble() {
  const ref = useRef<THREE.Group>(null);
  const shell = useBubbleMaterial("#e3f8ef", 0.4);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.y = t * 0.18;
    ref.current.rotation.x = Math.sin(t * 0.25) * 0.08;
    // slow "breathing" like a real bubble
    const b = 1 + Math.sin(t * 0.9) * 0.025;
    ref.current.scale.set(b, 1 / b, b);
  });
  return (
    <group ref={ref}>
      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.7}>
        <mesh material={shell}>
          <sphereGeometry args={[1.25, 96, 96]} />
        </mesh>
        <mesh scale={0.62}>
          <sphereGeometry args={[1, 48, 48]} />
          <meshPhysicalMaterial color="#5fcfa3" transparent opacity={0.22} roughness={0.15} clearcoat={1} emissive="#3fbf8f" emissiveIntensity={0.15} />
        </mesh>
        <mesh rotation={[Math.PI / 2.4, 0, 0]}>
          <torusGeometry args={[1.75, 0.03, 16, 160]} />
          <meshStandardMaterial color="#8fdcc0" metalness={0.7} roughness={0.18} transparent opacity={0.85} />
        </mesh>
        <mesh rotation={[Math.PI / 1.7, Math.PI / 4, 0]}>
          <torusGeometry args={[1.5, 0.018, 16, 160]} />
          <meshStandardMaterial color="#d7f5ea" metalness={0.6} roughness={0.2} transparent opacity={0.75} />
        </mesh>
      </Float>
    </group>
  );
}

function Scene({ quality }: { quality: Quality }) {
  const group = useRef<THREE.Group>(null);
  const sparkle = useSparkleGeometry();
  const small = useBubbleMaterial("#d9f5ea", 0.34);
  const mint = useBubbleMaterial("#c9f1df", 0.36);
  const high = quality === "high";
  const gyro = useGyro(!high);
  const popStart = useRef<number | null>(null);
  const base = useMemo(() => (high ? new THREE.Vector3(0.3, 0.1, 0) : new THREE.Vector3(0.35, 0.9, -0.3)), [high]);

  useFrame((state) => {
    const g = group.current;
    if (!g) return;
    // pop-in: the whole scene grows in with a little bounce once the opening screen has gone
    const now = performance.now() / 1000;
    if (popStart.current === null) popStart.current = Math.max(now, introDelay() + 0.15);
    const p = THREE.MathUtils.clamp((now - popStart.current) / 1.3, 0, 1);
    const c = 1.70158;
    const pop = p === 0 ? 0.0001 : 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2);
    g.scale.setScalar((high ? 1 : 0.9) * pop);
    // mouse parallax (desktop) + scroll depth: as you scroll down, the scene drifts up and turns away
    const scroll = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.2);
    // phones: tilt the phone (gyro) or drag a finger; desktop: move the mouse
    const g2 = gyro.current;
    const mx = (g2.active ? g2.x * 0.55 : state.pointer.x * 0.3) + (high ? 0 : Math.sin(state.clock.elapsedTime * 0.3) * 0.12);
    const my = g2.active ? g2.y * 0.35 : state.pointer.y * 0.18;
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, mx + scroll * 0.6, 0.05);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -my + scroll * 0.25, 0.05);
    g.position.y = THREE.MathUtils.lerp(g.position.y, base.y + scroll * 1.6, 0.08);
    g.position.z = THREE.MathUtils.lerp(g.position.z, base.z - scroll * 1.5, 0.08);
  });

  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 5, 5]} intensity={1.1} />
      <pointLight position={[-4, 2, 3]} intensity={16} color="#9fe4c6" />
      <group ref={group} position={base} scale={0.0001}>
        <HeroBubble />
        <Float speed={1.1} floatIntensity={0.8}>
          <mesh position={[-2.2, 0.9, -0.4]} scale={0.42} material={mint}>
            <sphereGeometry args={[1, 48, 48]} />
          </mesh>
        </Float>
        <Float speed={0.9} floatIntensity={0.9}>
          <mesh position={[2.4, -0.6, -0.6]} scale={0.33} material={small}>
            <sphereGeometry args={[1, 48, 48]} />
          </mesh>
        </Float>
        <Sparkle geometry={sparkle} position={[1.55, 1.25, 0.6]} scale={0.26} color="#5fd3a4" />
        <Sparkle geometry={sparkle} position={[-1.6, -1.15, 0.5]} scale={0.18} color="#9fe8c8" speed={1.3} />
        <Sparkle geometry={sparkle} position={[2.6, 0.7, -0.8]} scale={0.13} color="#ffffff" speed={0.8} />
        <RisingBubbles count={high ? 36 : 24} area={[9, 7, 3]} material={small} />
      </group>
      <Sparkles count={high ? 80 : 50} scale={[8, 5, 4]} size={2.2} speed={0.35} opacity={0.7} color="#9ddfc5" />
      {high && <ContactShadows position={[0, -2.3, 0]} opacity={0.22} scale={10} blur={2.4} far={4} color="#5a8f7a" frames={1} />}
      <StudioEnvironment />
    </>
  );
}

export default function HeroScene({ quality = "high" }: { quality?: Quality }) {
  const [ref, visible] = useOnScreen<HTMLDivElement>();
  return (
    <div ref={ref} className="absolute inset-0" aria-hidden="true">
      <Canvas
        frameloop={visible ? "always" : "never"}
        camera={{ position: [0, 0, 6.2], fov: 45 }}
        dpr={quality === "high" ? [1, 1.75] : [1, 1.5]}
        gl={{ antialias: quality === "high", alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        <Scene quality={quality} />
      </Canvas>
    </div>
  );
}
