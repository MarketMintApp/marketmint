// app/prices/[slug]/page.tsx
// One price page per karat/purity (14K gold, sterling silver, ...). Wording lives
// in ../karat-pages.ts. Prices come from the same cached snapshot as /prices
// (getSpotForPage), so these pages add no MetalCharts calls.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import MetalChartsCredit from "../../components/MetalChartsCredit";
import { formatUpdatedAt } from "../../lib/formatUpdatedAt";
import { getSpotForPage } from "../../lib/metalcharts";
import { guideBySlug, guidePath } from "../../guides/guides-data";
import { KARAT_PAGES, karatPageBySlug, karatPagePath, type KaratMetal } from "../karat-pages";

const GRAMS_PER_TROY_OUNCE = 31.1035;
const GRAMS_PER_DWT = 1.55517;

// Same "typical buyer offer" band as the gold calculator.
const OFFER_LOW = 0.75;
const OFFER_HIGH = 0.9;

const WEIGHTS: Array<{ label: string; detail?: string; grams: number }> = [
  { label: "1 g", grams: 1 },
  { label: "2 g", grams: 2 },
  { label: "5 g", grams: 5 },
  { label: "10 g", grams: 10 },
  { label: "20 g", grams: 20 },
  { label: "1 dwt", detail: "1.555 g", grams: GRAMS_PER_DWT },
  { label: "1 troy oz", detail: "31.1035 g", grams: GRAMS_PER_TROY_OUNCE },
];

const GUIDES_BY_METAL: Record<KaratMetal, string[]> = {
  gold: ["gold-melt-value", "karat-purity-chart", "what-gold-buyers-pay"],
  silver: ["silver-melt-value", "what-gold-buyers-pay"],
  platinum: ["platinum-melt-value", "what-gold-buyers-pay"],
};

const METAL_NAME: Record<KaratMetal, string> = { gold: "Gold", silver: "Silver", platinum: "Platinum" };

// Only the slugs in karat-pages.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return KARAT_PAGES.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = karatPageBySlug((await params).slug);
  if (!page) notFound();

  const url = karatPagePath(page);
  return {
    // `absolute` so the layout's "%s — MarketMint" template isn't appended
    title: { absolute: page.title },
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "MarketMint",
      title: page.title,
      description: page.metaDescription,
      url,
    },
  };
}

function formatMoney(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);
}

