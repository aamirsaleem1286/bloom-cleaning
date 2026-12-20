import {
  Home,
  Building2,
  Sparkles,
  Layers,
  Armchair,
  BedDouble,
  Blinds,
  Brush,
  HardHat,
  Truck,
  Wind,
  PaintRoller,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  home: Home,
  building: Building2,
  sparkles: Sparkles,
  layers: Layers,
  armchair: Armchair,
  bed: BedDouble,
  blinds: Blinds,
  brush: Brush,
  hardhat: HardHat,
  truck: Truck,
  wind: Wind,
  paintroller: PaintRoller,
};

export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const Icon = map[name] || Sparkles;
  return <Icon className={className} aria-hidden="true" />;
}
