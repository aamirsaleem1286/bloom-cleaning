import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Phone, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { QuoteForm } from "@/components/sections/QuoteForm";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { services, siteConfig, type Service } from "@/config/site";
import { ServiceIcon } from "@/components/ui/ServiceIcon";

export function ServiceDetail({ service }: { service: Service }) {
  const others = services.filter((s) => s.slug !== service.slug).slice(0, 6);
  const whatsappMsg = encodeURIComponent(`Hi Crystal Touch Cleaning Services, I would like to get a quote for ${service.name}.`);

  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title={service.name}
        description={service.short}
        image={service.image}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.name },
        ]}
      />

      <section className="section-pad bg-white">
        <div className="container-shell">
          <div className="grid gap-12 lg:grid-cols-[1fr_380px] items-start">
            <div>
              <Reveal>
                <div className="relative aspect-[16/9] rounded-3xl overflow-hidden shadow-xl shadow-emerald-900/5 border border-line">
                  <Image src={service.image} alt={`${service.name} by Crystal Touch Cleaning Services`} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 66vw" priority />
                </div>
              </Reveal>

              <Reveal className="mt-10">
                <div className="flex items-center gap-4 mb-5">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                    <ServiceIcon name={service.icon} className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-[0.2em] uppercase text-brand">Professional Service</p>
                    <h2 className="font-display text-3xl sm:text-4xl text-foreground tracking-tight mt-1">{service.name}</h2>
                  </div>
                </div>
                <p className="text-muted leading-relaxed text-lg">{service.description}</p>
                <p className="mt-4 text-muted leading-relaxed">
                  At Crystal Touch Cleaning Services, we bring professional equipment, eco-friendly products, and a detail-focused approach to every job. Our team is trained, reliable, and committed to leaving your space spotless — with no upfront payment required.
                </p>
              </Reveal>

              <div className="mt-10 grid sm:grid-cols-2 gap-8">
                <Reveal>
                  <h3 className="font-display text-2xl text-foreground tracking-tight">What’s included</h3>
                  <ul className="mt-5 space-y-3">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm text-foreground/85">
                        <CheckCircle2 className="h-5 w-5 text-brand shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
                <Reveal delay={0.1}>
                  <h3 className="font-display text-2xl text-foreground tracking-tight">Ideal for</h3>
                  <ul className="mt-5 space-y-3">
                    {service.idealFor.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm text-foreground/85">
                        <span className="mt-1.5 h-2 w-2 rounded-full bg-brand shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 rounded-2xl bg-brand-soft/60 border border-brand/10 p-5">
                    <p className="font-semibold text-foreground text-sm">Need a custom plan?</p>
                    <p className="mt-1 text-sm text-muted">We tailor our cleaning to your space and schedule.</p>
                  </div>
                </Reveal>
              </div>

              <Reveal className="mt-12 rounded-3xl bg-[#f7fbf9] border border-line p-8">
                <h3 className="font-display text-2xl text-foreground tracking-tight">Why book this service with Crystal Touch?</h3>
                <div className="mt-6 grid sm:grid-cols-2 gap-4">
                  {[
                    "SSM registered local business",
                    "Trained & professional cleaning staff",
                    "Eco-friendly, family-safe products",
                    "No upfront payment required",
                    "Flexible scheduling across KL & Selangor",
                    "Satisfaction guaranteed",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-sm text-foreground/85">
                      <CheckCircle2 className="h-4.5 w-4.5 text-brand shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Button href="/contact#quote">Get a Free Quote <ArrowRight className="h-4 w-4" /></Button>
                  <a href={`${siteConfig.whatsapp}?text=${whatsappMsg}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-white px-6 py-3 text-sm font-semibold text-brand-dark hover:bg-brand-soft transition-colors">
                    <MessageCircle className="h-4 w-4" /> WhatsApp Us
                  </a>
                </div>
              </Reveal>
            </div>

            <aside className="space-y-6 lg:sticky lg:top-28">
              <div className="rounded-3xl bg-white border border-line p-6 shadow-sm">
                <h3 className="font-semibold text-foreground">Other Services</h3>
                <ul className="mt-4 space-y-1">
                  {others.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`} className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm text-foreground/80 hover:bg-brand-soft hover:text-brand transition-colors group">
                        <span className="flex items-center gap-3">
                          <ServiceIcon name={s.icon} className="h-4 w-4 text-brand/70" />
                          {s.name}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href="/services" className="mt-4 inline-flex text-sm font-semibold text-brand hover:text-brand-dark">View all services →</Link>
              </div>

              <div className="rounded-3xl bg-brand p-6 text-white">
                <p className="font-display text-2xl">Need help choosing?</p>
                <p className="mt-2 text-sm text-emerald-50/85 leading-relaxed">Talk to our team for a free recommendation and quote.</p>
                <a href={siteConfig.phoneHref} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-emerald-100">
                  <Phone className="h-4 w-4" /> {siteConfig.phone}
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#f7fbf9]" id="quote">
        <div className="container-shell">
          <div className="grid gap-12 lg:grid-cols-2 items-start">
            <Reveal>
              <SectionHeading
                eyebrow="Book This Service"
                title={`Get a free quote for ${service.name.toLowerCase()}`}
                description="Share a few details and we’ll get back to you promptly. No upfront payment, no obligation."
                align="left"
              />
              <div className="mt-8 rounded-3xl overflow-hidden border border-line aspect-[4/3] relative">
                <Image src={service.image} alt={service.name} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <QuoteForm defaultService={service.name} />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
