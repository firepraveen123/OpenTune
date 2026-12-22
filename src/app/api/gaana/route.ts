import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const key = request.nextUrl.searchParams.get("key")?.trim() || "Tamil";
  const subtype = request.nextUrl.searchParams.get("subtype")?.trim() || "search_album";

  try {
    const upstreamUrl = `https://api.gaana.com/index.php?type=search&subtype=${encodeURIComponent(
      subtype
    )}&key=${encodeURIComponent(key)}&format=JSON`;

    const res = await fetch(upstreamUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0",
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: `Gaana API returned ${res.status}`, album: [] },
        { status: res.status }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Failed to fetch from Gaana API",
        album: [],
      },
      { status: 500 }
    );
  }
}

