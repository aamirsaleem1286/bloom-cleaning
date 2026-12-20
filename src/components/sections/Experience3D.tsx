import { Sparkles, Droplets, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { BubblesSceneWrapper } from "@/components/3d/SceneWrapper";
import { Button } from "@/components/ui/Button";

const perks = [
  { icon: Sparkles, title: "Detail-obsessed cleaning", desc: "We focus on the spots others miss for a truly fresh finish." },
  { icon: Droplets, title: "Safe & eco-friendly", desc: "Effective products that are gentle on people, pets, and surfaces." },
  { icon: ShieldCheck, title: "Trusted local team", desc: "SSM registered, experienced, and committed to your satisfaction." },
];

export function Experience3D() {
  return (
    <section className="section-pad bg-white overflow-hidden">
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-2 items-center">
          <Reveal className="relative">
            <div className="relative aspect-[4/4.5] sm:aspect-[4/4] rounded-[2rem] overflow-hidden border border-line shadow-[0_20px_60px_rgba(15,138,95,0.10)]">
              <BubblesSceneWrapper />
              <div className="absolute inset-0 bg-gradient-to-t from-white/70 via-transparent to-white/10 pointer-events-none" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="glass animate-orbit3d rounded-2xl p-5 sm:p-6 max-w-sm shadow-lg">
                  <p className="text-xs font-bold tracking-[0.18em] uppercase text-brand">The Crystal Touch Finish</p>
                  <p className="mt-2 font-display text-2xl text-foreground leading-tight">Freshness you can see. Comfort you can feel.</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <SectionHeading
              eyebrow="A Premium Clean"
              title="More than cleaning — it’s a fresh start"
              description="We bring a premium standard to everyday cleaning. Our team combines professional technique, eco-friendly products, and genuine care to make your space feel renewed."
              align="left"
            />
            <div className="mt-8 space-y-5">
              {perks.map((p) => {
                const Icon = p.icon;
                return (
                  <div key={p.title} className="flex gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-foreground">{p.title}</h3>
                      <p className="mt-1 text-sm text-muted leading-relaxed">{p.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-10">
              <Button href="/services">Explore Our Services</Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
