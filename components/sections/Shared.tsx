import type { CSSProperties, ReactNode } from "react";
import TLink from "@/components/ui/TLink";
import HeroVideo from "@/components/ui/HeroVideo";
import EnquiryForm from "@/components/EnquiryForm";
import {
  daySteps,
  distances,
  experiences,
  faqs,
  gallery,
  homeGallery,
  img,
  journalPosts,
  principles,
  stats,
  stays,
} from "@/lib/content";

type ImgKey = keyof typeof img;

export function Bg({ k, className = "im" }: { k: ImgKey; className?: string }) {
  return <div className={className} data-bg={img[k]} aria-hidden="true" />;
}

export function Hero() {
  return (
    <header className="hero dk hero-video">
      {/* Still frame underneath the film: visible while it loads and if autoplay is blocked. */}
      <div id="sls">
        <div className="sl"><Bg k="hero-fire" className="si" /></div>
      </div>
      <HeroVideo />
      <canvas className="dust" id="dust" aria-hidden="true" />
      <div className="cue"><i />Scroll</div>
      <div className="hc">
        <p className="lab f">Kashmir · Lidder valley</p>
        <h1 data-split>Life, slowed by the <em className="mark-sage">valley.</em></h1>
        <div className="f hc-actions">
          <TLink className="btn" href="/stays">Explore Our Stays</TLink>
          <TLink className="btn gh" href="/about">Our Story</TLink>
        </div>
      </div>
      <div className="hbar f">
        <div className="find">
          <select id="sel" aria-label="Choose a stay" defaultValue="https://jaderiverresort.defoy.in/">
            <option value="https://jaderiverresort.defoy.in/">Jade River Resort</option>
            <option value="https://twintowers.defoy.in/">Twin Towers</option>
            <option value="https://stillseason.defoy.in/">Still Season</option>
            <option value="#amber">Amber Resort</option>
          </select>
          <button className="btn" id="go" type="button">Visit Stay</button>
        </div>
      </div>
    </header>
  );
}

export function PageHeader({
  image,
  label,
  title,
  intro,
}: {
  image: ImgKey;
  label: string;
  title: ReactNode;
  intro: string;
}) {
  return (
    <header className="ph dk">
      <Bg k={image} />
      <div>
        <p className="lab f">{label}</p>
        <h1 data-split>{title}</h1>
        <p className="f">{intro}</p>
      </div>
    </header>
  );
}

export function Band({ image = "hero-pool" }: { image?: ImgKey }) {
  return (
    <section className="band dk">
      <Bg k={image} />
      <div>
        <p className="lab">Plan your stay</p>
        <h2 data-split>Come <em className="mark-sage">slow down.</em></h2>
        <p>Tell us what you are planning and we will point you to the right stay.</p>
        <TLink className="btn" href="/contact">Plan Your Stay</TLink>
      </div>
    </section>
  );
}

export function EditorialHeader({
  eyebrow,
  title,
  intro,
  aside,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="pt-[68px] md:pt-[80px]">
      <div className="shell">
        <div className="flex items-center justify-between gap-4 border-b border-line py-5" data-reveal="fade">
          <div className="flex min-w-0 items-center gap-4">
            <span className="eyebrow truncate text-ink/65">{eyebrow}</span>
          </div>
          <span className="eyebrow shrink-0 text-ink/65">Defoy Hotels &amp; Resorts</span>
        </div>

        <div className="grid gap-10 pt-12 pb-14 md:grid-cols-12 md:pt-20 md:pb-20">
          <div className="md:col-span-8">
            <h1
              className="text-[clamp(2.4rem,6.2vw,6.4rem)] leading-[0.88] tracking-[-0.05em]"
              data-reveal
            >
              {title}
            </h1>
          </div>
          <div className="flex flex-col justify-end gap-6 md:col-span-4">
            {intro ? (
              <p className="body-copy max-w-md" data-reveal style={{ ["--reveal-delay" as string]: "100ms" }}>
                {intro}
              </p>
            ) : null}
            {aside ? (
              <div data-reveal="zoom" style={{ ["--reveal-delay" as string]: "180ms" }}>
                {aside}
              </div>
            ) : null}
          </div>
        </div>

        {children}
      </div>
    </header>
  );
}

export function Marquee() {
  const names = ["Jade River", "Twin Towers", "Still Season", "Amber Resort"];
  return (
    <div className="mq iv" aria-hidden="true">
      <div className="sk"><div className="mt" data-mt>
        {[0, 1].map((n) =>
          names.map((name) => <span key={`${n}-${name}`}>{name}<b /></span>),
        )}
      </div></div>
    </div>
  );
}

export function BigCopy({ children }: { children: ReactNode }) {
  return <p className="big">{children}</p>;
}

