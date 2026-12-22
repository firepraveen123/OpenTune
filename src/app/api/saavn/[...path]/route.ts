import { NextRequest, NextResponse } from "next/server";

const DEFAULT_BASE_URL = "https://saavn.sumit.co/api";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const { path } = await context.params;
  const baseUrl = (process.env.JIOSAAVN_API_BASE_URL || DEFAULT_BASE_URL).replace(/\/+$/, "");
  const endpointPath = path.join("/");
  const searchParams = request.nextUrl.searchParams.toString();
  const targetUrl = `${baseUrl}/${endpointPath}${searchParams ? `?${searchParams}` : ""}`;

  try {
    const response = await fetch(targetUrl, {
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      return NextResponse.json(
        {
          error: "Upstream JioSaavn API returned an error",
          status: response.status,
          details: data,
        },
        { status: response.status }
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to reach JioSaavn API";
    return NextResponse.json(
      {
        error: "Unable to connect to JioSaavn API",
        message,
        targetUrl,
      },
      { status: 502 }
    );
  }
}

