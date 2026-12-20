"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false, loading: () => <div className="absolute inset-0 hero-mesh" /> });
const BubblesScene = dynamic(() => import("./BubblesScene"), { ssr: false, loading: () => <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 to-white" /> });

type Mode = "off" | "low" | "high";

function subscribe(cb: () => void) {
  window.addEventListener("resize", cb);
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => {
    window.removeEventListener("resize", cb);
    mq.removeEventListener("change", cb);
  };
}

let webgl: boolean | null = null;
function hasWebGL() {
  if (webgl === null) {
    try {
      const c = document.createElement("canvas");
      webgl = !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      webgl = false;
    }
  }
  return webgl;
}

/** "high" on desktop, a lighter "low" version on phones/tablets, "off" for reduced-motion users or no WebGL. */
function useSceneMode(): Mode {
  return useSyncExternalStore<Mode>(
    subscribe,
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !hasWebGL()) return "off";
      return window.matchMedia("(max-width: 768px)").matches ? "low" : "high";
    },
    () => "off"
  );
}

export function HeroSceneWrapper() {
  const mode = useSceneMode();
  if (mode === "off") {
    return (
      <div className="absolute inset-0 hero-mesh">
        <div className="absolute right-[8%] top-[18%] h-72 w-72 rounded-full bg-emerald-200/50 blur-3xl animate-float" />
        <div className="absolute right-[20%] bottom-[20%] h-48 w-48 rounded-full bg-teal-100/70 blur-2xl animate-float" style={{ animationDelay: "1.5s" }} />
        <div className="absolute left-[10%] top-[25%] h-32 w-32 rounded-full bg-white/80 blur-2xl" />
        <svg className="absolute right-[10%] top-[15%] w-[280px] sm:w-[360px] opacity-70" viewBox="0 0 400 400" fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="g1" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#9fdcc5" stopOpacity="0.35" />
            </radialGradient>
          </defs>
          <circle cx="200" cy="200" r="150" fill="url(#g1)" stroke="#bfead8" strokeWidth="1.5" />
          <circle cx="200" cy="200" r="105" fill="none" stroke="#cfeee0" strokeWidth="1" />
          <circle cx="140" cy="150" r="28" fill="white" fillOpacity="0.55" />
          <circle cx="290" cy="130" r="18" fill="#d9f5ea" fillOpacity="0.8" />
          <circle cx="300" cy="280" r="24" fill="#cfeee0" fillOpacity="0.7" />
          <circle cx="110" cy="290" r="14" fill="#e9f7f1" fillOpacity="0.9" />
          <path d="M80 200 A120 60 0 0 0 320 200" stroke="#a9dfc8" strokeWidth="2" fill="none" />
          <path d="M100 170 A120 60 0 0 1 300 170" stroke="#d3efe4" strokeWidth="1.5" fill="none" />
        </svg>
      </div>
    );
  }
  return <HeroScene quality={mode} />;
}

export function BubblesSceneWrapper() {
  const mode = useSceneMode();
  if (mode === "off") {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-[#eef8f4] via-[#f7fcfa] to-[#e8f5ef]">
        <div className="absolute top-10 right-10 h-48 w-48 rounded-full bg-emerald-200/40 blur-3xl animate-float" />
        <div className="absolute bottom-10 left-10 h-56 w-56 rounded-full bg-teal-100/50 blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      </div>
    );
  }
  return <BubblesScene quality={mode} />;
}
