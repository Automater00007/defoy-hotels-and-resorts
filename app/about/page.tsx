import type { Metadata } from "next";
import {
  AboutBlocks,
  Band,
  BigCopy,
  Bg,
  PageHeader,
  Stats,
  Way,
} from "@/components/sections/Shared";
import { socialMeta } from "@/lib/seo";

export const metadata: Metadata = socialMeta({
  title: "About — Defoy Hotels & Resorts",
  description:
    "Defoy Hotels & Resorts is a family of stays in the Lidder valley, Kashmir, run with care and close to our guests.",
  path: "/about",
  image: "/img/valley-sunset.webp",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        image="valley-sunset"
        label="About Defoy"
        title={<>Small stays, big <em className="mark-sage">valley.</em></>}
        intro="Defoy Hotels & Resorts is a family of stays in the Lidder valley, Kashmir, run with care and close to our guests."
      />
      <section className="iv">
        <div className="two">
          <div className="stk">
            <p className="lab">Our story</p>
            <h2 data-split>Built <em className="mark-sage">beside the river,</em> not around a lobby.</h2>
          </div>
          <div>
            <BigCopy>
              The Lidder valley is not a place you rush. The river has run
              this valley longer than any of us. We build close to the water and
              the pine, keep our rooms few and our service personal, and let the
              valley do the rest.
            </BigCopy>
            <AboutBlocks />
            <div className="pair">
              <div className="rv"><Bg k="jade-balcony" /></div>
              <div className="rv"><Bg k="hero-snow" /></div>
            </div>
          </div>
        </div>
      </section>
      <section className="sd">
        <p className="lab">The Defoy way</p>
        <h2 data-split>Slow, small and <em className="mark-sage">close to home.</em></h2>
        <Way />
      </section>
      <section className="dk">
        <p className="lab">In numbers</p>
        <h2 data-split><em className="mark-sage">Small numbers.</em> That is the point.</h2>
        <Stats />
      </section>
      <section className="iv">
        <div className="two">
          <div className="stk">
            <p className="lab">Careers</p>
            <h2 data-split>Come and work in the valley.</h2>
          </div>
          <div>
            <BigCopy>
              We are always glad to hear from people who care about hospitality,
              good food and quiet, thoughtful service.
            </BigCopy>
            <a className="btn" style={{ marginTop: 36 }} href="mailto:info@defoy.in?subject=Careers">
              Write To Us
            </a>
          </div>
        </div>
      </section>
      <Band image="hero-pool" />
    </>
  );
}
