import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/Shared";
import { socialMeta } from "@/lib/seo";

export const metadata: Metadata = socialMeta({
  title: "Privacy — Defoy Hotels & Resorts",
  description: "How Defoy Hotels & Resorts handles the information you share with us.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        image="still-lawn"
        label="Legal"
        title="Privacy."
        intro="How we handle the information you share with us."
      />
      <section className="iv">
        <article className="article">
          <p>
            Defoy Hotels &amp; Resorts, operated by Defoy Innovation Solutions Pvt
            Ltd, collects only the details you give us when you make an enquiry —
            your name, email address, travel dates and the plan you describe.
          </p>
          <h2>How we use it</h2>
          <p>
            We use those details to answer your enquiry and help you choose the
            right stay. We do not sell them, and we do not add you to marketing
            lists without your permission.
          </p>
          <h2>Storage</h2>
          <p>
            Enquiries may be stored in our content system so our team can follow
            up. Access is limited to the people who need it. If you would like a
            message removed, write to <a href="mailto:info@defoy.in">info@defoy.in</a>.
          </p>
          <h2>Questions</h2>
          <p>
            For anything about this notice, email <a href="mailto:info@defoy.in">info@defoy.in</a>.
          </p>
        </article>
      </section>
    </>
  );
}
