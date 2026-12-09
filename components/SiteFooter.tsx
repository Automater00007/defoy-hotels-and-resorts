import TLink from "@/components/ui/TLink";
import { site, stays } from "@/lib/content";

const exploreLinks = [
  { label: "Our Stays", href: "/stays" },
  { label: "Experiences", href: "/experiences" },
  { label: "Gallery", href: "/gallery" },
  { label: "Journal", href: "/post" },
];

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="dk">
      <div className="fl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="Defoy Hotels & Resorts" />
        <div className="fb">
          <p>Life, slowed by the valley.</p>
          <p className="fbl">
            Independent stays in Kashmir — the first ones in the Lidder valley.
          </p>
        </div>
      </div>

      <div className="fc">
        <div>
          <h4>Explore</h4>
          <ul>
            {exploreLinks.map((link) => (
              <li key={link.href}>
                <TLink href={link.href}>{link.label}</TLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            {companyLinks.map((link) => (
              <li key={link.href}>
                <TLink href={link.href}>{link.label}</TLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>The Stays</h4>
          <ul>
            {stays.map((stay) => (
              <li key={stay.n}>
                {stay.u ? (
                  <a href={stay.u} target="_blank" rel="noopener noreferrer">
                    {stay.n}
                  </a>
                ) : (
                  <TLink href="/stays">{stay.n}</TLink>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="fbar">
        <p>
          © {year} {site.name}
          <br />
          Operated by {site.legalName}
        </p>
        <p>
          {site.address} · {site.postalCode}
        </p>
        <p>
          <TLink href="/privacy">Privacy</TLink> · <TLink href="/terms">Terms</TLink>
        </p>
      </div>
    </footer>
  );
}
