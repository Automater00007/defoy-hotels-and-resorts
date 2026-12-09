import { SITE_URL } from "@/lib/site";

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function breadcrumb(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`.replace(/\/+$/, "") || `${SITE_URL}/`,
    })),
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Defoy Hotels & Resorts",
    legalName: "Defoy Innovation Solutions Pvt Ltd",
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/logo.png`,
    description:
      "Defoy Hotels & Resorts is a collection of independent stays in Kashmir, with our first properties in the Lidder valley. Riverside rooms, mountain hotels and unhurried hospitality, each with its own character.",
    email: "info@defoy.in",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pahalgam",
      addressRegion: "Jammu & Kashmir",
      postalCode: "192125",
      addressCountry: "IN",
    },
    sameAs: [
      "https://jaderiverresort.defoy.in/",
      "https://twintowers.defoy.in/",
      "https://stillseason.defoy.in/",
    ],
  };
}
