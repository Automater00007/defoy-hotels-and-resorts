import type { Metadata } from "next";
import { Bg, EditorialHeader } from "@/components/sections/Shared";
import TLink from "@/components/ui/TLink";
import { experiences, site } from "@/lib/content";
import { socialMeta } from "@/lib/seo";
import { JsonLd, breadcrumb } from "@/lib/schema";

export const metadata: Metadata = socialMeta({
  title: "Experiences — Defoy Hotels & Resorts",
  description:
    "A fire is lit at dusk, a path follows the river, and the valley does the rest. Six ways to spend a day in the Lidder valley.",
  path: "/experiences",
  image: "/img/twin-bonfire.webp",
});

export default function ExperiencesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Experiences", path: "/experiences" },
        ])}
      />
      <EditorialHeader
        eyebrow="Experiences · Pahalgam"
        title={
          <>
            Six ways to do nothing <em className="mark-sage">very well.</em>
          </>
        }
        intro="A fire is lit after dark. A path follows the water. The valley does the rest — nothing is scheduled for you."
        aside={
          <div className="flex items-end justify-between border-t border-line pt-5">
            <p className="text-[11px] uppercase leading-[1.9] tracking-[0.16em] text-ink/65">
              On the property
              <br />
              Ask us to arrange the rest
            </p>
            <TLink href="/contact" className="link-line text-[11px] uppercase tracking-[0.2em]">
              Enquire →
            </TLink>
          </div>
        }
      />

      <h2 className="sr-only">Experiences at Defoy Hotels &amp; Resorts, Pahalgam</h2>

      <section className="shell pb-24 md:pb-32">
        {experiences.map((exp, i) => {
          const flip = i % 2 === 1;
          return (
            <article
              key={exp.title}
              className="grid scroll-mt-28 gap-8 border-t border-line py-10 md:grid-cols-12 md:gap-10 md:py-16"
            >
              <div
                className={`md:col-span-7 ${flip ? "md:order-2 md:col-start-6" : ""}`}
                data-reveal="zoom"
              >
                <div className="group relative aspect-[16/11] overflow-hidden rounded-[12px] bg-[var(--sd)]">
                  <Bg k={exp.image} />
                  <span className="absolute left-5 top-5 bg-[var(--iv)] px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-[var(--ink)]">
                    {exp.meta}
                  </span>
                </div>
              </div>

              <div
                className={`flex flex-col justify-center md:col-span-4 ${
                  flip ? "md:order-1 md:col-start-1 md:row-start-1" : "md:col-start-9"
                }`}
                data-reveal="zoom"
                style={{ ["--reveal-delay" as string]: "90ms" }}
              >
                <span className="num">0{i + 1}</span>
                <h3 className="mt-4 font-display text-[clamp(2rem,3.6vw,3.5rem)] leading-[0.96] tracking-[-0.03em]">
                  {exp.title}
                </h3>
                <p className="mt-4 font-display text-[1.15rem] leading-snug text-ink/70">
                  {exp.subtitle}
                </p>
                <p className="body-copy mt-5">{exp.body}</p>
                <div className="mt-7 flex items-center gap-4">
                  <span className="h-px w-10 bg-[var(--line)]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/65">
                    {exp.meta}
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <section className="relative overflow-hidden border-t border-line bg-[var(--sd)] py-20" data-reveal="zoom">
        <div className="shell flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-ink/65" data-reveal>
              One more thing
            </p>
            <p
              className="mt-5 max-w-[22ch] font-display text-[clamp(1.9rem,3.6vw,3.4rem)] leading-[1] tracking-[-0.03em]"
              data-reveal
            >
              The best thing here is the one we <em>cannot schedule.</em>
            </p>
          </div>
          <div className="flex flex-wrap gap-4" data-reveal="zoom" style={{ ["--reveal-delay" as string]: "100ms" }}>
            <TLink className="btn" href="/contact">
              Plan your stay
            </TLink>
            <a href={site.whatsappHref} className="link-line self-center text-[11px] uppercase tracking-[0.2em] text-ink/65">
              WhatsApp us →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
