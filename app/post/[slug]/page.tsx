import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PostBody from "@/components/blog/PostBody";
import { EditorialHeader } from "@/components/sections/Shared";
import TLink from "@/components/ui/TLink";
import { site } from "@/lib/content";
import { getAllPostSlugs, getAllPosts, getPostBySlug } from "@/lib/posts";
import { socialMeta } from "@/lib/seo";
import { JsonLd, breadcrumb } from "@/lib/schema";

export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};

  const title = post.seo?.metaTitle || post.title;
  const description = post.seo?.metaDescription || post.excerpt;
  const image = post.seo?.ogImage || post.image;

  return {
    title,
    description,
    alternates: {
      canonical: post.seo?.canonicalUrl || `/post/${post.slug}`,
    },
    openGraph: {
      type: "article",
      url: post.seo?.canonicalUrl || `/post/${post.slug}`,
      siteName: site.name,
      title,
      description,
      publishedTime: post.publishedAt,
      images: [{ url: image, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const all = await getAllPosts();
  const index = all.findIndex((item) => item.slug === slug);
  const next = index >= 0 && all.length > 1 ? all[(index + 1) % all.length] : null;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: {
      "@type": "Organization",
      name: post.author || site.name,
    },
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: `${site.url}/post/${post.slug}`,
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Journal", path: "/post" },
          { name: post.title, path: `/post/${post.slug}` },
        ])}
      />

      <article className="pt-[68px] md:pt-[80px]">
        <header className="article-hero relative isolate w-full overflow-hidden bg-[var(--es)]">
          {post.heroImage ? (
            <>
              <div className="absolute inset-0" aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.heroImage}
                  alt={post.heroImageAlt}
                  title={post.heroImageAlt}
                  className="absolute inset-0 h-full w-full object-cover object-center"
                  loading="eager"
                />
              </div>
              <div
                className="absolute inset-0"
                aria-hidden="true"
                style={{ background: "linear-gradient(180deg, rgba(119,86,17,.92) 0%, rgba(119,86,17,.62) 52%, rgba(119,86,17,.45) 100%)" }}
              />
            </>
          ) : null}

          <div className="shell relative flex min-h-[clamp(19rem,46svh,34rem)] flex-col justify-between gap-12 py-8 md:py-10">
            <div className="flex items-center">
              <TLink href="/post" className="eyebrow text-[rgba(250,247,242,.75)] transition-colors hover:text-[var(--iv)]">
                Journal
              </TLink>
            </div>

            <div className="mx-auto flex w-fit max-w-[54rem] flex-col items-start">
              <p className="eyebrow text-[rgba(250,247,242,.7)]">{post.category}</p>
              <h1
                className="mt-4 w-full text-left text-[clamp(2rem,4vw,4rem)] leading-[1.02] tracking-[-0.03em] text-[var(--iv)]"
                data-reveal
              >
                {post.title}
              </h1>
              <h2 className="sr-only">The full note — {post.title}</h2>
            </div>
          </div>
        </header>

        <div className="shell">
          <div className="mx-auto flex max-w-[68ch] flex-wrap items-center justify-between gap-3 border-b border-line py-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/75">
              {post.author || site.name}
            </p>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/75">
              {post.date} · {post.read} read
            </p>
          </div>
        </div>

        <div className="shell pb-10 pt-5 md:pb-12 md:pt-6">
          <div className="mx-auto max-w-[68ch]">
            {post.portableBody ? (
              <PostBody value={post.portableBody} />
            ) : (
              post.body?.map((para, i) => (
                <div key={i}>
                  <p
                    className={`text-[17px] leading-[1.85] text-ink/75 ${i === 0 ? "dropcap" : "mt-6"}`}
                    data-reveal
                  >
                    {para}
                  </p>
                  {i === 1 && post.quote ? (
                    <blockquote
                      className="my-12 border-l-2 border-[var(--g)] pl-6 font-display text-[clamp(1.5rem,2.6vw,2.4rem)] leading-[1.2] tracking-[-0.03em] text-ink"
                      data-reveal="zoom"
                    >
                      <p>“{post.quote}”</p>
                    </blockquote>
                  ) : null}
                </div>
              ))
            )}

            <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-6">
              <p className="text-[11px] uppercase tracking-[0.18em] text-ink/65">
                {post.author || site.name} · Pahalgam
              </p>
              <div className="flex gap-6">
                <TLink href="/stays" className="link-line text-[11px] uppercase tracking-[0.2em]">
                  See the rooms
                </TLink>
                <TLink href="/contact" className="link-line text-[11px] uppercase tracking-[0.2em] text-[var(--gd)]">
                  Reserve →
                </TLink>
              </div>
            </div>
          </div>
        </div>

        {next && next.slug !== post.slug ? (
          <section className="border-t border-line py-14" data-reveal="zoom">
            <div className="shell">
              <p className="eyebrow text-ink/65">Next note</p>
              <TLink
                href={`/post/${next.slug}`}
                className="group mt-4 flex items-end justify-between gap-6"
              >
                <p className="max-w-[18ch] font-display text-[clamp(1.6rem,3.3vw,3.2rem)] leading-[0.98] tracking-[-0.03em] transition-colors duration-500 group-hover:text-[var(--gd)]">
                  {next.title}
                </p>
                <span className="mb-2 text-3xl">→</span>
              </TLink>
            </div>
          </section>
        ) : null}
      </article>
    </>
  );
}
