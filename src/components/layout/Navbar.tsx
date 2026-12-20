"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X, Phone, Sparkles } from "lucide-react";
import { navLinks, services, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const prevPath = useRef(pathname);
  useEffect(() => {
    if (prevPath.current !== pathname) {
      prevPath.current = pathname;
      setOpen(false);
      setServicesOpen(false);
    }
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className={cn("fixed top-0 inset-x-0 z-50 transition-all duration-300", scrolled ? "py-3" : "py-5")}>
      <div className={cn("mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8")}>
        <div className={cn(
          "flex items-center justify-between gap-4 rounded-2xl px-4 sm:px-6 transition-all duration-300",
          scrolled ? "bg-white/90 backdrop-blur-xl shadow-[0_8px_30px_rgba(18,32,26,0.08)] border border-line/70 py-3" : "bg-white/60 backdrop-blur-md border border-white/60 py-3"
        )}>
          <Link href="/" className="flex items-center gap-3 group" aria-label="Crystal Touch Cleaning Services home">
            <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white shadow-lg shadow-brand/25 transition-transform duration-300 group-hover:scale-105">
              <Sparkles className="h-5 w-5" />
            </span>
            <span className="leading-none">
              <span className="block font-display text-xl tracking-tight text-foreground">Crystal <span className="text-brand">Touch</span></span>
              <span className="block text-[10px] font-semibold tracking-[0.22em] uppercase text-muted mt-1">Cleaning Services</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
            {navLinks.map((link) => {
              if (link.label === "Services") {
                return (
                  <div key={link.href} className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
                    <Link
                      href={link.href}
                      className={cn(
                        "px-4 py-2 text-sm font-medium rounded-full transition-colors inline-flex items-center gap-1.5",
                        pathname.startsWith("/services") ? "text-brand bg-brand-soft" : "text-foreground/80 hover:text-brand hover:bg-brand-soft/60"
                      )}
                    >
                      Services
                      <svg className={cn("h-3.5 w-3.5 transition-transform", servicesOpen && "rotate-180")} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
                    </Link>
                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.18 }}
                          className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[340px]"
                        >
                          <div className="rounded-2xl bg-white border border-line shadow-xl shadow-black/5 p-3 grid grid-cols-1 gap-0.5">
                            {services.map((s) => (
                              <Link
                                key={s.slug}
                                href={`/services/${s.slug}`}
                                className="px-3 py-2.5 rounded-xl text-sm text-foreground/80 hover:text-brand hover:bg-brand-soft transition-colors"
                              >
                                {s.name}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-4 py-2 text-sm font-medium rounded-full transition-colors",
                    pathname === link.href ? "text-brand bg-brand-soft" : "text-foreground/80 hover:text-brand hover:bg-brand-soft/60"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a href={siteConfig.phoneHref} className="hidden xl:inline-flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-brand transition-colors mr-2">
              <Phone className="h-4 w-4 text-brand" />
              {siteConfig.phone}
            </a>
            <Button href="/contact#quote" size="sm">Get Free Quote</Button>
          </div>

          <button
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-white text-foreground"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 top-[84px] bg-white/98 backdrop-blur-xl border-t border-line"
          >
            <div className="h-full overflow-y-auto px-6 py-8 flex flex-col">
              <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "px-4 py-3 rounded-xl text-base font-medium",
                      pathname === link.href ? "text-brand bg-brand-soft" : "text-foreground"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="mt-2 pl-4 border-l-2 border-brand-soft space-y-1">
                  <p className="px-4 py-2 text-xs font-bold tracking-[0.18em] uppercase text-muted">Our Services</p>
                  {services.slice(0, 8).map((s) => (
                    <Link key={s.slug} href={`/services/${s.slug}`} className="block px-4 py-2.5 text-sm text-foreground/80 hover:text-brand">
                      {s.name}
                    </Link>
                  ))}
                </div>
              </nav>
              <div className="mt-8 space-y-3 pb-10">
                <Button href="/contact#quote" className="w-full" size="lg">Get Free Quote</Button>
                <a href={siteConfig.phoneHref} className="flex items-center justify-center gap-2 py-3 text-sm font-semibold text-brand-dark">
                  <Phone className="h-4 w-4" /> {siteConfig.phone}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
