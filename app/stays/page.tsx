import type { Metadata } from "next";
import {
  Band,
  MapBlock,
  PageHeader,
  StaysList,
} from "@/components/sections/Shared";
import { socialMeta } from "@/lib/seo";

export const metadata: Metadata = socialMeta({
  title: "Our Stays — Defoy Hotels & Resorts",
  description:
    "Four stays across Kashmir: Jade River Resort, Twin Towers, Still Season and Amber Resort, the first ones in the Lidder valley.",
  path: "/stays",
  image: "/img/jade-exterior.webp",
});

export default function StaysPage() {
  return (
    <>
      <PageHeader
        image="jade-exterior"
        label="Our Stays"
        title={<>Four stays, <em className="mark-sage">one valley.</em></>}
        intro="Each Defoy stay has its own character, its own team and a direct line to the people who run it."
      />
      <section className="iv" style={{ paddingTop: "4vh", paddingBottom: "6vh" }}>
        <StaysList />
      </section>
      <section className="sd">
        <p className="lab">The valley</p>
        <h2 data-split>The road ends. The <em className="mark-sage">river keeps going.</em></h2>
        <MapBlock />
      </section>
      <Band image="twin-lawn" />
    </>
  );
}
