/**
 * Single source of truth for the Defoy Hotels & Resorts marketing site.
 *
 * These values mirror the approved prototype exactly. Sanity can take over the
 * journal (`post` documents) and moderation of reviews; everything else stays
 * here so the site renders even before the CMS is configured.
 */

export const site = {
  name: "Defoy Hotels & Resorts",
  legalName: "Defoy Innovation Solutions Pvt Ltd",
  tagline: "Life, slowed by the valley.",
  description:
    "Defoy Hotels & Resorts is a collection of independent stays in Kashmir, with our first properties in the Lidder valley. Riverside rooms, mountain hotels and unhurried hospitality, each with its own character.",
  shortDescription:
    "Independent stays in Kashmir, each with its own character. Riverside rooms, mountain hotels and a slower way to be here.",
  email: "info@defoy.in",
  phone: "+91 9541898820",
  phoneHref: "tel:+9195418988820",
  whatsapp: "919541898820",
  whatsappHref: "https://wa.me/919541898820",
  address: "Pahalgam, Jammu & Kashmir",
  locality: "Pahalgam",
  region: "Jammu & Kashmir",
  postalCode: "192125",
  country: "IN",
  lat: 33.8828,
  lng: 75.2715,
  url: "https://defoyhotelsandresorts.com",
} as const;

export const nav = [
  { label: "Our Stays", href: "/stays" },
  { label: "About", href: "/about" },
  { label: "Experiences", href: "/experiences" },
  { label: "Gallery", href: "/gallery" },
  { label: "Journal", href: "/post" },
  { label: "Contact", href: "/contact" },
] as const;

export const mobileNav = [
  { label: "Home", href: "/" },
  ...nav,
] as const;

/** Photography shipped with the site. Keys match the prototype's IMG map. */
export const img: Record<string, string> = {
  "hero-fire": "/img/hero-fire.webp",
  "hero-snow": "/img/hero-snow.webp",
  "hero-pool": "/img/hero-pool.webp",
  "valley-sunset": "/img/valley-sunset.webp",
  "jade-exterior": "/img/jade-exterior.webp",
  "jade-winter": "/img/jade-winter.webp",
  "jade-lounge": "/img/jade-lounge.webp",
  "jade-balcony": "/img/jade-balcony.webp",
  "jade-firepit": "/img/jade-firepit.webp",
  "jade-family": "/img/jade-family.webp",
  "jade-window": "/img/jade-window.webp",
  "twin-exterior": "/img/twin-exterior.webp",
  "twin-lawn": "/img/twin-lawn.webp",
  "twin-bonfire": "/img/twin-bonfire.webp",
  "twin-restaurant": "/img/twin-restaurant.webp",
  "still-exterior": "/img/still-exterior.webp",
  "still-lawn": "/img/still-lawn.webp",
  "still-balcony": "/img/still-balcony.webp",
  "still-facade": "/img/still-facade.webp",
  "still-pool-dusk": "/img/still-pool-dusk.webp",
  logo: "/logo.png",
};

export type StayRow = { label: string; value: string; href?: string };

export type Stay = {
  n: string;
  i: keyof typeof img;
  int: string;
  t: string;
  d: string;
  m: string[];
  u?: string;
  rows: StayRow[];
};

