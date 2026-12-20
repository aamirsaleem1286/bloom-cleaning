"use client";

import { useRef, useSyncExternalStore, type ReactNode, type PointerEvent } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  /** Max tilt in degrees. */
  max?: number;
  /** Show a soft light reflection that follows the cursor. */
  glare?: boolean;
  /** Corner radius of the glare layer, to match the card. */
  radius?: string;
};

const spring = { stiffness: 220, damping: 20, mass: 0.6 };

function subscribeTouch(cb: () => void) {
  const mq = window.matchMedia("(hover: none)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
/** Phones/tablets: no mouse hover. */
function useIsTouch() {
  return useSyncExternalStore(subscribeTouch, () => window.matchMedia("(hover: none)").matches, () => false);
}

/**
 * Wraps a card and tilts it in 3D toward the mouse, with a soft moving shine.
 * On phones the card also rocks gently in 3D as it scrolls past, and tilts toward a finger press.
 * Does nothing for reduced-motion users.
 * Children can pop forward with the `tilt-pop` class (see globals.css).
 */
export function Tilt({ children, className, max = 9, glare = true, radius = "1.5rem" }: Props) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const touch = useIsTouch();
  // scroll-linked rock: tipped back when entering from below, flat in the middle, tipped forward when leaving
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scrollTilt = useTransform(scrollYProgress, [0, 0.5, 1], touch ? [max * 1.4, 0, -max * 1.4] : [0, 0, 0]);
  const pointerX = useTransform(py, [0, 1], [max, -max]);
  const rotateX = useSpring(useTransform(() => pointerX.get() + scrollTilt.get()), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), spring);
  const gx = useTransform(px, (v) => `${v * 100}%`);
  const gy = useTransform(py, (v) => `${v * 100}%`);
  const glareOpacity = useSpring(0, { stiffness: 200, damping: 25 });
  const background = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,0.55), rgba(255,255,255,0) 55%)`;

  if (reduce) return <div className={className}>{children}</div>;

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
    glareOpacity.set(1);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
    glareOpacity.set(0);
  };

  return (
    <div className={cn("[perspective:1100px]", className)}>
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerDown={onMove}
        onPointerLeave={onLeave}
        onPointerUp={onLeave}
        onPointerCancel={onLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative h-full"
      >
        {children}
        {glare && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 mix-blend-soft-light"
            style={{ background, opacity: glareOpacity, borderRadius: radius }}
          />
        )}
      </motion.div>
    </div>
  );
}
