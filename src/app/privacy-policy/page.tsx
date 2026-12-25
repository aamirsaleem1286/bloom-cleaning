import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { siteConfig } from "@/config/site";
import { images } from "@/config/images";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Crystal Touch Cleaning Services cleaning services website.",
  alternates: { canonical: "/privacy-policy" },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-10">
      <h2 className="font-display text-2xl text-foreground tracking-tight mb-3">{title}</h2>
      <div className="space-y-3 text-muted leading-relaxed">{children}</div>
    </div>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="How Crystal Touch Cleaning Services collects, uses, and protects your information."
        image={images.living}
        crumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />
      <section className="section-pad bg-white">
        <div className="container-shell">
          <div className="max-w-3xl mx-auto">
            <p className="text-sm text-muted mb-10">Last updated: {new Date().getFullYear()}</p>

            <Section title="Introduction">
              <p>
                {siteConfig.name} (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) respects your privacy. This Privacy Policy explains how we collect, use, and safeguard your personal information when you visit our website or contact us for cleaning services in Kuala Lumpur, Shah Alam & Selangor, Malaysia.
              </p>
            </Section>

            <Section title="Information We Collect">
              <p>When you submit a quote request or contact form, we may collect:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Name</li>
                <li>Phone number</li>
                <li>Email address (if provided)</li>
                <li>Service address or area (if provided)</li>
                <li>Preferred service date (if provided)</li>
                <li>Details about the cleaning service you need</li>
              </ul>
            </Section>

            <Section title="How We Use Your Information">
              <p>We use the information you provide to:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Respond to your enquiries and quote requests</li>
                <li>Schedule and deliver cleaning services</li>
                <li>Communicate with you about your booking</li>
                <li>Improve our services and customer experience</li>
              </ul>
            </Section>

            <Section title="Information Sharing">
              <p>
                We do not sell your personal information. We may share your details only when necessary to operate our business (for example, with service staff assigned to your booking) or when required by law.
              </p>
            </Section>

            <Section title="Data Security">
              <p>
                We take reasonable measures to protect your personal information from unauthorized access, misuse, or disclosure. However, no method of transmission over the internet is completely secure.
              </p>
            </Section>

            <Section title="Third-Party Links">
              <p>
                Our website may contain links to third-party services such as WhatsApp or Google Maps. We are not responsible for the privacy practices of those third-party platforms.
              </p>
            </Section>

            <Section title="Your Choices">
              <p>
                You may request access to, correction of, or deletion of your personal information by contacting us using the details below.
              </p>
            </Section>

            <Section title="Contact Us">
              <p>If you have questions about this Privacy Policy, please contact us:</p>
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
