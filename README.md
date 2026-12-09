# Defoy Hotels & Resorts

Production website for **defoyhotelsandresorts.com**, built with **Next.js 15**
and **Sanity**. The layout, motion and copy come from the approved prototype in
`../defoy-site`; the photography comes from the real Defoy stays in `public/img/`.

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. The Sanity Studio is at <http://localhost:3000/studio>.

## Structure

```
app/                        App Router pages, API routes, sitemap, robots, manifest
  page.tsx                  Home (all prototype sections, in order)
  stays/ about/ experiences/ gallery/ contact/
  post/                     Journal index and /post/[slug] articles
  studio/[[...tool]]/       Sanity Studio (mounted at /studio)
  api/draft                 Presentation-tool + manual draft preview
  api/revalidate            Signed Sanity webhook
  api/enquiry               Stores enquiries in Sanity
  api/reviews               Stores guest reviews for moderation
  globals.css               Prototype design tokens and layout/motion styles
components/
  SiteChrome.tsx            Nav, footer, loader, curtain transition, lightbox, dots
  SiteMotion.tsx            GSAP + Lenis behaviour from the prototype
  sections/Shared.tsx       Reusable section markup (exact prototype classes)
  EnquiryForm.tsx           Contact form with Sanity write + mail fallback
  studio/                   Studio document actions
lib/                        Site content, posts data layer, SEO and JSON-LD
sanity/                     Client, image builder, GROQ queries and schemas
public/img/                 Real photography from Jade River, Twin Towers, Still Season
```

The original static site (`index.html`, `assets/`, `jade/`, `Still-Season/`,
`Twin-Tower/`) is kept alongside the Next.js app for reference. It is not part of
the deployed app.

## Sanity

Copy `.env.example` to `.env.local` and set:

```bash
NEXT_PUBLIC_SITE_URL=https://defoyhotelsandresorts.com
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_read_token
SANITY_WRITE_TOKEN=your_write_token
SANITY_PREVIEW_SECRET=a_long_random_string
SANITY_REVALIDATE_SECRET=a_long_random_string
```

Without credentials the site still works: the journal uses the three built-in
posts and enquiries fall back to the visitor's email app. The Studio shows a
setup panel instead of loading.

Create a Sanity webhook pointing to `https://defoyhotelsandresorts.com/api/revalidate`
with the `SANITY_REVALIDATE_SECRET` so published posts appear immediately.

## Motion

GSAP + ScrollTrigger drive the pinned day-in-the-valley story, the zoom section,
the horizontal experiences track, clip-path reveals and counters. Lenis provides
smooth scrolling. `prefers-reduced-motion` disables all of it. The gradient
curtain between routes is played before `router.push()` so the swap happens
under the cover, exactly like the prototype.

## Deploy

Deploy the repository root to Vercel (or any Next.js host) and point
`defoyhotelsandresorts.com` at the deployment. Set `NEXT_PUBLIC_SITE_URL` in the
production environment so canonicals, OG tags and the sitemap use the right domain.
