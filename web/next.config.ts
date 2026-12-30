import type { NextConfig } from "next";

const dev = process.env.NODE_ENV === "development";

/// Everything loads from this site: fonts are self-hosted, images are local,
/// forms post to server actions. 'unsafe-inline' stays for scripts because
/// Next streams page data in inline scripts, and nonces would force every
/// page to render per request instead of being static. What this still
/// blocks: other sites framing the page, plugins, a rewritten <base>, forms
/// posting elsewhere, and any script, image or connection to another origin.
// ponytail: add the analytics origin here when GA4 goes in.
const CSP = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self'${dev ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(dev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

/// Same Tailwind 4 loader and baseline headers as Star Scanner, plus the CSP.
const nextConfig: NextConfig = {
  // This app lives in web/; without root, Next picks up the static site's lockfile one level up.
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
  /// The static site's addresses, so links and rankings carry over at launch.
  async redirects() {
    const pages = ["about", "custom-software", "leadsflowpro", "links", "nfc", "reviews", "seo-retainers", "sitemaker", "starscanner", "website-developer-navi-mumbai"];
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/404.html", destination: "/", permanent: true },
      { source: "/mysitemaker", destination: "/sitemaker", permanent: true },
      { source: "/mysitemaker.html", destination: "/sitemaker", permanent: true },
      ...pages.map((p) => ({ source: `/${p}.html`, destination: `/${p}`, permanent: true })),
    ];
  },
  async headers() {
    return [
      // The film's file names carry a number, so a new film gets a new name and browsers can keep this one.
      { source: "/film/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Content-Security-Policy", value: CSP },
          ...(dev ? [] : [{ key: "Strict-Transport-Security", value: "max-age=63072000" }]),
        ],
      },
    ];
  },
};

export default nextConfig;
