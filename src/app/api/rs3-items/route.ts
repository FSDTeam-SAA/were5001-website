import { NextResponse } from "next/server";
import { priceRs3Items } from "@/lib/rs3ItemPricing";

// Evaluate per request so a changed RS3_ITEMS_USD_PER_M applies without a rebuild.
export const dynamic = "force-dynamic";

// Not under /api/v1, so the backend rewrite in next.config.ts does not apply.
export function GET() {
  return NextResponse.json({ data: priceRs3Items() });
}
