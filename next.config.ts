import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/**
 * CSP without nonces so pages stay statically prerendered. Inline scripts are
 * needed by Next's hydration payload and JSON-LD; everything else is locked to
 * our own origin plus Vercel Blob for clinic photos.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://va.vercel-scripts.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.public.blob.vercel-storage.com https://images.unsplash.com",
  "font-src 'self'",
  `connect-src 'self' https://vitals.vercel-insights.com https://va.vercel-scripts.com${isDev ? " ws:" : ""}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // PGlite (local fallback database) ships WASM and must not be bundled.
  serverExternalPackages: ["@electric-sql/pglite"],
  // Admin clinic photos are uploaded through a server action (max 4 MB each).
  experimental: {
    serverActions: { bodySizeLimit: "5mb" },
    // Without DATABASE_URL every build worker boots its own in-memory PGlite
    // (~150 MB each); cap the workers so local builds fit in memory. Builds
    // with a real database (Vercel + Neon) keep full parallelism.
    ...(process.env.DATABASE_URL ? {} : { cpus: 2, staticGenerationMinPagesPerWorker: 40 }),
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    // The partnership page became the home page (B2B first; clinics are a sub-section).
    return [
      { source: "/partner", destination: "/#partner", permanent: true },
      // The speciality clinics run at AVVVS Ayur Speciality Clinic, Kozhikode, which has its own site.
      { source: "/ayurveda-centre", destination: "https://clinic.avvvs.com", permanent: true },
      // The Vercel address serves the same site; send it to the brand domain so search engines index one copy.
      { source: "/:path*", has: [{ type: "host", value: "glovedarevive.vercel.app" }], destination: "https://revive.gloveda.co/:path*", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
};

export default nextConfig;
