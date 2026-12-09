// app/guides/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "../lib/site";
import { GUIDES, guidePath } from "./guides-data";

const DESCRIPTION =
  "Plain-English guides to gold, silver and platinum melt value: the formula, karat and purity charts, what buyers pay, testing gold, and common questions.";

export const metadata: Metadata = {
  title: "Gold, silver & platinum guides", // layout template adds " — MarketMint"
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/guides` },
  openGraph: {
    type: "website",
    siteName: "MarketMint",
    title: "Gold, silver & platinum guides — MarketMint",
    description: DESCRIPTION,
    url: `${SITE_URL}/guides`,
  },
};

export default function GuidesIndexPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-3xl px-6 py-16">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">MarketMint guides</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Guides</h1>
        <p className="mt-4 text-slate-300">
          Short, practical guides to melt value, purity marks, and selling gold, silver, and platinum.
        </p>

        <ol className="mt-8 space-y-3">
          {GUIDES.map((g) => (
            <li key={g.slug}>
              <Link
                href={guidePath(g)}
                className="group block rounded-2xl border border-slate-800 bg-slate-900/30 p-5 transition hover:border-emerald-500/30 hover:bg-slate-900/45"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Guide {g.n}</p>
                <h2 className="mt-1 text-lg font-semibold text-white group-hover:text-emerald-200">{g.title}</h2>
                <p className="mt-1 text-sm text-slate-300">{g.summary}</p>
              </Link>
            </li>
          ))}
        </ol>

        <div className="mt-10">
          <Link
            href="/gold"
            className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
          >
            Check your gold’s melt value
          </Link>
        </div>
      </div>
    </div>
  );
}
