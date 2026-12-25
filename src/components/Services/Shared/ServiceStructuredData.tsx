import type { Service } from "../services";
import { siteUrl } from "./serviceMetadata";

export default function ServiceStructuredData({ service }: { service: Service }) {
  const origin = siteUrl();
  if (!origin) return null;

  const url = new URL(service.href, origin).href;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
          { "@type": "ListItem", position: 2, name: service.label, item: url },
        ],
      },
      {
        "@type": "Service",
        name: service.label,
        description: service.description,
        url,
        areaServed: "Chennai",
        provider: { "@type": "Organization", name: "Rocky Pets", url: origin },
      },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
