// app/lib/site.ts
// Single source for the site's absolute URL (canonicals, sitemap, robots, JSON-LD).
// Set NEXT_PUBLIC_SITE_URL in Vercel to the primary domain, exactly as it is served
// (no trailing slash). Changing it requires a redeploy: NEXT_PUBLIC_ values are
// inlined at build time.
/** Public contact address. Used by /about, /contact and the legal pages. */
export const CONTACT_EMAIL = "marketmintapp@gmail.com";

export const SITE_URL =(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
  /\/+$/,
  ""
);
