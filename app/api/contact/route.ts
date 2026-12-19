import { NextRequest, NextResponse } from "next/server";

import { limited, processContactSubmission } from "@/lib/contact-handler";

const MAX_BODY_BYTES = 10_240;

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip")?.trim() ??
    "";

  if (limited(ip)) {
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

  const result = await processContactSubmission(body, ip);
  return NextResponse.json(result.body, { status: result.status });
}
