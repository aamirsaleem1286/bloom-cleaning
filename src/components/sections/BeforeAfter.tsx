"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { images } from "@/config/images";

export function BeforeAfter() {
  const [pos, setPos] = useState(52);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const update = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.min(Math.max(clientX - rect.left, 0), rect.width);
    setPos((x / rect.width) * 100);
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    update(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    update(e.clientX);
  };
  const onPointerUp = () => { dragging.current = false; };

  return (
    <section className="section-pad bg-white overflow-hidden">
      <div className="container-shell">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <Reveal>
            <SectionHeading
              eyebrow="The Difference"
              title="See the Crystal Touch standard"
              description="We don't just tidy up — we transform spaces. Drag the slider to see how a professional clean brings a room back to life."
              align="left"
            />
            <div className="mt-8 space-y-4">
              {[
                "Detailed attention to every corner",
                "Stubborn grime and dust removed",
                "Fresh, welcoming finish you can feel",
              ].map((t) => (
                <div key={t} className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-brand" />
                  <span className="text-muted">{t}</span>
                </div>
              ))}
            </div>
            <p className="mt-8 text-xs text-muted/80">*Visualisation for demonstration purposes only.</p>
          </Reveal>

          <Reveal delay={0.15}>
            <div
              ref={containerRef}
              className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-emerald-900/10 border border-line select-none touch-none cursor-ew-resize"
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerLeave={onPointerUp}
            >
              <Image src={images.after} alt="Clean bright living room after professional cleaning" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              <div className="absolute top-4 right-4 rounded-full bg-white/90 backdrop-blur px-3 py-1.5 text-xs font-semibold text-brand-dark shadow">After</div>

              <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
                <div className="relative h-full w-full">
                  <Image src={images.before} alt="Room before professional cleaning" fill className="object-cover grayscale-[30%] brightness-[0.92] sepia-[10%]" sizes="(max-width: 1024px) 100vw, 50vw" />
                </div>
                <div className="absolute top-4 left-4 rounded-full bg-foreground/80 backdrop-blur px-3 py-1.5 text-xs font-semibold text-white shadow">Before</div>
              </div>

              <div className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.1)]" style={{ left: `${pos}%` }}>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white shadow-lg border border-line flex items-center justify-center text-brand">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m9 18-6-6 6-6"/><path d="m15 6 6 6-6 6"/></svg>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
