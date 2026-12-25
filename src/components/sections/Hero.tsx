"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Star, ShieldCheck, Leaf, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { HeroSceneWrapper } from "@/components/3d/SceneWrapper";
import { introDelay } from "@/components/layout/IntroSplash";
import { useState } from "react";

export function Hero() {
  const reduce = useReducedMotion();
  // wait for the opening screen (first visit only) before the hero animates in
  const [wait] = useState(introDelay);
  const anim = (d: number) => {
    const delay = d + wait;
    return reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        };
  };
  // headline lines swing up in 3D, like a card being turned toward you
  const line = (d: number) => {
    const delay = d + wait;
    return reduce
      ? {}
      : {
          initial: { opacity: 0, rotateX: -80, y: 30 },
          animate: { opacity: 1, rotateX: 0, y: 0 },
          transition: { duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] as const },
          style: { transformOrigin: "50% 100%", display: "block" },
        };
  };

  return (
    <section className="relative min-h-[100svh] flex items-center overflow-hidden pt-28 pb-16 hero-mesh">
      <div className="absolute inset-0 grain" />
      <div className="absolute inset-0 lg:left-[35%]">
        <HeroSceneWrapper />
      </div>
      {/* soft overlay to keep text readable */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#f6fbf9]/85 via-[#f6fbf9]/60 to-[#f6fbf9]/5 lg:from-[#f6fbf9] lg:via-[#f6fbf9]/92 lg:to-transparent pointer-events-none" />
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#fbfefd] to-transparent pointer-events-none" />

      <div className="container-shell relative z-10">
        <div className="max-w-2xl">
          <motion.div {...anim(0)} className="inline-flex items-center gap-2 rounded-full bg-white/80 border border-brand/15 px-4 py-2 shadow-sm backdrop-blur">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-soft text-brand">
              <Star className="h-3 w-3 fill-current" />
            </span>
            <span className="text-xs font-semibold tracking-wide text-brand-dark uppercase">Trusted Cleaning in KL & Selangor</span>
          </motion.div>

          <h1 className="mt-7 font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] leading-[1.06] tracking-tight text-foreground text-balance [perspective:900px]">
            <motion.span {...line(0.1)} className="block">A cleaner space,</motion.span>
            <motion.span {...line(0.25)} className="block text-brand">
              <span className="relative inline-block">
                a brighter day.
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2 left-0 h-3 w-full text-brand/40"
                  viewBox="0 0 300 12"
                  preserveAspectRatio="none"
                  fill="none"
                >
                  <motion.path
                    d="M2 9 C 60 2, 140 2, 190 6 S 270 11, 298 4"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={reduce ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.1, delay: wait + 1.1, ease: [0.65, 0, 0.35, 1] }}
                  />
                </svg>
              </span>
            </motion.span>
          </h1>

          <motion.p {...anim(0.2)} className="mt-7 flex items-start gap-3 text-xl sm:text-2xl font-semibold leading-snug text-foreground max-w-xl">
            <MapPin className="mt-0.5 h-6 w-6 shrink-0 text-brand sm:mt-1" aria-hidden="true" />
            <span>Professional home & office cleaning across Kuala Lumpur, Shah Alam & Selangor</span>
          </motion.p>
          <motion.p {...anim(0.25)} className="mt-4 text-lg leading-relaxed text-muted max-w-xl">
            {siteConfig.tagline} Delivered with care, eco-friendly products, and a satisfaction guarantee.
          </motion.p>

          <motion.div {...anim(0.3)} className="mt-9 flex flex-wrap items-center gap-4">
            <Button href="/contact#quote" size="lg">
              Get Free Quote <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href={siteConfig.whatsapp + "?text=" + encodeURIComponent("Hi Crystal Touch Cleaning Services, I would like to book a cleaning service.")} variant="outline" size="lg" external>
              Book via WhatsApp
            </Button>
          </motion.div>

          <motion.div {...anim(0.4)} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
            <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-brand" /> SSM Registered</span>
            <span className="inline-flex items-center gap-2"><Leaf className="h-4 w-4 text-brand" /> Eco-Friendly Products</span>
            <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4 text-brand" /> No Upfront Payment</span>
          </motion.div>

          <motion.div {...anim(0.5)} className="mt-12 flex items-center gap-6">
            <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand-dark shadow-sm">
              <Star className="h-6 w-6 text-brand fill-brand/20" />
              <span className="absolute -right-2 -top-2 rounded-full bg-brand px-2 py-0.5 text-[10px] font-bold text-white shadow">5+</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Trusted local cleaning team</p>
              <p className="text-xs text-muted">Serving Kuala Lumpur with 5+ years of experience</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
