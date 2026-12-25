import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { Experience3D } from "@/components/sections/Experience3D";
import { Process } from "@/components/sections/Process";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Stats } from "@/components/sections/Stats";
import { Partners } from "@/components/sections/Partners";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { CTASection } from "@/components/sections/CTASection";
import { QuoteForm } from "@/components/sections/QuoteForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesGrid />
      <Experience3D />
      <Process />
      <AboutPreview />
      <WhyChooseUs />
      <Stats />
      <Partners />
      <BeforeAfter />
      <Testimonials />
      <FAQ />

      <section className="section-pad bg-[#f7fbf9] relative overflow-hidden" id="quote">
        <div className="absolute top-0 left-0 w-72 h-72 bg-emerald-100/60 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="container-shell relative">
          <div className="grid gap-12 lg:grid-cols-2 items-start">
            <Reveal>
              <SectionHeading
                eyebrow="Contact & Quote"
                title="Ready for a spotless space?"
                description="Tell us what you need and we’ll provide a free, no-obligation quote. We serve homes and businesses across Kuala Lumpur, Shah Alam & Selangor."
                align="left"
              />
              <div className="mt-8 space-y-5">
                <a href={siteConfig.phoneHref} className="flex items-start gap-4 group">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white border border-line text-brand shadow-sm group-hover:bg-brand group-hover:text-white transition-colors icon-wiggle">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wider uppercase text-muted">Phone</p>
                    <p className="mt-1 font-medium text-foreground group-hover:text-brand transition-colors">{siteConfig.phone}</p>
                  </div>
                </a>
                <a href={siteConfig.emailHref} className="flex items-start gap-4 group">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white border border-line text-brand shadow-sm group-hover:bg-brand group-hover:text-white transition-colors icon-wiggle">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wider uppercase text-muted">Email</p>
                    <p className="mt-1 font-medium text-foreground group-hover:text-brand transition-colors">{siteConfig.email}</p>
                  </div>
                </a>
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white border border-line text-brand shadow-sm">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wider uppercase text-muted">Location</p>
                    <p className="mt-1 font-medium text-foreground">{siteConfig.address.full}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white border border-line text-brand shadow-sm">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wider uppercase text-muted">Operating Hours</p>
                    <p className="mt-1 font-medium text-foreground">{siteConfig.hours}</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 rounded-3xl bg-brand p-7 text-white">
                <p className="font-display text-2xl">No upfront payment.</p>
                <p className="mt-2 text-emerald-50/85 text-sm leading-relaxed">We believe in earning your trust. Pay only when you’re happy with the result.</p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <QuoteForm />
            </Reveal>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
