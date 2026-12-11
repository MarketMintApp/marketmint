"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AdSlot from "./AdSlot";
import MetalChartsCredit from "./MetalChartsCredit";
import { formatUpdatedAt } from "../lib/formatUpdatedAt";

type GoldCalculatorProps = {
  showHeading?: boolean;
  /** Server-rendered live prices (from getSpotForPage), so every page shows the same snapshot. */
  initialSpot?: SpotResponse | null;
  /** Gold karat to start on (from /gold?karat=); defaults to 14. */
  initialKarat?: number;
};

const METAL_OPTIONS = [
  { label: "Gold", value: "gold" },
  { label: "Silver", value: "silver" },
  { label: "Platinum", value: "platinum" },
];

const GRAMS_PER_TROY_OUNCE = 31.1035;

// Gold uses true karat labels. 24K is treated as 99.9% (999 fine), like the
// karat chart and /prices, so it's stored as karat-equivalent 0.999 * 24.
const GOLD_PURITY_OPTIONS = [
  { label: "10K", value: 10 },
  { label: "14K", value: 14 },
  { label: "18K", value: 18 },
  { label: "22K", value: 22 },
  { label: "24K", value: 0.999 * 24 }, // 23.976
];

// Silver/platinum use “purity” options, stored as karat-equivalent (purity * 24)
// so calculateMeltValue stays unchanged (purity = karat/24).
//
// Labels intentionally short so they fit in the UI cleanly.
const SILVER_PURITY_OPTIONS = [
  { label: "999", value: 0.999 * 24 }, // 23.976
  { label: "925", value: 0.925 * 24 }, // 22.2
  { label: "900", value: 0.9 * 24 }, // 21.6
  { label: "800", value: 0.8 * 24 }, // 19.2
];

const PLATINUM_PURITY_OPTIONS = [
  { label: "999", value: 0.999 * 24 }, // 23.976
  { label: "950", value: 0.95 * 24 }, // 22.8
  { label: "900", value: 0.9 * 24 }, // 21.6
  { label: "850", value: 0.85 * 24 }, // 20.4
];

/**
 * IMPORTANT: pricing math stays exactly the same.
 * Do not change this function unless we explicitly revise assumptions.
 */
function calculateMeltValue(karat: number, grams: number, spotPrice: number) {
  if (!karat || !grams || !spotPrice) return 0;

  const purity = karat / 24; // gold karat OR "karat-equivalent" for other metals
  const gramsPerTroyOunce = 31.1035;

  const value = (grams * purity * spotPrice) / gramsPerTroyOunce;
  return value;
}

function formatMoney(n: number) {
  if (!Number.isFinite(n)) return "—";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);
}

function formatNumberInt(n: number) {
  if (!Number.isFinite(n)) return "—";
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(n);
}

function formatCurrencyInt(n: number) {
  if (!Number.isFinite(n)) return "—";
  return `$${formatNumberInt(n)}`;
}

function titleCase(s: string) {
  if (!s) return s;
  return s.charAt(0).toUpperCase() + s.slice(1);
}

type SpotResponse = {
  base: "USD";
  unit: "troy_oz";
  gold: number;
  silver: number;
  platinum: number;
  updatedAt: string;
  source: string;
};

function getPurityOptions(metalType: string) {
  if (metalType === "gold") return GOLD_PURITY_OPTIONS;
  if (metalType === "silver") return SILVER_PURITY_OPTIONS;
  return PLATINUM_PURITY_OPTIONS;
}

function getDefaultPurityValue(metalType: string) {
  if (metalType === "gold") return 14;
  if (metalType === "silver") return 0.925 * 24; // sterling default feels “normal”
  return 0.95 * 24; // Pt 950 default
}

function findOptionLabel(options: { label: string; value: number }[], value: number) {
  // handle float values (22.2 etc.) with a tolerance
  const hit = options.find((o) => Math.abs(o.value - value) < 0.0005);
  return hit?.label ?? null;
}

