import type { MetadataRoute } from "next";
import { services } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://mkbloomcleaning.com";
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const serviceRoutes = services.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes];
}
