import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: "Crystal Touch",
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#fbfefd",
    theme_color: "#0f8a5f",
    icons: [
      { src: "/icon", sizes: "64x64", type: "image/png" },
    ],
  };
}
