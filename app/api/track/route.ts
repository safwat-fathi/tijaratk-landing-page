import { NextRequest, NextResponse } from "next/server";

import {
  recordEvent,
  trackLimited,
  validateTrackEvent,
} from "@/lib/analytics-events";

const MAX_BODY_BYTES = 1024;

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip")?.trim() ??
    "";

  if (trackLimited(ip)) {
    return NextResponse.json({ ok: false }, { status: 429 });
  }

  const raw = await req.text().catch(() => "");
  if (Buffer.byteLength(raw, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false }, { status: 413 });
  }

  let body: unknown = null;
  try {
    body = JSON.parse(raw);
  } catch {
    body = null;
  }

  const result = validateTrackEvent(body);
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: result.error },
      { status: 400 },
    );
  }

  await recordEvent(result.data);
  return NextResponse.json({ ok: true }, { status: 202 });
}
