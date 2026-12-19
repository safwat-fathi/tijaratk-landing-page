import assert from "node:assert/strict";
import { mock, test } from "node:test";

import { processContactSubmission } from "./contact-handler";

test("honeypot: bot submission with website filled is silently discarded (200 ok)", async () => {
  const deliver = mock.fn(async () => {});
  const result = await processContactSubmission(
    {
      name: "Bot Spammer",
      phone: "01012345678",
      service: "web",
      message: "Buy our pills",
      website: "https://spam.example.com",
    },
    "",
    deliver,
  );

  assert.equal(result.status, 200);
  assert.deepEqual(result.body, { ok: true });
  assert.equal(deliver.mock.callCount(), 0);
});

test("honeypot: bot submission even with invalid fields is silently discarded", async () => {
  const deliver = mock.fn(async () => {});
  const result = await processContactSubmission(
    { website: "https://bot-crawler.org" },
    "",
    deliver,
  );

  assert.equal(result.status, 200);
  assert.deepEqual(result.body, { ok: true });
  assert.equal(deliver.mock.callCount(), 0);
});

test("turnstile: rejects bot when secret key is set and turnstile token is missing or invalid", async () => {
  process.env.TURNSTILE_SECRET_KEY = "mock-secret-key";
  const deliver = mock.fn(async () => {});
  try {
    const result = await processContactSubmission(
      {
        name: "Human Name",
        phone: "01012345678",
        service: "web",
        message: "Hello",
      },
      "",
      deliver,
    );

    assert.equal(result.status, 403);
    assert.deepEqual(result.body, { ok: false, error: "bot_detected" });
    assert.equal(deliver.mock.callCount(), 0);
  } finally {
    delete process.env.TURNSTILE_SECRET_KEY;
  }
});

test("turnstile: succeeds when turnstile verification succeeds", async () => {
  process.env.TURNSTILE_SECRET_KEY = "mock-secret-key";
  const deliver = mock.fn(async () => {});
  const onTrack = mock.fn(async () => {});
  const originalFetch = globalThis.fetch;
  const mockFetch = mock.fn(async () => {
    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  });

  globalThis.fetch = mockFetch as unknown as typeof fetch;
  try {
    const result = await processContactSubmission(
      {
        name: "Real User",
        phone: "01012345678",
        service: "web",
        message: "Interested in a website",
        "cf-turnstile-response": "valid-cf-token",
      },
      "",
      deliver,
      onTrack,
    );

    assert.equal(result.status, 200);
    assert.deepEqual(result.body, { ok: true });
    assert.equal(deliver.mock.callCount(), 1);
    assert.equal(onTrack.mock.callCount(), 1);
    assert.deepEqual(onTrack.mock.calls[0]?.arguments, [
      { event: "contact_submitted" },
    ]);
  } finally {
    globalThis.fetch = originalFetch;
    delete process.env.TURNSTILE_SECRET_KEY;
  }
});
