import type { NextConfig } from "next";

// Removed features → most relevant remaining page.
// statusCode 301 (Next's `permanent: true` would send a 308).
const REMOVED_ROUTES: Array<[source: string, destination: string]> = [
  ["/value", "/gold"],
  ["/items", "/gold"],
  ["/offers", "/gold"],
  ["/offers/hub", "/gold"],
  ["/sell", "/gold"],
  ["/login", "/"],
  ["/admin", "/"],
  ["/pdf/success", "/"],
];

const nextConfig: NextConfig = {
  // Treat every user agent as "HTML-limited": metadata (title, canonical,
  // verification, OG) is always rendered in <head> of the server HTML, even on
  // per-request pages, instead of being streamed into <body>.
  htmlLimitedBots: /.*/,
  async redirects() {
    return REMOVED_ROUTES.map(([source, destination]) => ({
      source,
      destination,
      statusCode: 301 as const,
    }));
  },
};

export default nextConfig;
