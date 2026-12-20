import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion, type FaqItem } from "@/components/ui/Accordion";

const faqs: FaqItem[] = [
  {
    q: "What areas do you serve?",
    a: "We provide professional cleaning services across Kuala Lumpur, Malaysia. Contact us to confirm availability for your specific location.",
  },
  {
    q: "Do I need to pay upfront?",
    a: "No. Crystal Touch Cleaning Services operates with no upfront payment. You pay when the service is completed to your satisfaction.",
  },
  {
    q: "Do you bring your own cleaning supplies?",
    a: "Yes. Our team arrives with professional equipment and eco-friendly cleaning products. If you have specific product preferences, just let us know.",
  },
  {
    q: "Are your cleaning products safe for kids and pets?",
    a: "We use eco-friendly cleaning products that are selected to be safe for families and pets while still delivering a thorough clean.",
  },
  {
    q: "How do I book a cleaning service?",
    a: "You can request a free quote through our website form, call us at +60 11-2883 3834, or message us on WhatsApp. We'll confirm the details and schedule a time that works for you.",
  },
  {
    q: "What services do you offer?",
    a: "We offer home cleaning, office cleaning, deep cleaning, carpet cleaning, sofa cleaning, mattress cleaning, curtain cleaning, floor scrubbing, post-renovation cleaning, and move-in/move-out cleaning.",
  },
];

export function FAQ() {
  return (
    <section className="section-pad bg-white">
      <div className="container-shell">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
          <Reveal>
            <SectionHeading
              eyebrow="FAQ"
              title="Frequently asked questions"
              description="Everything you need to know about our cleaning services. Have another question? We're happy to help."
              align="left"
            />
            <div className="mt-8 rounded-3xl bg-brand-soft/60 border border-brand/10 p-6">
              <p className="font-semibold text-foreground">Still have questions?</p>
              <p className="mt-2 text-sm text-muted leading-relaxed">Reach out to our friendly team and we’ll get back to you promptly.</p>
              <a href="tel:+601128833834" className="mt-4 inline-flex text-sm font-semibold text-brand hover:text-brand-dark">Call +60 11-2883 3834 →</a>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
