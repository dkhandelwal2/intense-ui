import { NextRequest, NextResponse } from "next/server";
import { EXTERNAL_LINKS } from "@/config/links";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const rawLat = searchParams.get("latitude");
  const rawLon = searchParams.get("longitude");

  const latitude = rawLat !== null ? Number(rawLat) : NaN;
  const longitude = rawLon !== null ? Number(rawLon) : NaN;

  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    return NextResponse.json({ city: null }, { status: 400 });
  }

  try {
    const geocodeUrl = `${EXTERNAL_LINKS.WEATHER.REVERSE_GEOCODE_API}?latitude=${encodeURIComponent(String(latitude))}&longitude=${encodeURIComponent(String(longitude))}&localityLanguage=en`;
    const res = await fetch(geocodeUrl, {
      signal: AbortSignal.timeout(4000),
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return NextResponse.json(
        { city: null },
        {
          status: 200,
          headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600" },
        }
      );
    }

    const data = (await res.json()) as {
      city?: string;
      locality?: string;
      principalSubdivision?: string;
    };
    const city = data.city || data.locality || data.principalSubdivision || null;

    return NextResponse.json(
      { city },
      {
        status: 200,
        headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
      }
    );
  } catch {
    return NextResponse.json(
      { city: null },
      {
        status: 200,
        headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600" },
      }
    );
  }
}
