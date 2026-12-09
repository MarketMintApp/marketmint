// app/api/spot/route.ts
import { NextResponse } from "next/server";
import { fetchSpot } from "../../lib/metalcharts";

export const runtime = "nodejs";

/**
 * Live spot prices (USD / troy oz) for gold, silver, platinum.
 *
 * Upstream: MetalCharts, cached for 6 hours in Next's fetch (Data) cache,
 * which is shared across Vercel instances. See app/lib/metalcharts.ts.
 *
 * Response shape (unchanged for clients):
 * { base, unit, gold, silver, platinum, updatedAt, source }
 */
export async function GET() {
  try {
    const spot = await fetchSpot();

    return NextResponse.json(spot, {
      status: 200,
      headers: {
        // No CDN/browser copy: a second cache layer here expired on its own
        // schedule and could serve a different snapshot than the pages
        // (seen live: X-Vercel-Cache STALE, Age 516s). The 6h fetch cache in
        // fetchSpot() is the only cache, so MetalCharts calls are unchanged.
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("[api/spot]", err instanceof Error ? err.message : "unknown error");

    return NextResponse.json(
      { error: "spot_unavailable", message: "Live prices are temporarily unavailable." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}
