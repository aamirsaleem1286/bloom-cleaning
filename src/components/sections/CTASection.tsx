import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { images } from "@/config/images";
import { Reveal } from "@/components/ui/Reveal";

export function CTASection() {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      <Image src={images.cta} alt="Bright clean interior" fill className="object-cover animate-kenburns" sizes="100vw" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0f2a1f]/90 via-[#0f2a1f]/75 to-[#0f2a1f]/40" />
      <div className="container-shell relative">
        <Reveal className="max-w-2xl" blur>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-1.5 text-[11px] font-bold tracking-[0.22em] uppercase text-emerald-100 mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
            Ready for a fresher space?
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.1] tracking-tight text-balance">
            Let us handle the cleaning, so you can enjoy the comfort.
          </h2>
          <p className="mt-5 text-lg text-white/80 leading-relaxed max-w-xl">
            Get a free, no-obligation quote today. Professional cleaning across Kuala Lumpur, Shah Alam & Selangor — with no upfront payment.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href="/contact#quote" size="lg" className="bg-white text-brand-dark hover:bg-emerald-50 shadow-xl">
              Get Free Quote <ArrowRight className="h-4 w-4" />
            </Button>
            <a href={siteConfig.phoneHref} className="inline-flex items-center gap-2 text-white font-semibold hover:text-emerald-200 transition-colors">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 border border-white/20">
                <Phone className="h-4 w-4" />
              </span>
              {siteConfig.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
