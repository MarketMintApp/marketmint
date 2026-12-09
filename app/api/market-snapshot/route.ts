// app/api/market-snapshot/route.ts
import { NextResponse } from "next/server";
import { getSpotOrNull } from "../../lib/metalcharts";

export const runtime = "nodejs";

/**
 * Gold + silver snapshot. Reads the same cached MetalCharts data as /api/spot
 * (no extra upstream calls). S&P 500 and Bitcoin were removed: their source
 * (Stooq) is gone.
 */
export async function GET() {
  const spot = await getSpotOrNull();

  return NextResponse.json(
    {
      gold: spot?.gold ?? null,
      silver: spot?.silver ?? null,
      asOf: spot?.updatedAt ?? null,
    },
    { status: 200 }
  );
}
