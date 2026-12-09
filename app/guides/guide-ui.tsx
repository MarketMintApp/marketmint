// app/guides/guide-ui.tsx
// Shared building blocks for the guide pages (Server Components, no client JS).
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { SITE_URL } from "../lib/site";
import { guideByNumber, guideBySlug, guidePath } from "./guides-data";

/** Metadata for a guide page: unique title/description + absolute canonical. */
export function guideMetadata(slug: string): Metadata {
  const g = guideBySlug(slug);
  const url = `${SITE_URL}${guidePath(g)}`;
  return {
    title: g.title, // layout template adds " — MarketMint"
    description: g.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      siteName: "MarketMint",
      title: `${g.title} — MarketMint`,
      description: g.description,
      url,
    },
  };
}

/** Page shell: eyebrow, H1, body, then the calculator CTA and "Back to all guides". */
export function GuidePage({ slug, children }: { slug: string; children: ReactNode }) {
  const g = guideBySlug(slug);
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <article className="mx-auto max-w-3xl px-6 py-16">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
          <Link href="/guides" className="hover:underline">
            Guides
          </Link>{" "}
          · Guide {g.n}
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{g.title}</h1>

        <div className="mt-6 space-y-4 text-slate-300 leading-relaxed">{children}</div>

        <div className="mt-12 flex flex-col gap-4 border-t border-slate-800 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/gold"
            className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
          >
            Check your gold’s melt value
          </Link>
          <Link href="/guides" className="text-sm font-semibold text-emerald-300 hover:text-emerald-200">
            ← Back to all guides
          </Link>
        </div>
      </article>
    </div>
  );
}

export function H2({ children }: { children: ReactNode }) {
  return <h2 className="mt-10 text-xl font-semibold text-white">{children}</h2>;
}

export function P({ children }: { children: ReactNode }) {
  return <p>{children}</p>;
}

export function UL({ children }: { children: ReactNode }) {
  return <ul className="list-disc space-y-2 pl-6">{children}</ul>;
}

export function OL({ children }: { children: ReactNode }) {
  return <ol className="list-decimal space-y-2 pl-6">{children}</ol>;
}

export function B({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-slate-100">{children}</strong>;
}

/** External source link: new tab, rel="noopener". */
export function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener" className="text-emerald-300 underline-offset-2 hover:underline">
      {children}
    </a>
  );
}

/** Internal link to another page on the site (same tab). */
export function Int({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="text-emerald-300 underline-offset-2 hover:underline">
      {children}
    </Link>
  );
}

/** "Guide N" cross-reference, linked to that guide's page. */
export function GuideRef({ n }: { n: number }) {
  return (
    <Link href={guidePath(guideByNumber(n))} className="text-emerald-300 underline-offset-2 hover:underline">
      Guide {n}
    </Link>
  );
}

/** The melt-value formula as plain text in a styled box. */
export function Formula() {
  return (
    <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 px-4 py-3 font-mono text-sm text-emerald-100 sm:text-base">
      Melt value = weight in troy oz × purity × spot price per troy oz
    </div>
  );
}

/** "Tip" callout (the draft's "Your tip:" paragraphs). */
export function Tip({ children }: { children: ReactNode }) {
  return (
    <aside className="mt-8 rounded-xl border border-emerald-500/30 bg-slate-900/60 px-4 py-3">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">Tip</p>
      <p className="mt-1 text-slate-200">{children}</p>
    </aside>
  );
}

/** Responsive table: scrolls horizontally on small screens. */
export function Table({ head, rows }: { head: ReactNode[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-800">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-slate-900/60 text-xs uppercase tracking-wide text-slate-300">
          <tr>
            {head.map((h, i) => (
              <th key={i} scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800 bg-slate-950">
          {rows.map((r, i) => (
            <tr key={i} className="hover:bg-slate-900/30">
              {r.map((c, j) => (
                <td key={j} className={`px-4 py-3 align-top ${j === 0 ? "font-medium text-slate-100" : "text-slate-300"}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