export const stays: Stay[] = [
  {
    n: "Jade River",
    i: "jade-winter",
    int: "Jade River Resort",
    t: "Life, slowed by the river.",
    d: "Thirteen rooms on the banks of the Lidder, with wooden walls, amber light and pine behind. Every room opens toward water or pine.",
    m: ["Pahalgam", "13 rooms", "Riverside", "Direct booking only"],
    u: "https://jaderiverresort.defoy.in/",
    rows: [
      { label: "Location", value: "Pahalgam, 192125" },
      { label: "Rooms", value: "13: balcony rooms, suites and duplex family rooms" },
      { label: "Coordinates", value: "33.8828° N · 75.2715° E" },
      { label: "Check-in / out", value: "2:00 PM / 12:00 noon" },
      { label: "Booking", value: "Direct only, 50% advance" },
      { label: "Phone", value: "+91 9541898820", href: "tel:+919541898820" },
      {
        label: "Email",
        value: "jaderiverresort@defoy.in",
        href: "mailto:jaderiverresort@defoy.in",
      },
    ],
  },
  {
    n: "Twin Towers",
    i: "twin-exterior",
    int: "Twin Towers",
    t: "A quieter kind of escape.",
    d: "Twenty-five rooms in two wings on the road to Pahalgam: warm timber, a lawn that does the welcoming, and the valley outside.",
    m: ["Dehwathu, Pahalgam", "25 rooms", "2,200 m", "Aura restaurant"],
    u: "https://twintowers.defoy.in/",
    rows: [
      { label: "Location", value: "Dehwathu, Pahalgam 192401" },
      { label: "Rooms", value: "25: 22 premium rooms with balcony, 3 attic rooms" },
      { label: "Altitude", value: "2,200 m" },
      { label: "Coordinates", value: "33.9231° N · 75.2731° E" },
      { label: "Check-in / out", value: "2:00 PM / 12:00 noon" },
      {
        label: "Dining",
        value: "Breakfast 7:30–10:00, lunch 12:30–3:00, dinner 7:00–10:00",
      },
      { label: "Phone", value: "+91 9541898817", href: "tel:+919541898817" },
      {
        label: "Email",
        value: "twintowers@defoy.in",
        href: "mailto:twintowers@defoy.in",
      },
    ],
  },
  {
    n: "Still Season",
    i: "still-exterior",
    int: "Still Season",
    t: "Pause. Reconnect.",
    d: "A calm hotel for slowing down, with premium balcony rooms, an executive suite and Aura dining, surrounded by the quiet of the mountains.",
    m: ["Laddi, Pahalgam", "Balcony rooms", "Restaurant & cafe", "Library bar"],
    u: "https://stillseason.defoy.in/",
    rows: [
      { label: "Location", value: "Laddi, Pahalgam 192401" },
      { label: "Rooms", value: "Premium rooms with balcony and an executive suite" },
      { label: "Dining", value: "Aura Restaurant and Cafe, Library Bar" },
      { label: "Phone", value: "+91 9541898817", href: "tel:+919541898817" },
      {
        label: "Email",
        value: "stillseason@defoy.in",
        href: "mailto:stillseason@defoy.in",
      },
    ],
  },
  {
    n: "Amber Resort",
    i: "valley-sunset",
    int: "Amber Resort",
    t: "Another way to slow down.",
    d: "A Defoy stay with a character of its own, opening soon in the valley. Talk to us and we will help you plan your visit.",
    m: ["Lidder valley", "Opening soon"],
    rows: [
      { label: "Booking", value: "Enquire through Defoy" },
      {
        label: "Email",
        value: "info@defoy.in",
        href: "mailto:info@defoy.in?subject=Amber%20Resort",
      },
    ],
  },
];

export type Experience = {
  title: string;
  subtitle: string;
  body: string;
  meta: string;
  image: keyof typeof img;
};

export const experiences: Experience[] = [
  {
    title: "Bonfire evenings",
    subtitle: "Fire, water, and a sky with too many stars.",
    body: "Beside the Lidder, after dark, we light a fire. Kashmiri nights are cold in the best way. Sit close and stay as long as you like.",
    meta: "Every clear evening · Riverside",
    image: "twin-bonfire",
  },
  {
    title: "River walks",
    subtitle: "No guide. No schedule. No destination.",
    body: "Follow the water at your own pace. The path goes as far as you want it to. Some guests walk for twenty minutes; others disappear for three hours.",
    meta: "Dawn to dusk · Self-guided",
    image: "jade-window",
  },
  {
    title: "Valley sightseeing",
    subtitle: "Aru, Betaab, Chandanwari.",
    body: "The valley keeps its famous places close. The meadows at Aru, the Betaab river bend and the road to Chandanwari all sit within a short drive.",
    meta: "Half and full day · By road",
    image: "hero-snow",
  },
  {
    title: "Dining at Aura",
    subtitle: "Local produce, a warm room, a long table.",
    body: "A kitchen that cooks for the house, a library bar for the end of the day, and ingredients drawn from the valley around us.",
    meta: "Breakfast, lunch and dinner · Twin Towers and Still Season",
    image: "twin-restaurant",
  },
  {
    title: "Photography",
    subtitle: "Every corner already framed.",
    body: "Wooden facades, water in front, pine behind. The light changes every hour and never repeats itself. Bring the camera you keep meaning to use.",
    meta: "Golden hour · Across the property",
    image: "jade-balcony",
  },
  {
    title: "Family days",
    subtitle: "Lawns, rooms, unhurried afternoons.",
    body: "Spacious lawns and quiet corners for everyone. Children run; parents sit. There is room to retreat when the day is done.",
    meta: "All day · Lawns and family rooms",
    image: "jade-family",
  },
];