export default function GoldCalculator({ showHeading = false, initialSpot = null, initialKarat = 14 }: GoldCalculatorProps) {
  const [metalType, setMetalType] = useState<string>("gold");
  // ?karat=24 → the 24K option's value (23.976); unknown values fall back to 14K
  const [karat, setKarat] = useState<number>(
    () => GOLD_PURITY_OPTIONS.find((o) => o.label === `${initialKarat}K`)?.value ?? 14
  );
  const [weightGrams, setWeightGrams] = useState<string>("");

  // Spot price input remains a string. Starts from the server-rendered live
  // price when there is one, otherwise empty (no hardcoded fallback price).
  const [spotPrice, setSpotPrice] = useState<string>(initialSpot ? initialSpot.gold.toFixed(2) : "");

  // Inline tips toggle
  const [showWeightTips, setShowWeightTips] = useState(false);

  // Live spot: the server-rendered snapshot (same one every page shows);
  // /api/spot is only fetched if the server couldn't provide it, or on Retry.
  const [spotFeed, setSpotFeed] = useState<SpotResponse | null>(initialSpot);
  const [spotLoading, setSpotLoading] = useState(!initialSpot);
  const [spotError, setSpotError] = useState<string | null>(null);

  // Spot mode: live (auto-updates) vs manual override
  const [spotMode, setSpotMode] = useState<"live" | "manual">("live");

  const purityOptions = useMemo(() => getPurityOptions(metalType), [metalType]);
  const purityLabel = metalType === "gold" ? "Karat" : "Purity";

  // Unrounded live price for the selected metal (0 until the feed loads)
  const liveSpot = spotFeed
    ? ({ gold: spotFeed.gold, silver: spotFeed.silver, platinum: spotFeed.platinum } as Record<string, number>)[
        metalType
      ] ?? 0
    : 0;

  // Price used for ALL math: the unrounded live price in live mode (the input
  // only displays it to the cent), otherwise exactly what the user typed.
  const spot = spotMode === "live" && liveSpot > 0 ? liveSpot : Number(spotPrice);

  const meltValue = calculateMeltValue(karat, Number(weightGrams), spot);

  // Dealer offer band (existing behavior)
  const dealerLow = meltValue * 0.75;
  const dealerHigh = meltValue * 0.9;

  const resultsReady = meltValue > 0;
  const canCopy = resultsReady && weightGrams !== "" && spotPrice !== "";

  // Live feed failed and the user hasn't typed a price yet
  const liveUnavailable = !spotFeed && !spotLoading && spotError !== null && spotPrice === "";

  // --- Live spot fetch (shared backend as PricesHub) ---
  async function fetchSpot() {
    try {
      setSpotLoading(true);
      setSpotError(null);

      // No `cache: "no-store"` here: browsers turn it into `Cache-Control: no-cache`,
      // which makes `next dev` bypass the fetch cache and spend a MetalCharts call.
      // (The response itself is no-store, so nothing stale is kept in the browser.)
      const res = await fetch("/api/spot");
      if (!res.ok) throw new Error(`Spot endpoint failed (${res.status})`);

      const data = (await res.json()) as SpotResponse;

      if (
        !data ||
        data.base !== "USD" ||
        data.unit !== "troy_oz" ||
        typeof data.gold !== "number" ||
        typeof data.silver !== "number" ||
        typeof data.platinum !== "number"
      ) {
        throw new Error("Spot endpoint returned unexpected data");
      }

      setSpotFeed(data);
      return data;
    } catch (e: any) {
      setSpotError(e?.message ?? "Failed to load live spot");
      setSpotFeed(null);
      return null;
    } finally {
      setSpotLoading(false);
    }
  }

  // Fetch on mount only if the server didn't provide prices
  useEffect(() => {
    if (!initialSpot) fetchSpot();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // When metal changes:
  // - set a sensible default purity for that metal
  useEffect(() => {
    setKarat((prev) => {
      const opts = getPurityOptions(metalType);
      const stillValid = opts.some((o) => Math.abs(o.value - prev) < 0.0005);
      return stillValid ? prev : getDefaultPurityValue(metalType);
    });
  }, [metalType]);

  // When metal changes and we're in live mode, sync spotPrice to the feed
  useEffect(() => {
    if (spotMode !== "live") return;
    if (!spotFeed) return;

    const map: Record<string, number> = {
      gold: spotFeed.gold,
      silver: spotFeed.silver,
      platinum: spotFeed.platinum,
    };

    const next = map[metalType] ?? 0;
    if (next > 0) {
      setSpotPrice(next.toFixed(2)); // display to the cent; math uses `spot` (unrounded)
    }
  }, [metalType, spotFeed, spotMode]);

  // If user manually edits spot, flip to manual
  function handleSpotChange(v: string) {
    if (spotMode !== "manual") setSpotMode("manual");
    setSpotPrice(v);
  }

  function useLiveSpotNow() {
    setSpotMode("live");
    if (!spotFeed) return;

    const map: Record<string, number> = {
      gold: spotFeed.gold,
      silver: spotFeed.silver,
      platinum: spotFeed.platinum,
    };
    const next = map[metalType] ?? 0;
    if (next > 0) setSpotPrice(next.toFixed(2));
  }

  // Copy a plain-text summary to the clipboard (client-side only; nothing is saved).
  async function handleCopy() {
    if (!canCopy) return;

    // Option label first, so 24K (stored as 23.976) copies as "24K"
    const purityText =
      findOptionLabel(purityOptions, karat) ??
      (metalType === "gold" ? `${karat}K` : `${(karat / 24).toFixed(3)} purity`);

    const spotPretty = Number.isFinite(spot) && spot > 0 ? formatMoney(spot) : `$${spotPrice}`;

    const text = `
${titleCase(metalType)} Valuation — ${purityText}, ${weightGrams}g
Melt value: ${formatMoney(meltValue)}
Dealer offer (75–90%): ${formatMoney(dealerLow)} – ${formatMoney(dealerHigh)}
Spot price used: ${spotPretty}
`.trim();

    try {
      await navigator.clipboard.writeText(text);
      alert("Valuation copied to clipboard!");
    } catch {
      alert("Couldn't copy automatically. Please select and copy the values manually.");
    }
  }

  // Details helpers (layout-only; no changes to pricing logic)
  const purity = karat / 24;
  const pricePerGram = Number.isFinite(spot) && spot > 0 ? spot / GRAMS_PER_TROY_OUNCE : 0;
  const effectivePerGram = pricePerGram * purity;
  const purityAdjustedOz = effectivePerGram * GRAMS_PER_TROY_OUNCE;

  // Same output on server and client (fixed time zone), so no hydration mismatch
  const liveUpdatedPretty = useMemo(() => formatUpdatedAt(spotFeed?.updatedAt), [spotFeed?.updatedAt]);

  const selectedPurityLabel = useMemo(() => {
    const label = findOptionLabel(purityOptions, karat);
    return label ?? (metalType === "gold" ? `${karat}K` : `${(purity * 100).toFixed(1)}%`);
  }, [purityOptions, karat, metalType, purity]);

  return (
    <div className="space-y-5">
      {showHeading && <h2 className="text-xl font-semibold text-slate-50">Metal Value Calculator</h2>}

      {/* INPUTS */}
      <div className="rounded-2xl border border-slate-800 bg-slate-950/40 p-4">
        <div className="grid gap-3 md:grid-cols-[0.75fr_0.75fr_1.05fr_1.45fr]">
          {/* Metal */}
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wide">Metal</label>
            <select
              className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400"
              value={metalType}
              onChange={(e) => setMetalType(e.target.value)}
            >
              {METAL_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Purity / Karat */}
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wide">{purityLabel}</label>

            <select
              className="w-full truncate rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400"
              value={karat}
              onChange={(e) => setKarat(Number(e.target.value))}
            >
              {purityOptions.map((option) => (
                <option key={option.label} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <p className="text-[10px] text-slate-500 leading-tight">Purity affects melt value (we apply purity × weight × spot).</p>
          </div>

          {/* Weight */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wide">Weight (grams)</label>

              <button
                type="button"
                onClick={() => setShowWeightTips((v) => !v)}
                className="text-xs font-semibold text-emerald-300 hover:text-emerald-200 whitespace-nowrap"
              >
                Quick tips
              </button>
            </div>

            <input
              type="number"
              min="0"
              step="0.01"
              className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400"
              placeholder="e.g. 45"
              value={weightGrams}
              onChange={(e) => setWeightGrams(e.target.value)}
            />

            {showWeightTips && (
              <div className="rounded-xl border border-slate-800 bg-slate-900/30 px-3 py-2">
                <ul className="list-disc space-y-1 pl-5 text-xs text-slate-300">
                  <li>Best: use a kitchen scale and weigh in grams.</li>
                  <li>No scale: try scenarios (5g, 10g, 20g) to estimate.</li>
                  <li>1 oz ≈ 28.35 g.</li>
                </ul>
                <p className="mt-2 text-[11px] text-slate-500">Stones/clasps can inflate weight—melt value is for metal content only.</p>
              </div>
            )}
          </div>

          {/* Spot price */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-3">
              <label className="block text-xs font-medium text-slate-300 uppercase tracking-wide whitespace-nowrap">
                Spot price (USD / troy oz)
              </label>

              <Link href="/prices" className="text-xs font-semibold text-emerald-300 hover:text-emerald-200 whitespace-nowrap">
                Prices hub →
              </Link>
            </div>

            <div className="relative">
              <input
                type="number"
                min="0"
                step="0.01"
                className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 pr-24 text-sm outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400"
                placeholder={spotLoading ? "Loading live price…" : "Enter spot price"}
                value={spotPrice}
                onChange={(e) => handleSpotChange(e.target.value)}
              />

              <button
                type="button"
                onClick={() => (spotMode === "live" ? setSpotMode("manual") : useLiveSpotNow())}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-slate-700 bg-slate-950 px-3 py-1 text-xs font-semibold text-slate-200 hover:bg-slate-900 whitespace-nowrap"
              >
                {spotMode === "live" ? "Manual" : "Use live"}
              </button>
            </div>

            <div className="flex items-center justify-between gap-3">
              <p className="text-[10px] text-slate-500">
                {spotMode === "live"
                  ? spotFeed
                    ? `Live feed • ${spotFeed.source}${liveUpdatedPretty ? ` • ${liveUpdatedPretty}` : ""}`
                    : spotLoading
                    ? "Loading live spot…"
                    : "Live spot unavailable"
                  : "Manual override (won’t auto-update)"}
              </p>

              {spotMode === "live" && !spotFeed && !spotLoading ? (
                <button
                  type="button"
                  onClick={() => fetchSpot()}
                  className="text-[10px] font-semibold text-emerald-300 hover:text-emerald-200 whitespace-nowrap"
                >
                  Retry
                </button>
              ) : null}
            </div>

            <MetalChartsCredit className="text-[10px]" />
          </div>
        </div>

        {liveUnavailable ? (
          <div className="mt-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-100">
            <span className="font-semibold">Live prices are unavailable right now.</span>{" "}
            Enter a spot price (USD per troy oz) above to calculate, or tap Retry.
          </div>
        ) : null}

        <p className="mt-3 text-xs text-slate-400 leading-relaxed">
          Melt value is a baseline estimate from spot price × purity × weight. Real offers can be lower due to testing, refining, and buyer margin.
        </p>
      </div>

      {/* RESULTS */}
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-4">
        {/* 1) Centered headline result */}
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">Estimated melt value</p>

          <p
            key={meltValue}
            className="mt-2 text-4xl font-semibold text-slate-50"
            style={{ animation: resultsReady ? "fadeSlide 0.4s ease-out" : "none" }}
          >
            {resultsReady ? formatMoney(meltValue) : "—"}
          </p>

          <p className="mt-2 text-[12px] text-slate-400">Melt value only — not a guaranteed payout. Use it to sanity-check buyer offers.</p>

          {resultsReady && (
            <p className="mt-2 text-[13px] text-emerald-200">
              Typical buyer offer (~75–90% of melt):{" "}
              <span className="font-semibold text-emerald-100">
                {formatMoney(dealerLow)} – {formatMoney(dealerHigh)}
              </span>
            </p>
          )}
        </div>

        {/* 2) Calculation details */}
        <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950/30 p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">Calculation details</p>
            <Link href="/prices" className="text-xs font-semibold text-emerald-200 hover:text-emerald-100 whitespace-nowrap">
              View prices hub →
            </Link>
          </div>

          <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-3">
              <div className="text-[11px] text-slate-400">Market spot used</div>
              <div className="mt-1 flex items-baseline justify-between gap-2">
                <div className="text-lg font-semibold text-slate-100">{spot > 0 ? formatMoney(spot) : "—"}</div>
                <div className="text-[11px] text-slate-500 whitespace-nowrap">/ troy oz</div>
              </div>
            </div>

            <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-3">
              <div className="text-[11px] text-slate-400">Metal</div>
              <div className="mt-1 text-lg font-semibold text-slate-100">{titleCase(metalType)}</div>
            </div>

            <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-3">
              <div className="text-[11px] text-slate-400">Purity</div>
              <div className="mt-1 text-lg font-semibold text-slate-100">
                {selectedPurityLabel}{" "}
                <span className="text-[12px] font-normal text-slate-400">({purity.toFixed(3)})</span>
              </div>
            </div>

            <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-3">
              <div className="text-[11px] text-slate-400">Weight</div>
              <div className="mt-1 text-lg font-semibold text-slate-100">{weightGrams ? `${weightGrams} g` : "—"}</div>
            </div>
          </div>
        </div>

        {/* 3) What this means */}
        <div className="mt-3 rounded-xl border border-slate-800 bg-slate-950/30 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">What this means</p>

          <div className="mt-4 grid gap-2 sm:grid-cols-3">
            <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-3">
              <div className="text-[11px] text-slate-400">Price / gram (market)</div>
              <div className="mt-1 text-lg font-semibold text-slate-100">{pricePerGram > 0 ? `$${pricePerGram.toFixed(2)}` : "—"}</div>
              <div className="text-[10px] text-slate-500">Derived from spot ÷ 31.1035</div>
            </div>

            <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-3">
              <div className="text-[11px] text-slate-400">Effective / gram (purity-adjusted)</div>
              <div className="mt-1 text-lg font-semibold text-slate-100">
                {effectivePerGram > 0 ? `$${effectivePerGram.toFixed(2)}` : "—"}
              </div>
              <div className="text-[10px] text-slate-500">This is what changes with purity</div>
            </div>

            <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-3">
              <div className="text-[11px] text-slate-400">Purity-adjusted / oz</div>
              <div className="mt-1 text-lg font-semibold text-slate-100">{purityAdjustedOz > 0 ? formatCurrencyInt(purityAdjustedOz) : "—"}</div>
              <div className="text-[10px] text-slate-500">Useful for comparing purities</div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <div className="text-[12px] text-slate-400">
              Tip: changing purity updates the <span className="font-semibold text-slate-200">purity-adjusted</span>{" "}
              numbers (spot stays the same market reference).
            </div>

            <div className="flex flex-wrap gap-2">
              <Link
                href="/prices"
                className="rounded-full border border-slate-700 bg-slate-950 px-3 py-1 text-xs font-semibold text-emerald-200 hover:bg-slate-900"
              >
                Compare prices by purity →
              </Link>

              <button
                type="button"
                onClick={handleCopy}
                disabled={!canCopy}
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                  canCopy
                    ? "border-slate-700 bg-slate-950 text-slate-200 hover:bg-slate-900"
                    : "border-slate-800 bg-slate-950/40 text-slate-600 cursor-not-allowed"
                }`}
              >
                Copy valuation
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ADS (gated) */}
      {process.env.NEXT_PUBLIC_ADS_ENABLED === "true" ? (
        <div className="pt-2">
          <AdSlot placement="gold_calc_mid" />
        </div>
      ) : null}
    </div>
  );
}
