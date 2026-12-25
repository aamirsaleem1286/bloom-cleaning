import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { siteConfig } from "@/config/site";
import { images } from "@/config/images";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for Crystal Touch Cleaning Services cleaning services.",
  alternates: { canonical: "/terms-and-conditions" },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-10">
      <h2 className="font-display text-2xl text-foreground tracking-tight mb-3">{title}</h2>
      <div className="space-y-3 text-muted leading-relaxed">{children}</div>
    </div>
  );
}

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description="The terms governing the use of our website and cleaning services."
        image={images.homeClean}
        crumbs={[{ label: "Home", href: "/" }, { label: "Terms & Conditions" }]}
      />
      <section className="section-pad bg-white">
        <div className="container-shell">
          <div className="max-w-3xl mx-auto">
            <p className="text-sm text-muted mb-10">Last updated: {new Date().getFullYear()}</p>

            <Section title="Agreement">
              <p>
                By accessing this website or booking services with {siteConfig.name}, you agree to these Terms &amp; Conditions. If you do not agree, please do not use our website or services.
              </p>
            </Section>

            <Section title="Services">
              <p>
                {siteConfig.name} provides residential and commercial cleaning services in Kuala Lumpur, Shah Alam & Selangor, Malaysia. Service scope, pricing, and scheduling are confirmed with you before the job is carried out.
              </p>
            </Section>

            <Section title="Bookings & Quotes">
              <p>
                Quotes provided through our website, phone, or WhatsApp are estimates based on the information you provide. Final pricing may vary depending on the actual size, condition, and requirements of the space.
              </p>
            </Section>

            <Section title="Access & Preparation">
              <p>
                Customers are responsible for providing safe and reasonable access to the property at the scheduled time. Please inform us in advance of any special instructions, fragile items, or areas requiring special care.
              </p>
            </Section>

            <Section title="Payment">
              <p>
                {siteConfig.name} operates on a no upfront payment basis. Payment is due upon completion of the service unless otherwise agreed in writing. Accepted payment methods will be communicated during booking confirmation.
              </p>
            </Section>

            <Section title="Cancellations & Rescheduling">
              <p>
                If you need to cancel or reschedule, please contact us as early as possible so we can accommodate your request and manage our schedule fairly.
              </p>
            </Section>

            <Section title="Satisfaction">
              <p>
                We take pride in our work and aim for your complete satisfaction. If you have concerns about a service, please contact us promptly so we can review and address the issue.
              </p>
            </Section>

            <Section title="Liability">
              <p>
                While we take great care during every cleaning job, {siteConfig.name} is not liable for pre-existing damage, normal wear and tear, or issues arising from undisclosed fragile or improperly installed items. Please notify us of any delicate surfaces or valuables before service begins.
              </p>
            </Section>

            <Section title="Website Use">
              <p>
                The content on this website is provided for general information about our services. We may update website content, service details, and pricing at any time without prior notice.
              </p>
            </Section>

            <Section title="Contact">
              <p>For questions regarding these terms, contact us:</p>
              <p>
                <strong className="text-foreground">{siteConfig.name}</strong><br />
                {siteConfig.address.full}<br />
                Phone: <a className="text-brand hover:underline" href={siteConfig.phoneHref}>{siteConfig.phone}</a><br />
                Email: <a className="text-brand hover:underline" href={siteConfig.emailHref}>{siteConfig.email}</a>
              </p>
            </Section>
          </div>
        </div>
      </section>
    </>
  );
}
