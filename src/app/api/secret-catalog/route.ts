import { NextResponse } from "next/server";
import type { MediaItem } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  const raw = process.env.SECRET_ANIME_JSON;
  if (!raw) {
    return NextResponse.json({ items: [] });
  }

  try {
    const decoded = Buffer.from(raw, "base64").toString("utf-8");
    const parsed = JSON.parse(decoded) as MediaItem[];
    if (!Array.isArray(parsed)) {
      return NextResponse.json({ items: [] });
    }
    const items = parsed.map((item) => ({
      ...item,
      isSecret: true,
    }));
    return NextResponse.json({ items });
  } catch {
    return NextResponse.json({ items: [] });
  }
}
