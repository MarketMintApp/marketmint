// app/sitemap.ts
import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/site";
import { GUIDES, guidePath } from "./guides/guides-data";
import { KARAT_PAGES, karatPagePath } from "./prices/karat-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL;

  // Keep this tight + intentional. Add more routes as you publish content pages.
  const routes: Array<{ path: string; priority?: number; changeFreq?: MetadataRoute.Sitemap[number]["changeFrequency"] }> =
    [
      { path: "/", priority: 1.0, changeFreq: "daily" },
      { path: "/gold", priority: 0.9, changeFreq: "daily" },
      { path: "/prices", priority: 0.9, changeFreq: "daily" },
      ...KARAT_PAGES.map((p) => ({ path: karatPagePath(p), priority: 0.8, changeFreq: "daily" as const })),
      { path: "/guides", priority: 0.7, changeFreq: "monthly" },
      ...GUIDES.map((g) => ({ path: guidePath(g), priority: 0.6, changeFreq: "monthly" as const })),
      { path: "/about", priority: 0.3, changeFreq: "yearly" },
      { path: "/contact", priority: 0.3, changeFreq: "yearly" },
      { path: "/privacy", priority: 0.2, changeFreq: "yearly" },
      { path: "/terms", priority: 0.2, changeFreq: "yearly" },
      { path: "/disclaimer", priority: 0.2, changeFreq: "yearly" },
    ];

  const now = new Date();

  return routes.map((r) => ({
    url: `${base}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFreq,
    priority: r.priority,
  }));
}