export type GalleryItem = {
  caption: string;
  image: keyof typeof img;
  category: "Landscapes" | "Evenings";
};

export const gallery: GalleryItem[] = [
  { caption: "Lawn at Twin Towers", image: "twin-lawn", category: "Landscapes" },
  { caption: "Balcony at first light", image: "still-balcony", category: "Landscapes" },
  { caption: "Jade River at dusk", image: "jade-winter", category: "Evenings" },
  { caption: "Fire pit evening", image: "jade-firepit", category: "Evenings" },
  { caption: "Aura dining room", image: "twin-restaurant", category: "Evenings" },
  { caption: "Pines from the balcony", image: "still-lawn", category: "Landscapes" },
  { caption: "Golden hour on the ridge", image: "valley-sunset", category: "Landscapes" },
  { caption: "Snow on the Lidder", image: "hero-snow", category: "Landscapes" },
  { caption: "Evening by the fire", image: "hero-fire", category: "Landscapes" },
  { caption: "Still Season in snow", image: "still-facade", category: "Evenings" },
  { caption: "First light over the valley", image: "jade-balcony", category: "Landscapes" },
  { caption: "Evening by the pool", image: "still-pool-dusk", category: "Evenings" },
];

export const homeGallery: { caption: string; image: keyof typeof img; s: number; h: string }[] = [
  { caption: "Lawn at Twin Towers", image: "twin-lawn", s: 5, h: "34vw" },
  { caption: "Balcony at first light", image: "still-balcony", s: 3, h: "26vw" },
  { caption: "Jade River at dusk", image: "jade-winter", s: 4, h: "34vw" },
  { caption: "Fire pit evening", image: "jade-firepit", s: 3, h: "26vw" },
  { caption: "Aura dining room", image: "twin-restaurant", s: 4, h: "26vw" },
  { caption: "Pines from the balcony", image: "still-lawn", s: 5, h: "26vw" },
  { caption: "Golden hour on the ridge", image: "valley-sunset", s: 6, h: "30vw" },
  { caption: "Snow on the Lidder", image: "hero-snow", s: 6, h: "30vw" },
];

export type StaticPost = {
  slug: string;
  title: string;
  date: string;
  description: string;
  image: keyof typeof img;
  heroImage?: keyof typeof img;
  category?: string;
  read?: string;
  body?: string[];
  quote?: string;
};

export const journalPosts: StaticPost[] = [
  {
    slug: "family-resorts-in-pahalgam",
    title: "Family Resorts in Pahalgam: A Guide to the Perfect Family Stay",
    date: "5 Dec 2026",
    description:
      "Compare stays, nearby sights and how to plan a comfortable family holiday in Kashmir.",
    image: "jade-family",
    heroImage: "jade-family",
    category: "Travel guide",
    read: "6 min",
    quote: "A family holiday should feel like a house, not a hotel.",
  },
  {
    slug: "luxury-resorts-in-pahalgam",
    title: "Luxury Resorts in Pahalgam: Find Your Perfect Stay",
    date: "3 Dec 2026",
    description:
      "Riverside stays, scenic locations and tips for choosing the right Kashmir holiday stay.",
    image: "jade-lounge",
    heroImage: "jade-lounge",
    category: "Travel guide",
    read: "5 min",
    quote: "Luxury here is quiet, attentive, and almost invisible.",
  },
  {
    slug: "betaab-valley-pahalgam",
    title: "Betaab Valley Pahalgam: Complete Travel Guide",
    date: "1 Dec 2026",
    description: "Travel tips, timings and nearby places for a visit to Betaab Valley.",
    image: "valley-sunset",
    heroImage: "valley-sunset",
    category: "Travel guide",
    read: "7 min",
    quote: "Aru is not a checklist. It is a meadow, a road, and the decision to stop walking.",
  },
];

