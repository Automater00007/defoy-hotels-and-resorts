import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SiteChrome from "@/components/SiteChrome";
import { JsonLd, organizationSchema } from "@/lib/schema";
import { site } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

/* Xogul type system: Manrope carries the experience, Inter the information.
   Fonts are self-hosted so builds never depend on fonts.googleapis.com. */
const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  display: "swap",
  variable: "--font-inter",
  weight: "100 900",
});
const manrope = localFont({
  src: "./fonts/manrope-latin.woff2",
  display: "swap",
  variable: "--font-manrope",
  weight: "200 800",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Defoy Hotels & Resorts — Stays in Pahalgam, Kashmir",
    // Page titles are already absolute; the template only satisfies Next's type.
    template: "%s",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.legalName }],
  keywords: [
    "Defoy Hotels and Resorts",
    "hotels in Kashmir",
    "Jade River Resort",
    "Twin Towers Pahalgam",
    "Still Season Pahalgam",
    "Amber Resort",
    "Lidder valley stays",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.name,
    title: "Defoy Hotels & Resorts — Stays in Pahalgam, Kashmir",
    description: site.shortDescription,
    images: [
      { url: "/og-default.jpg", width: 1200, height: 630, alt: "Jade River Resort in the snow at dusk" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Defoy Hotels & Resorts — Stays in Pahalgam, Kashmir",
    description: site.shortDescription,
    images: ["/og-default.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#241c0e",
  colorScheme: "light",
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${manrope.variable} ${inter.variable}`}>
      <head>
        <link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="preload" as="image" href="/img/hero-fire.webp" fetchPriority="high" />
        <JsonLd data={organizationSchema()} />
      </head>
      <body>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
