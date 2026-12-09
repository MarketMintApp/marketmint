// app/about/page.tsx
import type { Metadata } from "next";
import { CONTACT_EMAIL } from "../lib/site";

const TITLE = "About MarketMint";
const DESCRIPTION =
  "MarketMint is a free, independent tool that shows what your gold, silver, and platinum are worth as raw metal, using live spot prices, purity, and weight.";

export const metadata: Metadata = {
  // `absolute` so the layout's "%s — MarketMint" template isn't appended
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    siteName: "MarketMint",
    title: TITLE,
    description: DESCRIPTION,
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="text-3xl font-semibold text-white">About MarketMint</h1>

        <p className="mt-4 text-slate-300">
          MarketMint is a free, independent tool that helps you understand what your gold, silver,
          and platinum are worth as raw metal, before you talk to a buyer.
        </p>

        <h2 className="mt-10 text-xl font-semibold text-white">Why it exists</h2>
        <p className="mt-3 text-slate-300">
          Selling old jewelry, coins, or scrap can be confusing. A buyer quotes a number, and most
          people have no easy way to tell whether it’s fair. MarketMint gives you a quick,
          transparent baseline: the melt value of your item based on live spot prices, its purity,
          and its weight.
        </p>

        <h2 className="mt-10 text-xl font-semibold text-white">How the numbers work</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-300">
          <li>
            Spot prices for gold, silver, and platinum come from MetalCharts and refresh several
            times a day.
          </li>
          <li>
            Melt value = spot price × purity × weight. For example, 14K gold is 14/24 (about 58.3%)
            pure.
          </li>
          <li>
            We also show a typical dealer range of 85–90% of melt value, because buyers pay less
            than melt to cover testing, refining, and margin.
          </li>
        </ul>

        <h2 className="mt-10 text-xl font-semibold text-white">What MarketMint is not</h2>
        <p className="mt-3 text-slate-300">
          MarketMint is not a buyer, dealer, pawn shop, or appraiser. We don’t buy or sell metal,
          and our estimates are not offers. Items with brand, design, gemstone, or collectible
          value can be worth more than melt value; for those, consider a qualified appraiser.
        </p>

        <h2 className="mt-10 text-xl font-semibold text-white">No sign-up, no personal data</h2>
        <p className="mt-3 text-slate-300">
          You don’t need an account, and the calculator doesn’t ask for your name or email. The
          site is supported by advertising.
        </p>

        <h2 className="mt-10 text-xl font-semibold text-white">Contact</h2>
        <p className="mt-3 text-slate-300">
          Questions or corrections? Email us at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-emerald-300 hover:underline">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
