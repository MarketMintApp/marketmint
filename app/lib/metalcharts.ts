// app/lib/metalcharts.ts
// SERVER-ONLY: reads METALCHARTS_API_KEY. Never import this from a "use client" file
// (`import type` is fine: it is erased at build time).
import { connection } from "next/server";

export type Spot = {
  base: "USD";
  unit: "troy_oz";
  gold: number; // USD per troy oz
  silver: number; // USD per troy oz
  platinum: number; // USD per troy oz
  updatedAt: string; // ISO timestamp from MetalCharts
  source: "metalcharts";
};

const METALCHARTS_URL =
  "https://api.metalcharts.org/v1/prices?symbols=XAU,XAG,XPT&currency=USD&unit=toz";

/**
 * Free plan = 200 requests/month. One request covers all three metals, and
 * Next's fetch (Data) cache keeps the response for 6 hours. On Vercel that
 * cache is shared by every instance, so this is at most ~4 upstream calls a
 * day (~124/month) per environment, leaving headroom for builds, previews and
 * local dev. Every caller (/api/spot, /api/market-snapshot, the homepage) goes
 * through this one fetch, so they all share that single cache entry.
 */
const REVALIDATE_SECONDS = 6 * 60 * 60; // 21600

/**
 * Next only caches 200 responses. When nothing is cached yet and MetalCharts
 * fails, back off briefly (per instance) instead of retrying on every request.
 */
const FAILURE_BACKOFF_MS = 5 * 60 * 1000;
let lastFailureAtMs = 0;

// Response shape (verified against the live API):
// {
//   success: true,
//   data: {
//     XAU: { symbol, price, timestamp, stale, bid, ask, change24h, ... },
//     XAG: { ... },
//     XPT: { ... }
//   },
//   count, source, cacheAge, isStale, timestamp, currency
// }
type MetalChartsQuote = { price?: unknown; timestamp?: unknown };
type MetalChartsResponse = {
  success?: unknown;
  data?: Record<string, MetalChartsQuote | undefined>;
  timestamp?: unknown;
};

function readPrice(body: MetalChartsResponse, symbol: string): number {
  const price = body.data?.[symbol]?.price;
  if (typeof price !== "number" || !Number.isFinite(price) || price <= 0) {
    throw new Error(`MetalCharts returned no valid ${symbol} price`);
  }
  return price;
}

function readUpdatedAt(body: MetalChartsResponse): string {
  // Use the oldest of the three quote timestamps, so "updated" never
  // overstates how fresh any price is. Fall back to the response timestamp.
  const quoteTimes = ["XAU", "XAG", "XPT"]
    .map((s) => body.data?.[s]?.timestamp)
    .filter((t): t is string => typeof t === "string")
    .map((t) => Date.parse(t))
    .filter((ms) => Number.isFinite(ms));

  if (quoteTimes.length > 0) return new Date(Math.min(...quoteTimes)).toISOString();

  if (typeof body.timestamp === "string" && Number.isFinite(Date.parse(body.timestamp))) {
    return new Date(body.timestamp).toISOString();
  }
  throw new Error("MetalCharts response missing timestamp");
}

/** Throws if live prices are unavailable. */
export async function fetchSpot(): Promise<Spot> {
  const apiKey = process.env.METALCHARTS_API_KEY;
  if (!apiKey) throw new Error("METALCHARTS_API_KEY is not set");

  if (Date.now() - lastFailureAtMs < FAILURE_BACKOFF_MS) {
    throw new Error("MetalCharts recently failed; backing off");
  }

  try {
    const res = await fetch(METALCHARTS_URL, {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        Accept: "application/json",
      },
      next: { revalidate: REVALIDATE_SECONDS },
    });

    if (!res.ok) throw new Error(`MetalCharts request failed (${res.status})`);

    const body = (await res.json()) as MetalChartsResponse;
    if (body.success !== true) throw new Error("MetalCharts returned success: false");

    return {
      base: "USD",
      unit: "troy_oz",
      gold: readPrice(body, "XAU"),
      silver: readPrice(body, "XAG"),
      platinum: readPrice(body, "XPT"),
      updatedAt: readUpdatedAt(body),
      source: "metalcharts",
    };
  } catch (err) {
    lastFailureAtMs = Date.now();
    throw err;
  }
}

/**
 * THE way pages get prices (single source of truth).
 *
 * `connection()` makes the calling page render per request instead of being
 * saved as static/ISR HTML. Every page then reads the same 6-hour fetch-cache
 * entry at request time, so /, /gold and /prices always show the same snapshot.
 * Before, the homepage's ISR HTML and the CDN-cached /api/spot each held their
 * own copy and expired on different schedules, so they could disagree.
 * MetalCharts calls are unchanged: still one per 6-hour cache window.
 */
export async function getSpotForPage(): Promise<Spot | null> {
  await connection();
  return getSpotOrNull();
}

/** Same as fetchSpot, but returns null instead of throwing. */
export async function getSpotOrNull(): Promise<Spot | null> {
  try {
    return await fetchSpot();
  } catch (err) {
    // Message only: never log the request (it carries the API key).
    console.error("[metalcharts]", err instanceof Error ? err.message : "unknown error");
    return null;
  }
}
