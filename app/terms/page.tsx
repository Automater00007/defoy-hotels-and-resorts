import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/Shared";
import { socialMeta } from "@/lib/seo";

export const metadata: Metadata = socialMeta({
  title: "Terms — Defoy Hotels & Resorts",
  description: "Terms for direct bookings and enquiries with Defoy Hotels & Resorts.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHeader
        image="jade-exterior"
        label="Legal"
        title="Terms."
        intro="The simple terms for direct bookings and enquiries."
      />
      <section className="iv">
        <article className="article">
          <p>
            Each Defoy stay is run by its own team and takes direct bookings.
            The terms for a reservation — including advance payment and
            cancellation — are confirmed by that property when you book.
          </p>
          <h2>Direct booking</h2>
          <p>
            Jade River confirms a booking with a 50% advance. Check-in is 2:00
            PM and check-out is 12:00 noon at Jade River and Twin Towers. Other
            stays may differ, so please confirm with the property.
          </p>
          <h2>Enquiries</h2>
          <p>
            Sending an enquiry does not create a reservation. A stay is confirmed
            only when the property has replied and accepted your booking.
          </p>
          <h2>Questions</h2>
          <p>
            Write to <a href="mailto:info@defoy.in">info@defoy.in</a> and we will
            put you in touch with the right team.
          </p>
        </article>
      </section>
    </>
  );
}
