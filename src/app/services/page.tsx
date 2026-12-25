import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { Process } from "@/components/sections/Process";
import { CTASection } from "@/components/sections/CTASection";
import { FAQ } from "@/components/sections/FAQ";
import { images } from "@/config/images";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Explore Crystal Touch Cleaning Services's full range of professional cleaning services in Kuala Lumpur, Shah Alam & Selangor — home, office, deep cleaning, carpet, aircon servicing, sofa, mattress, curtain cleaning, and more.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Professional cleaning for every need"
        description="From routine home care to specialist deep cleans, we offer a complete range of cleaning services across Kuala Lumpur, Shah Alam & Selangor."
        image={images.office}
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />
      <ServicesGrid showHeading={false} />
      <Process />
      <FAQ />
      <CTASection />
    </>
  );
}
