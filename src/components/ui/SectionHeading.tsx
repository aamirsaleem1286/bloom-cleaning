import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, align = "center", light, className }: Props) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <span className={cn(
          "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-bold tracking-[0.22em] uppercase mb-5",
          light ? "bg-white/15 text-emerald-50 border border-white/20" : "bg-brand-soft text-brand-dark border border-brand/10"
        )}>
          <span className={cn("dot-pulse h-1.5 w-1.5 rounded-full", light ? "bg-emerald-200" : "bg-brand")} />
          {eyebrow}
        </span>
      )}
      <h2 className={cn(
        "font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.1] tracking-tight text-balance",
        light ? "text-white" : "text-foreground"
      )}>
        {title}
      </h2>
      {description && (
        <p className={cn("mt-5 text-base sm:text-lg leading-relaxed text-balance", light ? "text-emerald-50/85" : "text-muted")}>
          {description}
        </p>
      )}
    </div>
  );
}
