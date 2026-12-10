import type { Metadata } from "next";
import {
  Band,
  GalleryFilters,
  GalleryTiles,
  PageHeader,
} from "@/components/sections/Shared";
import { socialMeta } from "@/lib/seo";

export const metadata: Metadata = socialMeta({
  title: "Gallery — Defoy Hotels & Resorts",
  description: "A few frames from our stays and the valley around them.",
  path: "/gallery",
  image: "/img/jade-balcony.webp",
});

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        image="jade-balcony"
        label="Gallery"
        title={<>Frames the <em className="mark-sage">valley</em> already made.</>}
        intro="A few frames from our stays and the valley around them."
      />
      <section className="iv">
        <GalleryFilters />
        <GalleryTiles />
      </section>
      <Band image="hero-pool" />
    </>
  );
}
