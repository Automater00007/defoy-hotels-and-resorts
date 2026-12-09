import Link from "next/link";
import { sanityConfigured } from "@/sanity/env";
import StudioLoader from "./StudioLoader";

export const dynamic = "force-dynamic";

export default function StudioPage() {
  if (!sanityConfigured) {
    return (
      <div style={{ maxWidth: 640, margin: "0 auto", padding: "12vh 6vw", fontFamily: "var(--in)" }}>
        <p className="lab">Defoy · CMS</p>
        <h2 style={{ fontSize: "clamp(32px,5vw,56px)" }}>The Studio needs a Sanity project.</h2>
        <p style={{ marginTop: 20 }}>Add your credentials to <code>.env.local</code> and restart the server:</p>
        <pre style={{ marginTop: 20, padding: 20, background: "var(--sd)", overflowX: "auto" }}>
          {`NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id\nNEXT_PUBLIC_SANITY_DATASET=production\nSANITY_API_TOKEN=your_read_token`}
        </pre>
        <p style={{ marginTop: 20 }}>Until then the public journal uses the built-in posts.</p>
        <Link href="/" style={{ display: "inline-block", marginTop: 32, textDecoration: "underline" }}>
          ← Back to the site
        </Link>
      </div>
    );
  }
  return <StudioLoader />;
}
