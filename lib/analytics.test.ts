import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

import { recordEvent, validateTrackEvent } from "./analytics-events";

test("validateTrackEvent accepts valid client events and strips extra fields", () => {
  const result = validateTrackEvent({
    event: "tool_export_png",
    tool: "payment-plan",
    locale: "ar",
    price: 5000000,
    email: "should-be-dropped@example.com",
  });

  assert.deepEqual(result, {
    ok: true,
    data: { event: "tool_export_png", tool: "payment-plan", locale: "ar" },
  });
});

test("validateTrackEvent rejects unknown events, tools, locales, and server-only events", () => {
  assert.deepEqual(validateTrackEvent(null), {
    ok: false,
    error: "invalid_body",
  });
  assert.deepEqual(validateTrackEvent({ event: "arbitrary_event" }), {
    ok: false,
    error: "invalid_event",
  });
  assert.deepEqual(validateTrackEvent({ event: "contact_submitted" }), {
    ok: false,
    error: "invalid_event",
  });
  assert.deepEqual(
    validateTrackEvent({ event: "tool_print", tool: "unknown-tool" }),
    { ok: false, error: "invalid_tool" },
  );
  assert.deepEqual(validateTrackEvent({ event: "tool_print", locale: "fr" }), {
    ok: false,
    error: "invalid_locale",
  });
});

test("recordEvent appends timestamped JSONL line", async () => {
  const dir = await mkdtemp(join(tmpdir(), "tijaratk-events-"));
  const file = join(dir, "events.jsonl");
  try {
    await recordEvent(
      { event: "tool_copy_summary", tool: "delivery-margin", locale: "en" },
      file,
    );
    const lines = (await readFile(file, "utf8")).trim().split("\n");
    assert.equal(lines.length, 1);
    const parsed = JSON.parse(lines[0] ?? "{}") as Record<string, unknown>;
    assert.equal(parsed.event, "tool_copy_summary");
    assert.equal(parsed.tool, "delivery-margin");
    assert.equal(parsed.locale, "en");
    assert.equal(typeof parsed.at, "string");
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
