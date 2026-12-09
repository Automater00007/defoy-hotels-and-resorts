import type { Metadata } from "next";
import EditorialNote from "@/components/EditorialNote";
import { EditorialHeader } from "@/components/sections/Shared";
import TLink from "@/components/ui/TLink";
import { getAllPosts } from "@/lib/posts";
import { socialMeta } from "@/lib/seo";
import { JsonLd, breadcrumb } from "@/lib/schema";

export const revalidate = 60;

export const metadata: Metadata = socialMeta({
  title: "Journal — Defoy Hotels & Resorts",
  description: "Notes from the slow side of the Lidder valley.",
  path: "/post",
  image: "/img/jade-family.webp",
});

export default async function JournalPage() {
  const posts = await getAllPosts();

  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Journal", path: "/post" },
        ])}
      />
      <EditorialHeader
        eyebrow="Journal · Notes"
        title={
          <>
            Notes from the <em className="mark-sage">slow side.</em>
          </>
        }
        intro="Field notes, small observations, and the occasional practical guide. Written from the property, between cups of tea."
        aside={
          <div className="flex items-end justify-between border-t border-line pt-5">
            <p className="text-[11px] uppercase leading-[1.9] tracking-[0.16em] text-ink/65">
              Journal entries
              <br />
              Pahalgam · Kashmir
            </p>
            <span className="text-[10px] uppercase tracking-[0.18em] text-ink/65">
              {posts.length} {posts.length === 1 ? "note" : "notes"}
            </span>
          </div>
        }
      />

      <section className="shell pb-24 pt-2 md:pb-32">
        <h2 className="sr-only">Blog posts from Pahalgam</h2>
        {posts.length === 0 ? (
          <div className="border-t border-line pt-10" data-reveal>
            <p className="font-display text-[clamp(1.6rem,3vw,2.4rem)] leading-snug text-ink/70">
              Notes from the valley, coming soon.
            </p>
            <p className="body-copy mt-4 max-w-md">
              We&apos;re writing the first field notes from the property. In the
              meantime, write to us and we&apos;ll tell you what the valley is doing
              this week.
            </p>
            <TLink href="/contact" className="link-line mt-6 inline-block text-[11px] uppercase tracking-[0.2em]">
              Write to us →
            </TLink>
          </div>
        ) : (
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-12">
            {posts.map((post, i) => (
              <TLink
                key={post.slug}
                href={`/post/${post.slug}`}
                className="group flex h-full flex-col border-t border-line pt-6 data-reveal"
                style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
              >
                <div
                  className="relative aspect-[16/10] overflow-hidden rounded-[12px] bg-[var(--sd)]"
                  data-reveal="mask"
                  style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="reveal-media absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
                    src={post.image}
                    alt={post.imageAlt}
                    title={post.imageAlt}
                    loading="lazy"
                  />
                  <span className="absolute left-4 top-4 bg-[var(--iv)] px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[0.16em] text-[var(--ink)]">
                    {post.category}
                  </span>
                </div>
                <div className="mt-5 flex flex-1 items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/65">
                      {post.category} · {post.date}
                    </p>
                    <h3 className="mt-3 max-w-[22ch] font-display text-[clamp(1.3rem,1.85vw,1.65rem)] leading-[1.14] tracking-[-0.02em] transition-colors duration-500 group-hover:text-[var(--gd)]">
                      {post.title}
                    </h3>
                    <p className="mt-3 line-clamp-3 text-[15px] leading-relaxed text-ink/70">{post.excerpt}</p>
                  </div>
                  <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line transition-all duration-500 group-hover:border-[var(--gd)] group-hover:bg-[var(--es)] group-hover:text-[var(--iv)]">
                    <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="M2 12L12 2M12 2H4M12 2V10" stroke="currentColor" strokeWidth="1.2" />
                    </svg>
                  </span>
                </div>
              </TLink>
            ))}
          </div>
        )}
      </section>

      <EditorialNote
        eyebrow="The journal"
        title="Notes from the property"
        paragraphs={[
          "This is where we write the things that do not fit on a stay page: what the valley looks like before the traffic starts, why we keep the property small on purpose, and which short drives are worth taking when you have a free afternoon. The notes are written at the property, between cups of tea, by people who work here.",
          "Some entries are practical — a slow guide to Aru Valley, how far the valley is from Srinagar, what to carry in winter. Others are smaller observations about light, pine forest and the case for doing less on a holiday. None of them are written to rank for anything; they are here because guests ask us the same questions every week.",
          "New notes appear when there is something worth saying, not on a schedule. If you want to know what the valley is doing this week, write to us and we will tell you plainly. If you would like a subject covered here, mention it when you book and we will take notes.",
          "The journal is also a small archive of the house. A year from now these entries will read as a record of a particular season in the Lidder valley — which is, in the end, what a stay here is.",
        ]}
      />
    </>
  );
}