export const faqs = [
  {
    q: "How do I book a stay?",
    a: "Each stay takes direct bookings through its own website, phone and WhatsApp, with no booking engines in between. For help choosing, send us an enquiry and we will point you to the right one.",
  },
  {
    q: "What are check-in and check-out times?",
    a: "At Jade River and Twin Towers, check-in is 2:00 PM and check-out is 12:00 noon. Still Season may differ, so confirm with the property.",
  },
  {
    q: "Do I pay in advance?",
    a: "Jade River confirms a booking with a 50% advance. Terms for the other stays are on their own sites.",
  },
  {
    q: "How far is the airport?",
    a: "Srinagar Airport is about 96 km from Pahalgam, roughly one and a half to two hours by road.",
  },
  {
    q: "Where can I book Amber Resort?",
    a: "Send us an enquiry through this page and we will help you plan your stay at Amber Resort.",
  },
];

export const principles = [
  {
    title: "Small by design",
    body: "Few rooms, quiet corridors and a team that remembers the small things. Our stays feel like a house you have been given the keys to.",
    path: "M4 52L22 18l10 16 8-10 20 28Z",
  },
  {
    title: "Rooted in the valley",
    body: "Our first properties sit beside the Lidder, with Aru, Betaab and Baisaran a short drive away. The valley is the reason we are here.",
    path: "M4 26q9-9 18 0t18 0t18 0M4 42q9-9 18 0t18 0t18 0",
  },
  {
    title: "Personal and direct",
    body: "Speak to the people who run the property — by phone, WhatsApp or email. No booking engines in between.",
    path: "M8 12h48v28H28l-12 12V40H8Z",
  },
  {
    title: "Made to slow down",
    body: "Bonfires, river walks and long dinners. Nothing is scheduled, and nothing here is rushed.",
    path: "M32 6c8 14 18 20 18 32a18 18 0 0 1-36 0c0-8 8-12 18-32Z",
  },
];

export const distances = [
  { place: "Srinagar Airport", time: "96 km · 1.5 to 2 hr" },
  { place: "Pahalgam market", time: "10 min" },
  { place: "Baisaran", time: "20 min" },
  { place: "Betaab Valley", time: "25 min" },
  { place: "Aru Valley", time: "35 min" },
  { place: "Chandanwari", time: "40 min" },
  { place: "Lidderwat", time: "2 hr" },
];

export const mapPins = [
  { label: "Jade River", x: 250, y: 318, ty: 354 },
  { label: "Twin Towers", x: 500, y: 262, ty: 236 },
  { label: "Still Season", x: 700, y: 214, ty: 248 },
  { label: "Amber Resort", x: 870, y: 228, ty: 200 },
];

export const stats = [
  { n: 4, label: "Stays in the family" },
  { n: 13, label: "Rooms at Jade River" },
  { n: 25, label: "Rooms at Twin Towers" },
  { n: 96, label: "Km from Srinagar Airport" },
];

export const daySteps = [
  {
    time: "First light",
    title: "The valley wakes slowly.",
    mark: "valley",
    body: "Mist lifts off the Lidder and the day begins with nothing on the schedule.",
    image: "hero-snow",
  },
  {
    time: "Midday",
    title: "Walk until the path ends.",
    mark: "path ends",
    body: "River walks, Aru and Betaab by road, and long lunches with a view.",
    image: "jade-balcony",
  },
  {
    time: "Golden hour",
    title: "The light does the decorating.",
    mark: "light",
    body: "Photographers wander out and the lawns turn gold.",
    image: "hero-fire",
  },
  {
    time: "Night",
    title: "Fire, water and a lot of stars.",
    mark: "stars",
    body: "Bonfires, long dinners and the sound of the river.",
    image: "twin-bonfire",
  },
];

export const heroTitles = [
  "Defoy Hotels & Resorts — Stays in Pahalgam, Kashmir",
  "Our Stays — Defoy Hotels & Resorts",
  "About — Defoy Hotels & Resorts",
  "Experiences — Defoy Hotels & Resorts",
  "Gallery — Defoy Hotels & Resorts",
  "Contact — Defoy Hotels & Resorts",
] as const;

export const enquiryInterests = [
  "General enquiry",
  "Jade River Resort",
  "Twin Towers",
  "Still Season",
  "Amber Resort",
  "Group or event",
] as const;
