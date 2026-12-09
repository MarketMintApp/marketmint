// app/api/spot/route.ts
import { NextResponse } from "next/server";
import { fetchSpot } from "../../lib/metalcharts";

export const runtime = "nodejs";

/**
 * Live spot prices (USD / troy oz) for gold, silver, platinum.
 *
 * Upstream: MetalCharts, cached for 4 hours in Next's fetch (Data) cache,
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
        // Extra CDN/browser layer on top of the 4h Data Cache. This only
        // saves function invocations; it never causes extra MetalCharts calls.
        "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=3600",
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
