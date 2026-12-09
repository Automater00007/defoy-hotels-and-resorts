import type { PortableTextBlock } from "@portabletext/types";
import { draftMode } from "next/headers";
import { cache } from "react";
import { img, journalPosts } from "@/lib/content";
import { getSanityClient } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import {
  allPostsQuery,
  allSlugsQuery,
  draftPostBySlugQuery,
  latestPostsQuery,
  postBySlugQuery,
} from "@/sanity/lib/queries";
import type { SanityImage, SanityPost, SanityPostListItem } from "@/sanity/lib/types";

const REVALIDATE_SECONDS = 60;

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  publishedAt: string;
  category: string;
  read: string;
  image: string;
  imageAlt: string;
  /** Wide image at the top of the article — deliberately different from `image`. */
  heroImage?: string;
  heroImageAlt?: string;
  /** Pull-quote rendered after the second paragraph of a legacy post body. */
  quote?: string;
  body: string[] | null;
  portableBody: PortableTextBlock[] | null;
  author?: string;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    canonicalUrl?: string;
    noIndex?: boolean;
    keywords?: string[];
    ogImage?: string;
  };
  related?: { slug: string; title: string; excerpt: string; image: string }[];
};

function formatDate(iso?: string) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

function normaliseRead(value?: string) {
  if (!value) return "4 min";
  return value.replace(/\s*read$/i, "").trim() || "4 min";
}

function imageUrl(image?: SanityImage | null, width = 1200) {
  if (!image?.asset) return img["valley-sunset"];
  return (
    urlFor(image)
      ?.width(width)
      .height(Math.round((width * 9) / 16))
      .fit("crop")
      .url() ?? img["valley-sunset"]
  );
}

function mapSanityPost(post: SanityPostListItem | SanityPost): BlogPost {
  const full = post as SanityPost;
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    date: formatDate(post.publishedAt),
    publishedAt: post.publishedAt,
    category: post.category?.title || "Journal",
    read: normaliseRead(post.readTime),
    image: imageUrl(post.mainImage),
    imageAlt: post.mainImage?.alt || post.title,
    heroImage: full.heroImage?.asset ? imageUrl(full.heroImage, 1400) : "",
    heroImageAlt: full.heroImage?.alt || post.title,
    body: null,
    portableBody: full.body ?? null,
    author: full.author?.name || "Defoy Hotels & Resorts",
    seo: full.seo
      ? {
          metaTitle: full.seo.metaTitle,
          metaDescription: full.seo.metaDescription,
          canonicalUrl: full.seo.canonicalUrl,
          noIndex: full.seo.noIndex,
          keywords: [
            ...(full.seo.focusKeyword ? [full.seo.focusKeyword] : []),
            ...(full.seo.secondaryKeywords ?? []),
          ],
          ogImage: full.seo.ogImage?.asset
            ? urlFor(full.seo.ogImage)?.width(1200).height(630).fit("crop").url()
            : undefined,
        }
      : undefined,
    related: full.relatedPosts?.map((related) => ({
      slug: related.slug,
      title: related.title,
      excerpt: related.excerpt,
      image: imageUrl(related.mainImage, 800),
    })),
  };
}