export default async function KaratPricePage({ params }: Props) {
  const page = karatPageBySlug((await params).slug);
  if (!page) notFound();

  const spot = await getSpotForPage();
  const spotPerOz = spot ? spot[page.metal] : null;

  // Price of the alloy (spot × purity), per unit of total weight.
  const perOz = spotPerOz != null ? spotPerOz * page.purity : null;
  const perGram = perOz != null ? perOz / GRAMS_PER_TROY_OUNCE : null;
  const perDwt = perGram != null ? perGram * GRAMS_PER_DWT : null;

  const show = (n: number | null) => (n != null ? formatMoney(n) : "—");
  const updated = formatUpdatedAt(spot?.updatedAt) ?? "—";
  const purityPct = `${(page.purity * 100).toFixed(1)}%`;

  // /gold preselects the karat from ?karat= (10, 14, 18, 22 or 24).
  // The 75–90% offer band is for gold; silver/platinum offers vary more.
  const showOffers = page.metal === "gold";
  const calculatorHref = page.metal === "gold" ? `/gold?karat=${Math.round(page.purity * 24)}` : null;
  const guides = GUIDES_BY_METAL[page.metal].map(guideBySlug);
  const others = KARAT_PAGES.filter((p) => p.slug !== page.slug);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <div className="mx-auto max-w-4xl px-4 pb-16 pt-10 space-y-10">
        {/* HEADER */}
        <header className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
            <Link href="/prices" className="hover:underline">
              MarketMint Prices
            </Link>{" "}
            · {page.label}
          </p>

          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">{page.h1}</h1>

          <p className="text-sm text-slate-300">
            {purityPct} {page.metal} · Stamped {page.stamps}
          </p>

          <div className="text-xs text-slate-400">
            Last updated: <span className="text-slate-200">{updated}</span>
            {spot ? (
              <>
                {" "}
                <span className="text-slate-600">•</span> <span className="text-slate-400">Source:</span>{" "}
                <span className="text-slate-200">{spot.source}</span>
              </>
            ) : null}
          </div>
          <MetalChartsCredit />
        </header>

        {/* PRICE BOX */}
        <section className="rounded-2xl border border-slate-800 bg-slate-950 p-5 shadow-[0_0_0_1px_rgba(16,185,129,0.08)]">
          <h2 className="text-lg font-semibold text-slate-50">{page.label} price today (USD)</h2>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              { label: "Per gram", value: perGram },
              { label: "Per pennyweight (dwt)", value: perDwt },
              { label: "Per troy ounce", value: perOz },
            ].map((card) => (
              <div key={card.label} className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
                <div className="text-xs uppercase tracking-wide text-slate-400">{card.label}</div>
                <div className="mt-1 text-2xl font-semibold text-slate-100">{show(card.value)}</div>
              </div>
            ))}
          </div>

          {spotPerOz != null ? (
            <p className="mt-3 text-xs text-slate-400 leading-relaxed">
              {METAL_NAME[page.metal]} spot is{" "}
              <span className="text-slate-200">{formatMoney(spotPerOz)}</span> per troy ounce of pure{" "}
              {page.metal}. {page.label} is {purityPct} {page.metal}, so these prices are spot × {purityPct}.
              1 troy oz = 31.1035 g, and 1 dwt = 1.55517 g.
            </p>
          ) : (
            <p className="mt-3 text-xs text-amber-200/80">
              Live prices are temporarily unavailable. Please check back shortly.
            </p>
          )}
        </section>

        {/* WEIGHT TABLE */}
        <section className="rounded-2xl border border-slate-800 bg-slate-950 p-5">
          <h2 className="text-lg font-semibold text-slate-50">What’s my piece worth?</h2>
          <p className="mt-1 text-xs text-slate-400 leading-relaxed">
            Melt value of {page.label} at common weights
            {showOffers ? ", and a typical buyer offer at 75–90% of melt (the same range our calculator uses)" : ""}.
            Weigh only the metal: stones and non-metal parts don’t count.
          </p>

          <div className="mt-4 overflow-x-auto rounded-xl border border-slate-800">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-900/60 text-xs uppercase tracking-wide text-slate-300">
                <tr>
                  <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">
                    Weight
                  </th>
                  <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">
                    Melt value
                  </th>
                  {showOffers ? (
                    <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">
                      Typical buyer offer (75–90%)
                    </th>
                  ) : null}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 bg-slate-950">
                {WEIGHTS.map((w) => {
                  const melt = perGram != null ? perGram * w.grams : null;
                  return (
                    <tr key={w.label} className="hover:bg-slate-900/30">
                      <th scope="row" className="whitespace-nowrap px-4 py-3 font-medium text-slate-100">
                        {w.label}
                        {w.detail ? <span className="ml-1 text-xs font-normal text-slate-400">({w.detail})</span> : null}
                      </th>
                      <td className="whitespace-nowrap px-4 py-3 text-slate-100">{show(melt)}</td>
                      {showOffers ? (
                        <td className="whitespace-nowrap px-4 py-3 text-slate-300">
                          {melt != null ? `${formatMoney(melt * OFFER_LOW)} – ${formatMoney(melt * OFFER_HIGH)}` : "—"}
                        </td>
                      ) : null}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {showOffers ? null : (
            <p className="mt-3 text-xs text-slate-400 leading-relaxed">
              Buyer offers for silver and platinum vary more than for gold. Get quotes from a few buyers and
              compare them to the melt value above.
            </p>
          )}
        </section>

        {/* ABOUT + FAQ */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-white">About {page.label}</h2>
          <p className="max-w-3xl text-slate-300 leading-relaxed">{page.intro}</p>

          <div className="max-w-3xl space-y-5 pt-2">
            {page.faq.map((f) => (
              <div key={f.q}>
                <h3 className="font-semibold text-slate-100">{f.q}</h3>
                <p className="mt-1 text-slate-300 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* LINKS */}
        <section className="space-y-6 border-t border-slate-800 pt-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {calculatorHref ? (
              <Link
                href={calculatorHref}
                className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
              >
                Calculate your exact piece
              </Link>
            ) : null}
            <Link href="/prices" className="text-sm font-semibold text-emerald-300 hover:text-emerald-200">
              All prices →
            </Link>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-slate-100">Related guides</h2>
            <ul className="mt-2 space-y-1.5 text-sm">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link href={guidePath(g)} className="text-emerald-300 underline-offset-2 hover:underline">
                    {g.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Other purities">
            <h2 className="text-sm font-semibold text-slate-100">Other purities</h2>
            <ul className="mt-2 flex flex-wrap gap-2">
              {others.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={karatPagePath(p)}
                    className="inline-block rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-medium text-slate-200 hover:bg-slate-800"
                  >
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </section>
      </div>
    </main>
  );
}
