import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
    minimumCacheTTL: 31536000,
    qualities: [45, 50, 60, 65, 75, 82],
    deviceSizes: [640, 750, 828, 1000, 1080, 1200, 1600],
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    const immutable = [
      { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
    ];
    return [
      { source: "/img/:path*", headers: immutable },
      { source: "/logo.png", headers: immutable },
      { source: "/favicon-32.png", headers: immutable },
      { source: "/apple-touch-icon.png", headers: immutable },
      {
        source: "/((?!studio).*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.sanity.io https://*.sanity.io",
              "style-src 'self' 'unsafe-inline' https://cdn.sanity.io https://*.sanity.io",
              "font-src 'self' data: https://fonts.gstatic.com https://cdn.sanity.io https://*.sanity.io",
              "img-src 'self' data: blob: https:",
              "media-src 'self' blob: https:",
              "connect-src 'self' https://cdn.sanity.io https://*.api.sanity.io https://*.apicdn.sanity.io",
              "frame-src 'self' https://www.google.com https://maps.google.com https://*.sanity.io",
              "worker-src 'self' blob:",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self' mailto:",
              "frame-ancestors 'self'",
            ].join("; "),
          },
        ],
      },
      {
        source: "/studio/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.sanity.io",
              "style-src 'self' 'unsafe-inline' https://cdn.sanity.io",
              "img-src 'self' data: blob: https:",
              "font-src 'self' data: https://cdn.sanity.io",
              "connect-src 'self' https://cdn.sanity.io https://*.api.sanity.io https://*.apicdn.sanity.io",
              "frame-src 'self' https://*.sanity.io https://*.static.sanity.build",
              "worker-src 'self' blob:",
              "object-src 'none'",
              "base-uri 'self'",
            ].join("; "),
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/blog", destination: "/post", permanent: true },
      { source: "/blog/:slug", destination: "/post/:slug", permanent: true },
      { source: "/journal", destination: "/post", permanent: true },
    ];
  },
};

export default nextConfig;