export function AboutBlocks() {
  return (
    <div className="three">
      <div><h3>Who we are</h3><p>Defoy Hotels &amp; Resorts, operated by Defoy Innovation Solutions Pvt Ltd.</p></div>
      <div><h3>What we run</h3><p>Four stays, each with its own character: Jade River, Twin Towers, Still Season and Amber Resort.</p></div>
    </div>
  );
}

export function StaysAccordion() {
  return (
    <div className="ac" id="ac">
      {stays.map((stay, i) => (
        <article className={`pn${i === 0 ? " o" : ""}`} tabIndex={0} key={stay.n}>
          <Bg k={stay.i} />
          <h3 className="vn">{stay.n}</h3>
          <div className="pb">
            <h3>{stay.n}</h3>
            <p className="ti">{stay.t}</p>
            <p>{stay.d}</p>
            <div className="chips">{stay.m.map((chip) => <span key={chip}>{chip}</span>)}</div>
            {stay.u ? (
              <a className="btn" href={stay.u} target="_blank" rel="noopener noreferrer">
                Visit {stay.n}
              </a>
            ) : (
              <TLink className="btn" href="/contact" data-int={stay.int}>
                Enquire About {stay.n}
              </TLink>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

/** Mobile-first replacement for the accordion: all four stays, no hidden properties. */
export function StaysCards() {
  return (
    <div className="stays-cards">
      {stays.map((stay, i) => (
        <article
          className="sc-card"
          key={stay.n}
          data-reveal
          style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
        >
          <Bg k={stay.i} />
          <div className="sc-body">
            <p className="sc-k">0{i + 1} / 0{stays.length}</p>
            <h3>{stay.n}</h3>
            <p className="sc-t">{stay.t}</p>
            <p className="sc-d">{stay.d}</p>
            <div className="chips">
              {stay.m.map((chip) => <span key={chip}>{chip}</span>)}
            </div>
            {stay.u ? (
              <a className="btn" href={stay.u} target="_blank" rel="noopener noreferrer">
                Visit {stay.n}
              </a>
            ) : (
              <TLink className="btn" href="/contact" data-int={stay.int}>
                Enquire About {stay.n}
              </TLink>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

export function Stats() {
  return (
    <div className="stats">
      {stats.map((stat) => (
        <div className="stat" key={stat.label}>
          <b data-n={stat.n}>0</b><span>{stat.label}</span>
        </div>
      ))}
    </div>
  );
}

export function Way() {
  return (
    <div className="way">
      {principles.map(principle => (
        <div key={principle.title}>
          <svg viewBox="0 0 64 64" aria-hidden="true">
            <path pathLength={1} d={principle.path} />
          </svg>
          <h3>{principle.title}</h3>
          <p>{principle.body}</p>
        </div>
      ))}
    </div>
  );
}

export function DayInValley() {
  return (
    <section className="day dk" data-dot="A Day In The Valley">
      <div className="dy-b">
        {daySteps.map((step) => <Bg key={step.time} k={step.image} className="dy-i" />)}
      </div>
      <p className="lab dy-l">03 / A Day In The Valley</p>
      <div className="dy-c"><div className="dy-t">
        {daySteps.map((step) => (
          <div className="dy-s" key={step.time}>
            <p className="tm">{step.time}</p>
            <h2>
              {(() => {
                const [before, after] = step.title.split(step.mark);
                return <>{before}<em className="mark-sage">{step.mark}</em>{after}</>;
              })()}
            </h2>
            <p>{step.body}</p>
          </div>
        ))}
      </div></div>
      <div className="xp dyp"><b className="dyc">First light</b><div className="bar"><i /></div><span>Night</span></div>
    </section>
  );
}

export function ZoomSection() {
  return (
    <section className="zm">
      <Bg k="jade-window" className="zm-i" />
      <div className="zm-o" />
      <div className="zm-t"><h2 data-split>Every stay is built to face the <em className="mark-sage">valley.</em></h2></div>
    </section>
  );
}

export function ExperiencesTrack({ home = true }: { home?: boolean }) {
  return (
    <section className="ex dk" data-dot={home ? "Experiences" : undefined}>
      <div className="trk" id={home ? "trkh" : "trk"}>
        <div className="xi0">
          <p className="lab">{home ? "05 / Experiences" : "Six ways"}</p>
          <h2 data-split>
            {home ? (
              <>Nothing is scheduled. <em className="mark-sage">Everything is possible.</em></>
            ) : (
              <>Six ways to do nothing <em className="mark-sage">very well.</em></>
            )}
          </h2>
          <p>Six ways to spend a day in the valley, none of them on a timetable.</p>
          <span className="hint hint-d"><i />Keep scrolling</span>
          <span className="hint hint-m"><i />Swipe to explore</span>
        </div>
        {experiences.map((experience, i) => (
          <div className={`xc${i % 2 ? " lo" : ""}`} key={experience.title}>
            <Bg k={experience.image} />
            <span className="ch">{experience.meta.split(" · ")[0]}</span>
            <h3>{experience.title}</h3>
            <p>{experience.subtitle}</p>
          </div>
        ))}
        <div className="xend">
          <h3>{home ? "See every way to spend a day." : "Ready when you are."}</h3>
          <TLink className="btn" href={home ? "/experiences" : "/contact"}>
            {home ? "All Experiences" : "Plan Your Stay"}
          </TLink>
        </div>
      </div>
      <div className="xp"><b>01</b><div className="bar"><i /></div><span>06</span></div>
    </section>
  );
}

export function HomeGallery() {
  return (
    <div className="gal">
      {homeGallery.map((tile, i) => (
        <div
          className="tl rv"
          data-reveal="mask"
          style={{ "--s": tile.s, "--h": tile.h, "--reveal-delay": `${(i % 3) * 120}ms` } as CSSProperties}
          key={tile.caption}
        >
          <Bg k={tile.image} className="im reveal-media" />
          <span>{tile.caption}</span>
        </div>
      ))}
    </div>
  );
}

export function GalleryTiles() {
  return (
    <div className="gal2" id="gal2">
      {gallery.map((tile, i) => (
        <div
          className="gt rv"
          data-i={i}
          data-reveal="mask"
          tabIndex={0}
          role="button"
          aria-label={`Open ${tile.caption}`}
          style={{ "--reveal-delay": `${(i % 3) * 120}ms` } as CSSProperties}
          key={tile.caption}
        >
          <Bg k={tile.image} className="im reveal-media" />
          <span>{tile.caption}</span>
        </div>
      ))}
    </div>
  );
}

export function MapBlock() {
  return (
    <div className="mapw">
      <div className="rv vphoto"><Bg k="hero-snow" /></div>
      <div>
        <p className="lab">Within reach</p>
        <ul className="dist">
          {distances.map((d) => <li key={d.place}>{d.place}<span>{d.time}</span></li>)}
        </ul>
      </div>
    </div>
  );
}

export function FaqList() {
  return (
    <div style={{ marginTop: "9vh", maxWidth: 980 }}>
      {faqs.map((faq) => (
        <div className="fq" key={faq.q}>
          <button type="button" aria-expanded="false">{faq.q}<i>+</i></button>
          <div className="fa"><div><p>{faq.a}</p></div></div>
        </div>
      ))}
    </div>
  );
}

export function ContactBlock() {
  return (
    <div className="cg">
      <div className="ct">
        <h3>Jade River Resort</h3>
        <p>Pahalgam 192125</p>
        <a href="tel:+919541898820">+91 9541898820</a>
        <a href="mailto:jaderiverresort@defoy.in">jaderiverresort@defoy.in</a>
        <h3>Twin Towers</h3>
        <p>Dehwathu, Pahalgam 192401</p>
        <a href="tel:+919541898817">+91 9541898817</a>
        <a href="mailto:twintowers@defoy.in">twintowers@defoy.in</a>
        <h3>Still Season</h3>
        <p>Laddi, Pahalgam 192401</p>
        <a href="mailto:stillseason@defoy.in">stillseason@defoy.in</a>
        <h3>Amber Resort</h3>
        <a href="mailto:info@defoy.in?subject=Amber%20Resort">info@defoy.in</a>
      </div>
      <EnquiryForm />
    </div>
  );
}

export function StaysList() {
  return (
    <div id="stl">
      {stays.map((stay) => (
        <article className="st" key={stay.n}>
          <div className="rv st-i"><Bg k={stay.i} /></div>
          <div className="up">
            <p className="lab">{stay.m[0]}</p>
            <h2>{stay.n}</h2>
            <p className="ti2">{stay.t}</p>
            <p>{stay.d}</p>
            <dl className="dl">
              {stay.rows.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.href ? <a href={row.href}>{row.value}</a> : row.value}</dd>
                </div>
              ))}
            </dl>
            <div className="bt">
              {stay.u && <a className="btn" href={stay.u} target="_blank" rel="noopener noreferrer">Visit Website</a>}
              {stay.u ? (
                <TLink className="btn gh" href="/contact" data-int={stay.int}>Enquire</TLink>
              ) : (
                <TLink className="btn" href="/contact" data-int={stay.int}>Enquire About {stay.n}</TLink>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function ExperienceList() {
  return (
    <div className="xl">
      {experiences.map((experience) => (
        <div className="up" key={experience.title}>
          <h3>{experience.title}</h3>
          <span>{experience.meta}</span>
          <p>{experience.subtitle}</p>
          <p>{experience.body}</p>
        </div>
      ))}
    </div>
  );
}

export function JournalCards() {
  return (
    <div className="jg">
      {journalPosts.map((post) => (
        <TLink className="jc" href={`/post/${post.slug}`} key={post.slug}>
          <div className="rv"><Bg k={post.image} /></div>
          <div className="jb">
            <small>Travel guide · {post.date}</small>
            <h3>{post.title}</h3>
            <p>{post.description}</p>
          </div>
        </TLink>
      ))}
    </div>
  );
}
