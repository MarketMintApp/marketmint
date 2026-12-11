// app/gold/page.tsx
import type { Metadata } from "next";
import Link from "next/link";

import GoldCalculator from "../components/GoldCalculator";
import { AnimatedDisclosure } from "../components/AnimatedDisclosure";
import { getSpotForPage } from "../lib/metalcharts";
import { SITE_URL } from "../lib/site";

const TITLE = "Gold Melt Value Calculator (by Karat & Weight) | MarketMint";
const DESCRIPTION =
  "Calculate gold melt value by karat and weight using today’s spot price. Estimate how much your gold is worth and compare buyer quotes to avoid lowball offers.";

export const metadata: Metadata = {
  // `absolute` so the layout's "%s — MarketMint" template isn't appended twice
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/gold" },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  openGraph: {
    type: "website",
    siteName: "MarketMint",
    title: TITLE,
    description:
      "Instantly estimate how much your gold is worth using today’s spot price. Compare offers and avoid lowball quotes.",
    url: "/gold",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description:
      "Calculate gold melt value by karat and weight using today’s spot price. Use it to compare buyer offers.",
  },
};

function GoldStructuredData() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is melt value the same as what I’ll get paid?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "No. Melt value is a baseline. Buyer offers are often lower due to refining fees, verification, overhead, and margin.",
        },
      },
      {
        "@type": "Question",
        name: "How do I calculate gold price per gram?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "Spot prices are usually quoted per troy ounce. Melt value converts to grams and adjusts for karat purity. MarketMint also shows live prices by purity.",
        },
      },
      {
        "@type": "Question",
        name: "What’s the difference between 10k, 14k, and 18k gold?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "Karat measures purity. Higher karat means more gold content — and higher melt value for the same weight.",
        },
      },
      {
        "@type": "Question",
        name: "Why is my offer lower than the calculator result?",
        acceptedAnswer: {
          "@type": "Answer",
          text:
            "Offers include costs and risk. The fastest way to improve payout is to get multiple quotes and compare them.",
        },
      },
    ],
  };

  const webpageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/gold`,
    isPartOf: {
      "@type": "WebSite",
      name: "MarketMint",
      url: SITE_URL,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webpageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </>
  );
}

export default async function GoldCalculatorPage({
  searchParams,
}: {
  searchParams: Promise<{ karat?: string | string[] }>;
}) {
  const spot = await getSpotForPage();
  // ?karat=10|14|18|22|24 preselects the karat (linked from /prices/<karat>-gold)
  const karatParam = Number((await searchParams).karat);
  const initialKarat = [10, 14, 18, 22, 24].includes(karatParam) ? karatParam : undefined;

  return (
    <>
      {/* Structured data (WebPage + FAQ) */}
      <GoldStructuredData />

      <main className="min-h-screen bg-slate-950 text-slate-50">
        <div className="mx-auto max-w-4xl px-4 py-10 space-y-10">
          {/* HEADER */}
          <header className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
              MARKETMINT GOLD CALCULATOR
            </p>

            <h1 className="text-4xl font-semibold tracking-tight">
              Gold Melt Value Calculator (by Karat &amp; Weight)
            </h1>

            <p className="text-base text-slate-300 max-w-3xl leading-relaxed">
              Enter gold karat and weight to estimate gold melt value using today’s spot price.
              Use this baseline to compare buyer quotes and avoid lowball offers.
            </p>

            <div className="text-sm text-slate-300 max-w-3xl leading-relaxed">
              Want the market reference first? Check{" "}
              <Link href="/prices" className="text-emerald-300 hover:underline">
                live precious metal prices by purity
              </Link>{" "}
              (gold, silver, platinum).
            </div>
          </header>

          {/* CALCULATOR CARD */}
          <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-3">
            <GoldCalculator initialSpot={spot} initialKarat={initialKarat} />
          </section>

          {/* EDUCATION BLOCK */}
          <section className="space-y-4">
            <h2 className="text-xl font-semibold">Understanding melt value</h2>

            <p className="text-slate-300 max-w-3xl text-base leading-relaxed">
              Melt value is your reference point — not a guaranteed payout. Use it to sanity-check
              offers, spot lowball quotes, and decide where it’s worth getting a second opinion.
            </p>

            <AnimatedDisclosure
              title="Cash-for-gold & pawn shops"
              subtitle="Fastest payout, usually the lowest offer"
            >
              <ul className="space-y-1.5 text-[13px]">
                <li>• Often pay the lowest percentage of melt value.</li>
                <li>• Useful for emergency cash, but rarely the best long-term price.</li>
              </ul>
            </AnimatedDisclosure>

            <AnimatedDisclosure title="Local jewelers" subtitle="Better than pawn, still conservative">
              <ul className="space-y-1.5 text-[13px]">
                <li>• Commonly 10–30% higher than pawn shop offers.</li>
                <li>• Good balance of speed, trust, and payout — especially if you shop 2–3 stores.</li>
              </ul>
            </AnimatedDisclosure>

            <AnimatedDisclosure title="Private buyers & marketplaces" subtitle="Highest potential payout">
              <ul className="space-y-1.5 text-[13px]">
                <li>• Serious buyers can get closer to melt for desirable items.</li>
                <li>
                  • Build in safety: meet in public, and verify weight and karat at a jeweler when possible.
                </li>
              </ul>
            </AnimatedDisclosure>

            {/* FAQ (SEO / long-tail) */}
            <div className="pt-4 border-t border-slate-800">
              <h2 className="text-xl font-semibold">Gold melt value FAQ</h2>

              <div className="mt-3 space-y-3 text-sm text-slate-300 max-w-3xl leading-relaxed">
                <p>
                  <span className="font-semibold text-slate-100">
                    Is melt value the same as what I’ll get paid?
                  </span>{" "}
                  No. Melt value is a baseline. Buyer offers are often lower due to refining fees,
                  verification, overhead, and margin.
                </p>

                <p>
                  <span className="font-semibold text-slate-100">
                    How do I calculate gold price per gram?
                  </span>{" "}
                  Spot prices are usually quoted per troy ounce. Melt value converts to grams and
                  adjusts for karat purity. For quick comparisons, see{" "}
                  <Link href="/prices" className="text-emerald-300 hover:underline">
                    live prices by purity
                  </Link>
                  .
                </p>

                <p>
                  <span className="font-semibold text-slate-100">
                    What’s the difference between 10k, 14k, and 18k gold?
                  </span>{" "}
                  Karat measures purity. Higher karat means more gold content — and higher melt value
                  for the same weight.
                </p>

                <p>
                  <span className="font-semibold text-slate-100">
                    Why is my offer lower than the calculator result?
                  </span>{" "}
                  Offers include costs and risk. The fastest way to improve payout is to get multiple
                  quotes and compare them side by side.
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
