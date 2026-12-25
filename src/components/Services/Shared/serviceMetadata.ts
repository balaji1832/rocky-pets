import type { Metadata } from "next";
import type { Service } from "../services";

export function siteUrl() {
  const value = process.env.NEXT_PUBLIC_SITE_URL;
  if (!value) return undefined;

  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.origin : undefined;
  } catch {
    return undefined;
  }
}

export function serviceMetadata(service: Service, title: string, description: string): Metadata {
  const origin = siteUrl();
  const url = origin ? new URL(service.href, origin).href : undefined;

  return {
    title,
    description,
    ...(url && { alternates: { canonical: url } }),
    openGraph: {
      type: "website",
      title: `${title} | Rocky Pets`,
      description,
      ...(origin && { url, images: [{ url: new URL(service.image, origin), alt: service.imageAlt }] }),
    },
  };
}
