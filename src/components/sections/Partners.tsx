import { Building2, Home, Store, Landmark, Hotel, Briefcase } from "lucide-react";

const partners = [
  { name: "Homes & Condos", icon: Home },
  { name: "Corporate Offices", icon: Building2 },
  { name: "Retail Spaces", icon: Store },
  { name: "Property Managers", icon: Landmark },
  { name: "Hospitality", icon: Hotel },
  { name: "Small Businesses", icon: Briefcase },
];

export function Partners() {
  return (
    <section className="py-12 lg:py-14 bg-white border-b border-line">
      <div className="container-shell">
        <p className="text-center text-xs font-bold tracking-[0.22em] uppercase text-muted mb-8">Cleaning for homes & businesses across Kuala Lumpur, Shah Alam & Selangor</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
          {partners.map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.name} className="flex flex-col items-center gap-3 text-center group">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f6faf8] border border-line text-muted group-hover:text-brand group-hover:bg-brand-soft group-hover:border-brand/10 transition-colors">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-xs font-medium text-muted group-hover:text-foreground transition-colors">{p.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
