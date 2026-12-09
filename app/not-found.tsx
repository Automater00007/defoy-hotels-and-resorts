import TLink from "@/components/ui/TLink";
import { PageHeader } from "@/components/sections/Shared";

export default function NotFound() {
  return (
    <>
      <PageHeader
        image="hero-snow"
        label="404"
        title="The path ends here."
        intro="That page is not part of the valley. Try the homepage or get in touch."
      />
      <section className="iv">
        <TLink className="btn" href="/">Back to the site</TLink>
      </section>
    </>
  );
}
