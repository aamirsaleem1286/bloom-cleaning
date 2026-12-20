import { ShieldCheck, Leaf, Users, BadgeCheck, Wallet, HeartHandshake } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Tilt } from "@/components/ui/Tilt";

const reasons = [
  { icon: BadgeCheck, title: "SSM Registered", desc: "A legitimate, registered business you can trust for your home and workplace." },
  { icon: Users, title: "Professional Staff", desc: "Trained, reliable cleaners who treat your space with respect and care." },
  { icon: Leaf, title: "Eco-Friendly Products", desc: "Safe cleaning solutions that are gentle on your family, pets, and the environment." },
  { icon: Wallet, title: "No Upfront Payment", desc: "Pay only when the job is done. Transparent pricing with no hidden surprises." },
  { icon: HeartHandshake, title: "Satisfaction Guarantee", desc: "Your happiness matters. We go the extra mile to make sure you're delighted." },
  { icon: ShieldCheck, title: "5+ Years Experience", desc: "Years of hands-on experience delivering quality cleaning across Kuala Lumpur." },
];

export function WhyChooseUs() {
  return (
    <section className="section-pad bg-white">
      <div className="container-shell">
        <Reveal className="mb-14">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="The Crystal Touch difference"
            description="We combine professional standards with a personal touch, so every clean feels like a fresh start."
          />
        </Reveal>
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r) => {
            const Icon = r.icon;
            return (
              <StaggerItem key={r.title}>
                <Tilt className="h-full" max={10}>
                <div className="group tilt-3d h-full rounded-3xl border border-line bg-[#fbfefd] p-7 hover:bg-white hover:shadow-[0_16px_40px_rgba(15,138,95,0.08)] hover:border-brand/15 transition-all duration-300">
                  <span className="tilt-pop inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand shadow-sm group-hover:shadow-[0_12px_24px_rgba(15,138,95,0.25)] group-hover:bg-brand group-hover:text-white transition-colors duration-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="tilt-pop-sm mt-5 font-semibold text-lg text-foreground">{r.title}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{r.desc}</p>
                </div>
                </Tilt>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
