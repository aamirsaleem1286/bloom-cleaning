"use client";

import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

/** How long the opening screen stays before the site slides in (keep in sync with globals.css). */
export const INTRO_MS = 2100;

/** Runs before the page paints: plays the intro once per visit, skips it after that. */
export const introScript = `try{var d=document.documentElement;if(sessionStorage.getItem('ct-intro')||matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('intro-seen')}else{d.classList.add('intro-play');sessionStorage.setItem('ct-intro','1')}}catch(e){document.documentElement.classList.add('intro-seen')}`;

/** True while the opening screen is playing, so page animations can wait for it. */
export function introDelay() {
  if (typeof document === "undefined") return 0;
  return document.documentElement.classList.contains("intro-play") ? INTRO_MS / 1000 - 0.45 : 0;
}

const BUBBLES = [
  { l: "12%", s: 18, d: 0.1 }, { l: "26%", s: 10, d: 0.5 }, { l: "38%", s: 26, d: 0.25 },
  { l: "55%", s: 14, d: 0.6 }, { l: "68%", s: 22, d: 0.15 }, { l: "80%", s: 12, d: 0.45 },
  { l: "90%", s: 16, d: 0.3 }, { l: "47%", s: 9, d: 0.75 },
];

export function IntroSplash() {
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const playing = document.documentElement.classList.contains("intro-play");
    const t = setTimeout(() => setGone(true), playing ? INTRO_MS + 100 : 0);
    return () => clearTimeout(t);
  }, []);
  if (gone) return null;

  return (
    <div className="intro-splash" aria-hidden="true" onClick={() => setGone(true)}>
      <div className="intro-bubbles">
        {BUBBLES.map((b, i) => (
          <span key={i} style={{ left: b.l, width: b.s, height: b.s, animationDelay: `${b.d}s` }} />
        ))}
      </div>
      <div className="intro-center">
        <span className="intro-ripple" />
        <span className="intro-ripple" style={{ animationDelay: "0.55s" }} />
        <span className="intro-logo">
          <Sparkles className="h-9 w-9" />
          <span className="intro-shine" />
        </span>
        <p className="intro-name font-display">
          <span>Crystal</span> <span className="text-brand">Touch</span>
        </p>
        <p className="intro-tag">Cleaning Services</p>
      </div>
    </div>
  );
}
