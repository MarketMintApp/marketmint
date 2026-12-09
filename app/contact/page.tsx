// app/contact/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL } from "../lib/site";

const TITLE = "Contact MarketMint";
const DESCRIPTION =
  "Questions, corrections, or feedback about MarketMint’s gold melt value calculator and live metal prices? Email us; we aim to reply within a few business days.";

export const metadata: Metadata = {
  // `absolute` so the layout's "%s — MarketMint" template isn't appended
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    siteName: "MarketMint",
    title: TITLE,
    description: DESCRIPTION,
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="text-3xl font-semibold text-white">Contact</h1>

        <p className="mt-4 text-slate-300">
          Questions, corrections, or feedback about MarketMint? Email us at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-emerald-300 hover:underline">
            {CONTACT_EMAIL}
          </a>
          . We read every message and aim to reply within a few business days.
        </p>

        <p className="mt-4 text-slate-300">
          Please note: we can’t appraise individual items or make offers by email. For a quick
          estimate, use the{" "}
          <Link href="/gold" className="text-emerald-300 hover:underline">
            gold calculator
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
