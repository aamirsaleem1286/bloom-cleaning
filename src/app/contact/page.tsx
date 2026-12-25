import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { QuoteForm } from "@/components/sections/QuoteForm";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { images } from "@/config/images";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Crystal Touch Cleaning Services for professional cleaning services in Kuala Lumpur, Shah Alam & Selangor. Call, WhatsApp, or request a free quote online.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const whatsappMsg = encodeURIComponent("Hi Crystal Touch Cleaning Services, I would like to enquire about your cleaning services.");
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let’s make your space sparkle"
        description="Get in touch for a free, no-obligation quote. We’re here to help homes and businesses across Kuala Lumpur, Shah Alam & Selangor."
        image={images.kitchen}
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="section-pad bg-white" id="quote">
        <div className="container-shell">
          <div className="grid gap-12 lg:grid-cols-2 items-start">
            <Reveal>
              <SectionHeading
                eyebrow="Get In Touch"
                title="We’d love to hear from you"
                description="Whether you need a one-off deep clean or regular cleaning support, our team is ready to help."
                align="left"
              />

              <div className="mt-8 grid sm:grid-cols-2 gap-4">
                <a href={siteConfig.phoneHref} className="group rounded-2xl border border-line bg-[#fbfefd] p-5 hover:border-brand/20 hover:shadow-md transition-all">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand mb-4 group-hover:bg-brand group-hover:text-white transition-colors">
                    <Phone className="h-5 w-5" />
                  </span>
                  <p className="text-xs font-semibold tracking-wider uppercase text-muted">Phone</p>
                  <p className="mt-1 font-medium text-foreground">{siteConfig.phone}</p>
                </a>
                <a href={siteConfig.emailHref} className="group rounded-2xl border border-line bg-[#fbfefd] p-5 hover:border-brand/20 hover:shadow-md transition-all">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand mb-4 group-hover:bg-brand group-hover:text-white transition-colors">
                    <Mail className="h-5 w-5" />
                  </span>
                  <p className="text-xs font-semibold tracking-wider uppercase text-muted">Email</p>
                  <p className="mt-1 font-medium text-foreground break-all">{siteConfig.email}</p>
                </a>
                <div className="rounded-2xl border border-line bg-[#fbfefd] p-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand mb-4">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <p className="text-xs font-semibold tracking-wider uppercase text-muted">Location</p>
                  <p className="mt-1 font-medium text-foreground">{siteConfig.address.full}</p>
                </div>
                <div className="rounded-2xl border border-line bg-[#fbfefd] p-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand mb-4">
                    <Clock className="h-5 w-5" />
                  </span>
                  <p className="text-xs font-semibold tracking-wider uppercase text-muted">Operating Hours</p>
                  <p className="mt-1 font-medium text-foreground">{siteConfig.hours}</p>
                </div>
              </div>

              <a
                href={`${siteConfig.whatsapp}?text=${whatsappMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex items-center justify-between gap-4 rounded-2xl bg-[#25D366]/10 border border-[#25D366]/20 p-5 hover:bg-[#25D366]/15 transition-colors group"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#25D366] text-white">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-foreground">Chat on WhatsApp</p>
                    <p className="text-sm text-muted">Fast replies for quotes and bookings</p>
                  </div>
                </div>
                <span className="text-[#1da851] font-semibold text-sm group-hover:translate-x-1 transition-transform">Open →</span>
              </a>

              <div className="mt-8 rounded-3xl overflow-hidden border border-line h-[280px] bg-[#eef6f2] relative">
                <iframe
                  title="Crystal Touch Cleaning Services service area - Kuala Lumpur"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(siteConfig.address.mapQuery)}&z=15&output=embed`}
                  className="absolute inset-0 w-full h-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <QuoteForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
