import type { Metadata } from "next";

const DEFAULT_IMAGE = "/og-default.jpg";

/** Unique social metadata for an indexable route. */
export function socialMeta({
  title,
  description,
  path,
  image = DEFAULT_IMAGE,
  imageAlt = "The Lidder valley at dusk, with Defoy stays nestled in the pines",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
}): Pick<Metadata, "title" | "description" | "openGraph" | "twitter" | "alternates"> {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type: "website",
      siteName: "Defoy Hotels & Resorts",
      locale: "en_IN",
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
