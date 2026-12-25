import type { MetadataRoute } from "next";
import { serviceList } from "@/components/Services/services";
import { siteUrl } from "@/components/Services/Shared/serviceMetadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteUrl();
  if (!origin) return [];

  return ["/", "/about", "/contact", "/gallery", ...serviceList.map(({ href }) => href)]
    .map((path) => ({ url: new URL(path, origin).href }));
}
