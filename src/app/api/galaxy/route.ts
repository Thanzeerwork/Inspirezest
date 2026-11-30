import { NextResponse } from "next/server";
import { getCmsData } from "@/lib/cms";

export const dynamic = "force-dynamic";

export async function GET() {
  const data = await getCmsData();
  return NextResponse.json(data.galaxy, {
    headers: {
      "Cache-Control": "no-store, max-age=0",
    },
  });
}
