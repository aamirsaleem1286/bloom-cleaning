import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { Tilt } from "@/components/ui/Tilt";

export function ServicesGrid({ limit, showHeading = true }: { limit?: number; showHeading?: boolean }) {
  const list = limit ? services.slice(0, limit) : services;
  return (
    <section className="section-pad bg-background relative" id="services">
      <div className="container-shell">
        {showHeading && (
          <Reveal className="mb-14">
            <SectionHeading
              eyebrow="Our Services"
              title="Cleaning solutions for every space"
              description="From everyday home care to specialist deep cleans, Crystal Touch Cleaning Services delivers a spotless finish you can see and feel."
            />
          </Reveal>
        )}
        <Stagger className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {list.map((s) => (
            <StaggerItem key={s.slug}>
              <Tilt className="h-full" max={8}>
              <Link
                href={`/services/${s.slug}`}
                className="group block h-full rounded-3xl bg-white border border-line overflow-hidden shadow-[0_2px_10px_rgba(18,32,26,0.03)] hover:shadow-[0_28px_60px_rgba(15,138,95,0.16)] transition-shadow duration-400"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12201a]/40 via-transparent to-transparent opacity-60" />
                  <div className="absolute top-4 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/90 backdrop-blur text-brand shadow-sm">
                    <ServiceIcon name={s.icon} className="h-5 w-5" />
                  </div>
                  <div className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-brand opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl text-foreground tracking-tight group-hover:text-brand transition-colors">{s.name}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed line-clamp-2">{s.short}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                    Learn more
                    <span className="h-px w-5 bg-brand/50 group-hover:w-8 transition-all duration-300" />
                  </span>
                </div>
              </Link>
              </Tilt>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