const fallbackBodies: Record<string, string[]> = {
  "family-resorts-in-pahalgam": [
    "A family holiday works best when the day can stay loose. In Pahalgam, the valley sets the pace: mist over the Lidder in the morning, a long lunch, and a fire when the light goes.",
    "Jade River keeps thirteen rooms, so the team knows every guest. Balcony rooms face the water or the pines, and duplex family rooms give everyone a little space of their own.",
    "Twin Towers and Still Season add lawns, a dining room and quiet corners for the hours between outings. Aru and Betaab are an easy drive when you feel like going further.",
    "Book directly with the stay you choose. It keeps the conversation personal and the plan flexible — exactly how a family trip should feel.",
  ],
  "luxury-resorts-in-pahalgam": [
    "Luxury in the Lidder valley is less about marble and more about room to breathe: a balcony over the river, warm timber, and a lobby that never feels like a queue.",
    "Jade River's riverside rooms and suites open toward water or pine. The scale is deliberately small — thirteen rooms, and service that remembers your name.",
    "At Twin Towers and Still Season, Aura cooks with local produce and the library bar is a good place to end the day. Ask about an airport transfer when you book.",
    "Choose the stay by the view you want to wake up to. Every Defoy property has its own character, and the team will help you find the right one.",
  ],
  "betaab-valley-pahalgam": [
    "Betaab Valley is a short drive from Pahalgam, set between pine slopes and the Lidder. Go in the morning for clearer light and a quieter path.",
    "The valley is at its best in spring and autumn; winter brings snow and a different kind of quiet. Carry a warm layer even on a bright day — the shade under the pines stays cool.",
    "Combine the visit with Aru Valley or Chandanwari, then come back to a long lunch. Distances from Jade River: Betaab about 25 minutes, Aru about 35 minutes, Chandanwari about 40 minutes.",
    "Local guides know the small paths the maps miss. Ask at your stay and they will point you in the right direction.",
  ],
};

function mapStaticPost(post: (typeof journalPosts)[number]): BlogPost {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.description,
    date: post.date,
    publishedAt: new Date(post.date).toISOString(),
    category: post.category || "Travel guide",
    read: post.read || "4 min",
    image: img[post.image],
    imageAlt: post.title,
    heroImage: img[post.heroImage ?? post.image] ?? img[post.image],
    heroImageAlt: post.title,
    body: fallbackBodies[post.slug] ?? [post.description],
    portableBody: null,
    quote: post.quote,
  };
}

const staticPosts = () => journalPosts.map(mapStaticPost);

export const getAllPosts = cache(async (): Promise<BlogPost[]> => {
  const client = getSanityClient();
  if (!client) return staticPosts();
  try {
    const posts = await client.fetch<SanityPostListItem[]>(allPostsQuery, {}, {
      next: { revalidate: REVALIDATE_SECONDS, tags: ["post"] },
    });
    if (!posts?.length) return staticPosts();
    return posts.map(mapSanityPost);
  } catch {
    return staticPosts();
  }
});

export const getLatestPosts = cache(async (limit = 3): Promise<BlogPost[]> => {
  const client = getSanityClient();
  if (!client) return staticPosts().slice(0, limit);
  try {
    const posts = await client.fetch<SanityPostListItem[]>(
      latestPostsQuery,
      { limit },
      { next: { revalidate: REVALIDATE_SECONDS, tags: ["post"] } },
    );
    if (!posts?.length) return staticPosts().slice(0, limit);
    return posts.map(mapSanityPost);
  } catch {
    return staticPosts().slice(0, limit);
  }
});

export const getPostBySlug = cache(async (slug: string): Promise<BlogPost | null> => {
  const { isEnabled } = await draftMode();
  const client = getSanityClient({ draft: isEnabled });
  if (!client) return staticPosts().find((post) => post.slug === slug) ?? null;
  try {
    const post = await client.fetch<SanityPost | null>(
      isEnabled ? draftPostBySlugQuery : postBySlugQuery,
      { slug },
      isEnabled
        ? { cache: "no-store" }
        : { next: { revalidate: REVALIDATE_SECONDS, tags: ["post"] } },
    );
    return post ? mapSanityPost(post) : (staticPosts().find((p) => p.slug === slug) ?? null);
  } catch {
    return staticPosts().find((post) => post.slug === slug) ?? null;
  }
});

export const getAllPostSlugs = cache(async (): Promise<string[]> => {
  const client = getSanityClient();
  if (!client) return journalPosts.map((post) => post.slug);
  try {
    const rows = await client.fetch<{ slug: string }[]>(allSlugsQuery, {}, {
      next: { revalidate: REVALIDATE_SECONDS, tags: ["post"] },
    });
    const fromCms = rows?.map((row) => row.slug).filter(Boolean) ?? [];
    return Array.from(new Set([...fromCms, ...journalPosts.map((p) => p.slug)]));
  } catch {
    return journalPosts.map((post) => post.slug);
  }
});
