import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services } from "@/config/site";
import { ServiceDetail } from "@/components/sections/ServiceDetail";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.name,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.name} | Crystal Touch Cleaning Services`,
      description: service.short,
      images: [{ url: service.image, width: 1200, height: 630, alt: service.name }],
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  return <ServiceDetail service={service} />;
}
