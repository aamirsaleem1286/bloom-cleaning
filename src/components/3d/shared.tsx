"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

export type Quality = "high" | "low";

/** Small seeded random generator so bubble layouts are stable between renders. */
export function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Studio lighting built in code, so no HDR file is downloaded and soap-bubble reflections look crisp. */
export function StudioEnvironment() {
  return (
    <Environment resolution={64} frames={1}>
      <Lightformer form="rect" intensity={2.4} position={[0, 4, -6]} scale={[12, 3, 1]} color="#ffffff" />
      <Lightformer form="rect" intensity={1.6} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 3, 1]} color="#c9f4e2" />
      <Lightformer form="rect" intensity={1.4} position={[6, -1, 2]} rotation-y={-Math.PI / 2} scale={[8, 3, 1]} color="#e2f0ff" />
      <Lightformer form="ring" intensity={2} position={[2, 3, 4]} scale={2} color="#ffffff" />
    </Environment>
  );
}

/** A shiny, rainbow-tinted soap-bubble material (iridescence is cheap: no extra render pass). */
export function useBubbleMaterial(tint = "#ffffff", opacity = 0.32) {
  return useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: tint,
        transparent: true,
        opacity,
        roughness: 0.04,
        metalness: 0.05,
        iridescence: 1,
        iridescenceIOR: 1.33,
        iridescenceThicknessRange: [120, 900],
        clearcoat: 1,
        clearcoatRoughness: 0.05,
        envMapIntensity: 1.6,
        depthWrite: false,
        side: THREE.FrontSide,
      }),
    [tint, opacity]
  );
}

/** Four-point "sparkle" star used as a clean-shine accent. */
export function useSparkleGeometry() {
  return useMemo(() => {
    const s = new THREE.Shape();
    const outer = 1;
    const inner = 0.22;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 2;
      const r = i % 2 === 0 ? outer : inner;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) s.moveTo(x, y);
      else s.quadraticCurveTo(Math.cos(a - Math.PI / 8) * inner * 0.9, Math.sin(a - Math.PI / 8) * inner * 0.9, x, y);
    }
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.06, bevelSegments: 4, curveSegments: 10 });
    g.center();
    return g;
  }, []);
}

export function Sparkle({
  position,
  scale = 0.3,
  color = "#7fe0b8",
  speed = 1,
  geometry,
}: {
  position: [number, number, number];
  scale?: number;
  color?: string;
  speed?: number;
  geometry: THREE.BufferGeometry;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const phase = useMemo(() => (position[0] * 7.13 + position[1] * 3.7) % (Math.PI * 2), [position]);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed + phase;
    ref.current.rotation.y = t * 0.9;
    ref.current.rotation.z = Math.sin(t * 0.5) * 0.3;
    // gentle "twinkle": scale pulses like a glint of light
    const pulse = 0.85 + Math.pow(Math.max(0, Math.sin(t * 1.4)), 6) * 0.45;
    ref.current.scale.setScalar(scale * pulse);
    ref.current.position.y = position[1] + Math.sin(t * 0.8) * 0.12;
  });
  return (
    <mesh ref={ref} position={position} geometry={geometry} scale={scale}>
      <meshPhysicalMaterial color={color} metalness={0.55} roughness={0.12} clearcoat={1} clearcoatRoughness={0.05} emissive={color} emissiveIntensity={0.18} envMapIntensity={1.4} />
    </mesh>
  );
}

/**
 * Many small bubbles that drift upward and wobble, drawn as one instanced mesh (one draw call).
 */
export function RisingBubbles({
  count,
  area = [8, 6, 3],
  material,
  minScale = 0.05,
  maxScale = 0.22,
  speed = 0.35,
}: {
  count: number;
  area?: [number, number, number];
  material: THREE.Material;
  minScale?: number;
  maxScale?: number;
  speed?: number;
}) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const initial = useMemo(() => {
    const rnd = seeded(count * 131 + 7);
    return Array.from({ length: count }, () => ({
      x: (rnd() - 0.5) * area[0],
      y: (rnd() - 0.5) * area[1],
      z: (rnd() - 0.5) * area[2] - 1,
      s: minScale + rnd() * (maxScale - minScale),
      v: 0.5 + rnd() * 0.8,
      w: rnd() * Math.PI * 2,
    }));
  // eslint-disable-next-line react-hooks/exhaustive-deps -- area is compared by value
  }, [count, area[0], area[1], area[2], minScale, maxScale]);
  // live positions change every frame, so they live in a ref (not React state)
  const live = useRef(initial);
  useEffect(() => {
    live.current = initial.map((b) => ({ ...b }));
  }, [initial]);

  useFrame((state, delta) => {
    const mesh = ref.current;
    if (!mesh) return;
    const t = state.clock.elapsedTime;
    const half = area[1] / 2;
    const dt = Math.min(delta, 0.05);
    const data = live.current;
    for (let i = 0; i < data.length; i++) {
      const b = data[i];
      b.y += dt * speed * b.v;
      if (b.y > half + 0.5) {
        b.y = -half - 0.5;
        b.x = ((b.w * 977.3 + t) % 1 - 0.5) * area[0];
      }
      dummy.position.set(b.x + Math.sin(t * 0.9 + b.w) * 0.15, b.y, b.z);
      // soft squash-and-stretch so they feel like real soap bubbles
      const wob = 1 + Math.sin(t * 2.2 + b.w) * 0.05;
      dummy.scale.set(b.s * wob, b.s / wob, b.s);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, material, count]} frustumCulled={false}>
      <sphereGeometry args={[1, 24, 24]} />
    </instancedMesh>
  );
}

/**
 * Phone tilt (gyroscope) as a -1..1 value, so 3D scenes move when the phone is tilted.
 * On iPhone, permission is asked once on the first tap (Apple requires a tap for it).
 */
export function useGyro(enabled: boolean) {
  const tilt = useRef({ x: 0, y: 0, active: false });
  useEffect(() => {
    if (!enabled || typeof window === "undefined" || !("DeviceOrientationEvent" in window)) return;
    let base: { b: number; g: number } | null = null;
    const onOrient = (e: DeviceOrientationEvent) => {
      if (e.beta == null || e.gamma == null) return;
      if (!base) base = { b: e.beta, g: e.gamma };
      tilt.current.x = THREE.MathUtils.clamp((e.gamma - base.g) / 25, -1, 1);
      tilt.current.y = THREE.MathUtils.clamp(-(e.beta - base.b) / 25, -1, 1);
      tilt.current.active = true;
    };
    const DOE = DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> };
    const start = () => window.addEventListener("deviceorientation", onOrient);
    let asked = false;
    const askOnTap = () => {
      if (asked) return;
      asked = true;
      DOE.requestPermission?.().then((r) => r === "granted" && start()).catch(() => {});
    };
    if (typeof DOE.requestPermission === "function") window.addEventListener("touchend", askOnTap, { once: true });
    else start();
    return () => {
      window.removeEventListener("deviceorientation", onOrient);
      window.removeEventListener("touchend", askOnTap);
    };
  }, [enabled]);
  return tilt;
}

/** True while the element is on screen, so the canvas stops drawing when scrolled away (saves battery). */
export function useOnScreen<T extends Element>(rootMargin = "100px") {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);
  return [ref, visible] as const;
}
