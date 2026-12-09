import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getAllPostSlugs } from "@/lib/posts";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getAllPostSlugs();
  const routes = ["", "/stays", "/about", "/experiences", "/gallery", "/contact", "/post", "/privacy", "/terms"];
  return [
    ...routes.map((route) => ({
      url: `${SITE_URL}${route}/`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.7,
    })),
    ...slugs.map((slug) => ({
      url: `${SITE_URL}/post/${slug}/`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
