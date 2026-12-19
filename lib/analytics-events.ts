import { appendFile, mkdir } from "node:fs/promises";

export const CLIENT_EVENTS = new Set([
  "tool_export_png",
  "tool_share_png",
  "tool_print",
  "tool_copy_summary",
  "tool_download_ics",
  "tool_first_interact",
  "whatsapp_click",
]);

export const SERVER_EVENTS = new Set([
  "contact_submitted",
  "tool_request_submitted",
]);

export const ALLOWED_TOOLS = new Set([
  "payment-plan",
  "delivery-margin",
  "promo-card",
  "listing-compliance-card",
  "contact",
  "tools",
]);

export const ALLOWED_LOCALES = new Set(["en", "ar"]);

export type TrackEvent = {
  event: string;
  tool?: string;
  locale?: string;
};

export type TrackValidation =
  | { ok: true; data: TrackEvent }
  | { ok: false; error: string };

/** Strict allowlist validator: rejects unknown events/tools/locales and drops extra fields so no PII can be stored. */
export function validateTrackEvent(body: unknown): TrackValidation {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "invalid_body" };
  }
  const b = body as Record<string, unknown>;
  const event = typeof b.event === "string" ? b.event.trim() : "";
  if (!CLIENT_EVENTS.has(event)) {
    return { ok: false, error: "invalid_event" };
  }

  const data: TrackEvent = { event };
  if (b.tool !== undefined) {
    if (typeof b.tool !== "string" || !ALLOWED_TOOLS.has(b.tool.trim())) {
      return { ok: false, error: "invalid_tool" };
    }
    data.tool = b.tool.trim();
  }
  if (b.locale !== undefined) {
    if (typeof b.locale !== "string" || !ALLOWED_LOCALES.has(b.locale.trim())) {
      return { ok: false, error: "invalid_locale" };
    }
    data.locale = b.locale.trim();
  }

  return { ok: true, data };
}

const hits = new Map<string, number[]>();
const WINDOW_MS = 60_000;
const MAX_HITS = 60;

export function trackLimited(ip: string): boolean {
  const now = Date.now();
  for (const [k, v] of hits) {
    if (v.every((t) => now - t > WINDOW_MS)) hits.delete(k);
  }
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_HITS) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

/** Appends a single anonymous event line to data/events.jsonl. Never throws so tracking cannot break user actions. */
export async function recordEvent(
  payload: TrackEvent,
  filePath = "data/events.jsonl",
): Promise<void> {
  try {
    const dir = filePath.slice(0, filePath.lastIndexOf("/"));
    if (dir) await mkdir(dir, { recursive: true });
    const entry = { at: new Date().toISOString(), ...payload };
    await appendFile(filePath, `${JSON.stringify(entry)}\n`);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error("recordEvent failed:", (err as Error).message);
  }
}
