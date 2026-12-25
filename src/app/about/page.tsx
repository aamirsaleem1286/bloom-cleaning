import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Stats } from "@/components/sections/Stats";
import { CTASection } from "@/components/sections/CTASection";
import { images } from "@/config/images";
import { siteConfig } from "@/config/site";
import { CheckCircle2, Target, Eye } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Crystal Touch Cleaning Services, a trusted professional cleaning company serving Kuala Lumpur, Shah Alam & Selangor, Malaysia with eco-friendly products and a satisfaction guarantee.",
  alternates: { canonical: "/about" },
};

const values = [
  "Honest, transparent service with no upfront payment",
  "Respect for your home, time, and privacy",
  "Consistent quality in every clean",
  "Eco-friendly products for a healthier environment",
  "Friendly, trained, and reliable staff",
  "Proudly serving Kuala Lumpur, Shah Alam & Selangor",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Built on care, driven by quality."
        description="Crystal Touch Cleaning Services is a Kuala Lumpur cleaning company dedicated to making every space feel fresh, healthy, and beautifully maintained."
        image={images.team}
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      <section className="section-pad bg-white">
        <div className="container-shell">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <Reveal className="relative">
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl shadow-emerald-900/10">
                <Image src={images.about} alt="Crystal Touch cleaning professional at work" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
              <div className="absolute -bottom-6 -left-2 sm:-left-6 bg-white rounded-2xl shadow-xl border border-line p-6 max-w-[260px]">
                <p className="text-sm font-semibold text-foreground">Serving Kuala Lumpur, Shah Alam & Selangor</p>
                <p className="mt-1 text-sm text-muted leading-relaxed">Homes, offices, and commercial spaces — cleaned with care.</p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <SectionHeading
                eyebrow="Our Story"
                title="Your trusted local cleaning partner"
                align="left"
                description={`${siteConfig.name} was founded with a simple belief: everyone deserves a clean, comfortable space without the stress. Based in Kuala Lumpur, we provide reliable residential and commercial cleaning services tailored to the way you live and work.`}
              />
              <p className="mt-5 text-muted leading-relaxed">
                With over 5 years of hands-on experience, our trained team handles everything from routine home cleaning to deep post-renovation work. We use eco-friendly products, show up on time, and don’t ask for upfront payment — because trust is earned through results.
              </p>
              <ul className="mt-8 grid sm:grid-cols-2 gap-x-6 gap-y-3">
                {values.map((v) => (
                  <li key={v} className="flex items-start gap-3 text-sm text-foreground/85">
                    <CheckCircle2 className="h-5 w-5 text-brand shrink-0 mt-0.5" />
                    <span>{v}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <Button href="/contact#quote">Get a Free Quote</Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#f7fbf9]">
        <div className="container-shell">
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl bg-white border border-line p-8 sm:p-10 shadow-sm">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand mb-6">
                  <Target className="h-6 w-6" />
                </span>
                <h2 className="font-display text-3xl text-foreground tracking-tight">Our Mission</h2>
                <p className="mt-4 text-muted leading-relaxed">
                  To deliver dependable, high-quality cleaning services that make everyday life easier for our customers. We aim to create cleaner, healthier spaces through professional care, eco-friendly practices, and honest service.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="h-full rounded-3xl bg-brand text-white p-8 sm:p-10 shadow-lg">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white mb-6">
                  <Eye className="h-6 w-6" />
                </span>
                <h2 className="font-display text-3xl tracking-tight">Our Vision</h2>
                <p className="mt-4 text-emerald-50/85 leading-relaxed">
                  To be Kuala Lumpur’s most trusted name in cleaning — known for our attention to detail, friendly service, and the fresh, welcoming feeling we leave behind in every space.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <Stats />
      <CTASection />
    </>
  );
}
