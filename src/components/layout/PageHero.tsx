import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Crumb = { label: string; href?: string };

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  crumbs,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  image: string;
  crumbs: Crumb[];
  align?: "left" | "center";
}) {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden bg-[#0f2a1f]">
      <Image src={image} alt={title} fill priority className="object-cover" sizes="100vw" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0f2a1f]/88 via-[#0f2a1f]/70 to-[#0f2a1f]/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f2a1f]/50 to-transparent" />
      <div className="container-shell relative">
        <nav aria-label="Breadcrumb" className={cn("flex flex-wrap items-center gap-2 text-sm text-white/70 mb-6", align === "center" && "justify-center")}>
          {crumbs.map((c, i) => (
            <span key={c.label} className="inline-flex items-center gap-2">
              {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-white/40" />}
              {c.href ? (
                <Link href={c.href} className="hover:text-white transition-colors">{c.label}</Link>
              ) : (
                <span className="text-emerald-200">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
        <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
          {eyebrow && (
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-1.5 text-[11px] font-bold tracking-[0.22em] uppercase text-emerald-100 mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
              {eyebrow}
            </span>
          )}
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.08] tracking-tight text-balance">{title}</h1>
          {description && <p className="mt-6 text-lg sm:text-xl text-white/80 leading-relaxed max-w-2xl text-balance" style={align === "center" ? { marginInline: "auto" } : {}}>{description}</p>}
        </div>
      </div>
    </section>
  );
}
