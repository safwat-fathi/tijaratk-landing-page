import { recordEvent, type TrackEvent } from "./analytics-events";
import { hasHoneypot, sendLead, validate } from "./contact";
import { verifyTurnstile } from "./turnstile";

const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60_000;
const MAX_HITS = 5;

export function limited(ip: string): boolean {
  const now = Date.now();
  for (const [k, v] of hits) {
    if (v.every((t) => now - t > WINDOW_MS)) hits.delete(k);
  }
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_HITS) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

export type ContactResult =
  | { status: 200; body: { ok: true } }
  | { status: 403; body: { ok: false; error: string } }
  | { status: 422; body: { ok: false; errors: unknown } };

export async function processContactSubmission(
  body: unknown,
  ip = "",
  deliver = sendLead,
  onTrack: (payload: TrackEvent) => Promise<void> = recordEvent,
): Promise<ContactResult> {
  if (hasHoneypot(body)) {
    return { status: 200, body: { ok: true } };
  }

  const v = validate(body);
  if (!v.ok) return { status: 422, body: { ok: false, errors: v.errors } };
  if (v.spam) return { status: 200, body: { ok: true } };

  const b = (body && typeof body === "object" ? body : {}) as Record<
    string,
    unknown
  >;
  const turnstileToken = b["cf-turnstile-response"] || b.turnstileToken;
  const turnstileResult = await verifyTurnstile(turnstileToken, ip, undefined, {
    expectedAction: "contact",
  });
  if (!turnstileResult.success) {
    return { status: 403, body: { ok: false, error: "bot_detected" } };
  }

  await deliver(v.lead);
  const event =
    v.lead.service === "tool-request"
      ? "tool_request_submitted"
      : "contact_submitted";
  await onTrack({ event });
  return { status: 200, body: { ok: true } };
}
