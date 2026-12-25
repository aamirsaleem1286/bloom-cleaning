import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Tilt } from "@/components/ui/Tilt";
import { images } from "@/config/images";
import { siteConfig } from "@/config/site";

const points = [
  "Professional, trained cleaning staff",
  "Eco-friendly and safe cleaning products",
  "Flexible scheduling across Kuala Lumpur, Shah Alam & Selangor",
  "No upfront payment required",
  "Residential and commercial expertise",
  "Satisfaction guaranteed on every job",
];

export function AboutPreview() {
  return (
    <section className="section-pad bg-[#fbfefd] overflow-hidden">
      <div className="container-shell">
        <div className="grid gap-12 lg:gap-16 lg:grid-cols-2 items-center">
          <Reveal className="relative">
            <Tilt max={6} radius="2rem" className="max-w-lg mx-auto lg:mx-0">
            <div className="tilt-3d relative aspect-[4/5]">
              <div className="absolute -inset-4 bg-brand-soft/60 rounded-[2rem] [transform:translateZ(-40px)_rotate(-2deg)]" />
              <div className="relative h-full w-full rounded-[2rem] overflow-hidden shadow-2xl shadow-emerald-900/10">
                <Image src={images.about} alt="Professional cleaner preparing a spotless home" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
              <div className="tilt-pop absolute -bottom-6 -right-2 sm:right-6 bg-white rounded-2xl shadow-xl border border-line p-5 sm:p-6 max-w-[240px]">
                <p className="font-display text-4xl text-brand">5+</p>
                <p className="mt-1 text-sm font-medium text-foreground">Years of cleaning experience in Kuala Lumpur</p>
              </div>
              <div className="absolute -top-4 -left-2 sm:-left-6 bg-brand text-white rounded-2xl shadow-lg p-4 tilt-pop rotate-[-3deg]">
                <p className="text-xs font-bold tracking-wider uppercase">SSM Registered</p>
                <p className="text-[11px] text-emerald-100 mt-0.5">No. {siteConfig.ssmNo}</p>
              </div>
            </div>
            </Tilt>
          </Reveal>

          <Reveal delay={0.15}>
            <SectionHeading
              eyebrow="About Crystal Touch"
              title="A local cleaning team that cares about the details"
              description={`${siteConfig.name} is a Kuala Lumpur-based cleaning company dedicated to making homes and workplaces feel fresh, healthy, and welcoming. We believe a clean space makes everyday life better.`}
              align="left"
            />
            <ul className="mt-8 grid sm:grid-cols-2 gap-x-6 gap-y-3">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-sm text-foreground/85">
                  <CheckCircle2 className="h-5 w-5 text-brand shrink-0 mt-0.5" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/about">Learn More About Us</Button>
              <Button href="/contact#quote" variant="outline">Get a Free Quote</Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
