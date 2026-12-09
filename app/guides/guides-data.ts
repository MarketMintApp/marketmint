// app/guides/guides-data.ts
// Single list of guides: used by the /guides index, cross-links ("Guide 2"),
// page metadata and the sitemap. Order = guide number.

export type Guide = {
  n: number;
  slug: string;
  /** Page title / H1 (the "Guide N:" prefix is intentionally dropped). */
  title: string;
  /** Meta description. */
  description: string;
  /** One-line summary for the /guides index. */
  summary: string;
};

export const GUIDES: Guide[] = [
  {
    n: 1,
    slug: "gold-melt-value",
    title: "Gold melt value explained",
    description:
      "How gold melt value works: the formula (weight in troy oz × purity × spot price), a worked 14K example, and what melt value doesn’t cover.",
    summary: "The melt value formula, a worked 14K example, and what melt value leaves out.",
  },
  {
    n: 2,
    slug: "karat-purity-chart",
    title: "Karat purity chart",
    description:
      "Karat purity chart for 24K, 22K, 18K, 14K, 10K and 9K gold, with stamps like 585 and 750, how accurate stamps are, and which marks mean plated or filled gold.",
    summary: "What each karat and stamp means, from 24K to 9K, and which marks mean barely any gold.",
  },
  {
    n: 3,
    slug: "what-gold-buyers-pay",
    title: "What gold buyers actually pay",
    description:
      "What refiners, gold buyers, jewelers and pawn shops typically pay as a percent of melt value, why no one pays 100%, and how to get a fair offer.",
    summary: "Typical offers from refiners, gold buyers, jewelers and pawn shops, and how to get a fair one.",
  },
  {
    n: 4,
    slug: "is-my-gold-real",
    title: "How to tell if gold is real",
    description:
      "How to tell if gold is real: stamp, magnet, ceramic streak, density, acid and XRF tests compared, plus where each test falls short.",
    summary: "Stamp, magnet, streak, density, acid and XRF tests compared, and where each falls short.",
  },
  {
    n: 5,
    slug: "silver-melt-value",
    title: "Silver basics",
    description:
      "Silver melt value basics: purity marks like 925 and 999, a worked sterling example, silver content of pre-1965 US coins, and marks that mean little or no silver.",
    summary: "Silver purity marks, a worked sterling example, junk silver coins, and marks to watch for.",
  },
  {
    n: 6,
    slug: "platinum-melt-value",
    title: "Platinum basics",
    description:
      "Platinum melt value basics: what stamps like PT950, 900 Pt and 850 Pt mean, a worked ring example, and how to tell platinum from white gold and palladium.",
    summary: "Platinum stamps, a worked PT950 example, and how not to confuse it with white gold or palladium.",
  },
  {
    n: 7,
    slug: "faq",
    title: "FAQ",
    description:
      "Quick answers about melt value and selling gold, silver and platinum: price updates, scales, 585 stamps, stones, gold-filled jewelry, old coins and taxes.",
    summary: "Quick answers to the questions people ask most about melt value and selling.",
  },
];

export function guideByNumber(n: number): Guide {
  const g = GUIDES.find((x) => x.n === n);
  if (!g) throw new Error(`Unknown guide number ${n}`);
  return g;
}

export function guideBySlug(slug: string): Guide {
  const g = GUIDES.find((x) => x.slug === slug);
  if (!g) throw new Error(`Unknown guide slug ${slug}`);
  return g;
}

export const guidePath = (g: Guide) => `/guides/${g.slug}`;
