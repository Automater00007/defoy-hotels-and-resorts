import type { Metadata } from "next";
import {
  ContactBlock,
  FaqList,
  PageHeader,
} from "@/components/sections/Shared";
import { socialMeta } from "@/lib/seo";

export const metadata: Metadata = socialMeta({
  title: "Contact — Defoy Hotels & Resorts",
  description:
    "Tell us what you are planning and we will point you to the right stay in the Lidder valley, Kashmir.",
  path: "/contact",
  image: "/img/hero-pool.webp",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        image="hero-pool"
        label="Contact"
        title={<>Come <em className="mark-sage">slow down.</em></>}
        intro="Tell us what you are planning and we will point you to the right stay."
      />
      <section className="iv"><ContactBlock /></section>
      <section className="sd">
        <p className="lab">Good to know</p>
        <h2 data-split>Questions, answered.</h2>
        <FaqList />
      </section>
    </>
  );
}
