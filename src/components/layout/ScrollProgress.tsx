"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

/** Thin brand-coloured bar at the very top that fills as the page is scrolled. */
export function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-emerald-300 via-brand to-brand-dark pointer-events-none"
      style={{ scaleX: reduce ? scrollYProgress : scaleX }}
    />
  );
}
