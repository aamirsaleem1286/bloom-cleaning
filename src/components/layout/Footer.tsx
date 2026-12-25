import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Sparkles, ArrowUpRight } from "lucide-react";
import { siteConfig, services } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-[#0f1f19] text-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-10 h-56 w-56 rounded-full bg-emerald-300/5 blur-3xl" />
      </div>
      <div className="container-shell relative">
        <div className="grid gap-12 py-16 lg:py-20 md:grid-cols-2 xl:grid-cols-4">
          <div className="xl:pr-6">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white">
                <Sparkles className="h-5 w-5" />
              </span>
              <span className="leading-none">
                <span className="block font-display text-2xl tracking-tight">Crystal <span className="text-emerald-300">Touch</span></span>
                <span className="block text-[10px] font-semibold tracking-[0.22em] uppercase text-white/50 mt-1">Cleaning Services</span>
              </span>
            </Link>
            <p className="mt-6 text-white/70 leading-relaxed max-w-sm">
              Professional, eco-friendly cleaning services for homes and businesses across Kuala Lumpur, Shah Alam & Selangor. We make every space sparkle.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["SSM Registered", "Eco-Friendly", "5+ Years"].map((b) => (
                <span key={b} className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-emerald-100/90">
                  {b}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-[0.18em] uppercase text-white/90">Services</h3>
            <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-white/65 hover:text-emerald-300 transition-colors text-sm inline-flex items-center gap-1.5 group">
                    <span className="h-px w-0 bg-emerald-300 transition-all duration-300 group-hover:w-3" />
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-[0.18em] uppercase text-white/90">Company</h3>
            <ul className="mt-5 space-y-3">
              {[
                { href: "/about", label: "About Us" },
                { href: "/services", label: "All Services" },
                { href: "/contact", label: "Contact Us" },
                { href: "/contact#quote", label: "Get a Free Quote" },
                { href: "/privacy-policy", label: "Privacy Policy" },
                { href: "/terms-and-conditions", label: "Terms & Conditions" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/65 hover:text-emerald-300 transition-colors text-sm inline-flex items-center gap-1.5 group">
                    <span className="h-px w-0 bg-emerald-300 transition-all duration-300 group-hover:w-3" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-[0.18em] uppercase text-white/90">Get In Touch</h3>
            <ul className="mt-5 space-y-4">
              <li>
                <a href={siteConfig.phoneHref} className="flex items-start gap-3 text-sm text-white/70 hover:text-emerald-300 transition-colors group">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-emerald-300 group-hover:bg-brand/30"><Phone className="h-4 w-4" /></span>
                  <span><span className="block text-white/40 text-xs mb-0.5">Call us</span>{siteConfig.phone}</span>
                </a>
              </li>
              <li>
                <a href={siteConfig.emailHref} className="flex items-start gap-3 text-sm text-white/70 hover:text-emerald-300 transition-colors group">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-emerald-300 group-hover:bg-brand/30"><Mail className="h-4 w-4" /></span>
                  <span><span className="block text-white/40 text-xs mb-0.5">Email</span>{siteConfig.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/70">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-emerald-300"><MapPin className="h-4 w-4" /></span>
                <span><span className="block text-white/40 text-xs mb-0.5">Location</span>{siteConfig.address.full}</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/70">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-emerald-300"><Clock className="h-4 w-4" /></span>
                <span><span className="block text-white/40 text-xs mb-0.5">Hours</span>{siteConfig.hours}</span>
              </li>
            </ul>
            <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-500 transition-colors">
              Chat on WhatsApp <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/45">
          <p>© {new Date().getFullYear()} {siteConfig.name} ({siteConfig.ssmNo}). All rights reserved.</p>
          <p className="text-white/35">Kuala Lumpur, Malaysia</p>
        </div>
      </div>
    </footer>
  );
}
