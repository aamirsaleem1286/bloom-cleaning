import { CalendarCheck, Sparkle, Home, Smile } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

const steps = [
  { icon: CalendarCheck, title: "Book Your Service", desc: "Tell us what you need, pick a preferred date, and get a free, no-obligation quote." },
  { icon: Sparkle, title: "We Get to Work", desc: "Our professional team arrives on time with eco-friendly products and the right tools." },
  { icon: Home, title: "Enjoy a Spotless Space", desc: "We clean every corner with care, following a detailed checklist tailored to your space." },
  { icon: Smile, title: "Satisfaction Guaranteed", desc: "We’re not done until you’re happy. No upfront payment — pay when you’re satisfied." },
];

export function Process() {
  return (
    <section className="section-pad bg-[#f3f9f6] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="container-shell relative">
        <Reveal className="mb-14">
          <SectionHeading
            eyebrow="How It Works"
            title="A fresher space in four simple steps"
            description="Booking a professional clean with MK Bloom is easy, transparent, and hassle-free."
          />
        </Reveal>
        <Stagger className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <StaggerItem key={step.title}>
                <div className="relative h-full rounded-3xl bg-white border border-line p-7 shadow-sm hover:shadow-lg transition-shadow duration-300">
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                      <Icon className="h-6 w-6" />
                    </span>
                    <span className="font-display text-4xl text-brand/15">0{i + 1}</span>
                  </div>
                  <h3 className="font-display text-xl text-foreground tracking-tight">{step.title}</h3>
                  <p className="mt-3 text-sm text-muted leading-relaxed">{step.desc}</p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
