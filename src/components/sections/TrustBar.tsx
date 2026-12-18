import { ShieldCheck, Leaf, BadgeCheck, Clock, ThumbsUp, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";

const icons = [BadgeCheck, Clock, ShieldCheck, Leaf, ThumbsUp, Sparkles];

export function TrustBar() {
  return (
    <section className="border-y border-line bg-white relative z-10">
      <div className="container-shell py-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-2">
          {siteConfig.highlights.map((h, i) => {
            const Icon = icons[i % icons.length];
            return (
              <div key={h} className="flex items-center gap-3 py-2">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-medium text-foreground/85 leading-snug">{h}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
