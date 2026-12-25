import type { MetadataRoute } from "next";
import { services } from "@/config/services";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/services", "/careers", ...services.map((s) => `/services/${s.slug}`)].map((p) => ({ url: `${siteUrl}${p}` }));
}
