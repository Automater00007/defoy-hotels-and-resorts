import type { Metadata } from "next";
import {
  AboutBlocks,
  Band,
  BigCopy,
  Bg,
  ContactBlock,
  DayInValley,
  ExperiencesTrack,
  FaqList,
  Hero,
  HomeGallery,
  JournalCards,
  MapBlock,
  Marquee,
  StaysAccordion,
  StaysCards,
  Stats,
  Way,
  ZoomSection,
} from "@/components/sections/Shared";
import TLink from "@/components/ui/TLink";
import { socialMeta } from "@/lib/seo";

export const revalidate = 60;

export const metadata: Metadata = {
  ...socialMeta({
    title: "Defoy Hotels & Resorts — Stays in Pahalgam, Kashmir",
    description:
      "Small stays in Kashmir. A riverside resort and mountain hotels in the Lidder valley, each with its own character.",
    path: "/",
  }),
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />

      <section className="iv" data-dot="About">
        <div className="two">
          <div className="stk">
            <p className="lab">01 / About Defoy</p>
            <h2 data-split>Small stays, big <em className="mark-sage">valley.</em></h2>
            <TLink className="btn" href="/about" style={{ marginTop: 34 }}>Our Story</TLink>
          </div>
          <div>
            <BigCopy>
              Defoy is a family of small stays in Kashmir. We build close
              to the river and the pine, keep our rooms few and our service
              personal, and let the valley do the rest.
            </BigCopy>
            <AboutBlocks />
            <div className="pair">
              <div className="rv"><Bg k="valley-sunset" /></div>
              <div className="rv"><Bg k="still-lawn" /></div>
            </div>
          </div>
        </div>
      </section>

      <section className="dk" data-dot="Our Stays">
        <p className="lab">02 / Our Stays</p>
        <h2 data-split>Four places, <em className="mark-sage">one way</em> of welcoming.</h2>
        <StaysAccordion />
        <StaysCards />
        <Stats />
        <TLink className="btn" href="/stays" style={{ marginTop: "8vh", background: "var(--iv)" }}>
          View All Stays
        </TLink>
      </section>

      <DayInValley />

      <section className="iv" data-dot="The Defoy Way">
        <p className="lab">04 / The Defoy Way</p>
        <h2 data-split>Slow, small and <em className="mark-sage">close to home.</em></h2>
        <Way />
      </section>

      <ZoomSection />

      <ExperiencesTrack />

      <section className="iv" data-dot="Gallery">
        <p className="lab">06 / Gallery</p>
        <h2 data-split>Frames the <em className="mark-sage">valley</em> already made.</h2>
        <HomeGallery />
        <TLink className="btn" href="/gallery" style={{ marginTop: "7vh" }}>
          Open The Gallery
        </TLink>
      </section>

      <section className="sd" data-dot="The Valley">
        <p className="lab">07 / The Valley</p>
        <h2 data-split>Close to <em className="mark-sage">everything</em> that matters.</h2>
        <p className="section-intro">
          Our first properties sit along the Lidder, a short drive from the
          meadows and the river road. Srinagar is a day&apos;s drive away; the
          valley is right outside the door.
        </p>
        <MapBlock />
      </section>

      <section className="iv" data-dot="Journal">
        <p className="lab">08 / Journal</p>
        <h2 data-split>Notes from the <em className="mark-sage">slow side.</em></h2>
        <JournalCards />
      </section>

      <section className="sd" data-dot="Good to Know">
        <p className="lab">09 / Good to Know</p>
        <h2 data-split>Questions, <em className="mark-sage">answered.</em></h2>
        <FaqList />
      </section>

      <Band image="hero-pool" />

      <section className="iv" data-dot="Contact">
        <p className="lab">10 / Contact</p>
        <ContactBlock />
      </section>
    </>
  );
}
