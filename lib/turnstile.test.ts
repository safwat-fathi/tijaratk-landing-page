import assert from "node:assert/strict";
import { mock, test } from "node:test";

import { verifyTurnstile } from "./turnstile";

const JSON_HEADERS = { "content-type": "application/json" };
const LOCALHOST = "127.0.0.1";
// eslint-disable-next-line sonarjs/no-hardcoded-ip
const CLIENT_IP = "192.168.1.1";

test("verifyTurnstile skips when secretKey is not set", async () => {
  const result = await verifyTurnstile("token123", LOCALHOST, "");
  assert.deepEqual(result, { success: true });
});

test("verifyTurnstile fails when token is empty or invalid type or too long", async () => {
  const r1 = await verifyTurnstile("", LOCALHOST, "secret-key");
  assert.equal(r1.success, false);
  assert.deepEqual(r1.errorCodes, ["missing-input-response"]);

  const r2 = await verifyTurnstile(null, LOCALHOST, "secret-key");
  assert.equal(r2.success, false);
  assert.deepEqual(r2.errorCodes, ["missing-input-response"]);

  const r3 = await verifyTurnstile("a".repeat(2049), LOCALHOST, "secret-key");
  assert.equal(r3.success, false);
  assert.deepEqual(r3.errorCodes, ["missing-input-response"]);
});

test("verifyTurnstile returns true when Cloudflare confirms success", async () => {
  const originalFetch = globalThis.fetch;
  const mockFetch = mock.fn(
    async (_url: string | URL | Request, init?: RequestInit) => {
      const payload = new URLSearchParams(init?.body as string);
      assert.equal(payload.get("secret"), "test-secret");
      assert.equal(payload.get("response"), "valid-token");
      assert.equal(payload.get("remoteip"), CLIENT_IP);
      return new Response(
        JSON.stringify({ success: true, "error-codes": [] }),
        { status: 200, headers: JSON_HEADERS },
      );
    },
  );

  globalThis.fetch = mockFetch as unknown as typeof fetch;
  try {
    const result = await verifyTurnstile(
      "valid-token",
      CLIENT_IP,
      "test-secret",
    );
    assert.equal(result.success, true);
    assert.equal(mockFetch.mock.callCount(), 1);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("verifyTurnstile returns false when Cloudflare rejects token", async () => {
  const originalFetch = globalThis.fetch;
  const mockFetch = mock.fn(async () => {
    return new Response(
      JSON.stringify({
        success: false,
        "error-codes": ["invalid-input-response"],
      }),
      { status: 200, headers: JSON_HEADERS },
    );
  });

  globalThis.fetch = mockFetch as unknown as typeof fetch;
  try {
    const result = await verifyTurnstile("bad-token", CLIENT_IP, "test-secret");
    assert.equal(result.success, false);
    assert.deepEqual(result.errorCodes, ["invalid-input-response"]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("verifyTurnstile handles HTTP and network errors safely", async () => {
  const originalFetch = globalThis.fetch;
  const mockHttpFail = mock.fn(
    async () => new Response("Internal Server Error", { status: 500 }),
  );

  globalThis.fetch = mockHttpFail as unknown as typeof fetch;
  try {
    const r1 = await verifyTurnstile("token", LOCALHOST, "test-secret");
    assert.equal(r1.success, false);
    assert.deepEqual(r1.errorCodes, ["http-500"]);
  } finally {
    globalThis.fetch = originalFetch;
  }

  const mockNetFail = mock.fn(async () => {
    throw new Error("Connection refused");
  });

  globalThis.fetch = mockNetFail as unknown as typeof fetch;
  try {
    const r2 = await verifyTurnstile("token", LOCALHOST, "test-secret");
    assert.equal(r2.success, false);
    assert.deepEqual(r2.errorCodes, ["network-error"]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("verifyTurnstile validates expectedAction and hostname", async () => {
  const originalFetch = globalThis.fetch;
  const mockFetch = mock.fn(async () => {
    return new Response(
      JSON.stringify({
        success: true,
        action: "contact",
        hostname: "tijaratk.com",
      }),
      { status: 200, headers: JSON_HEADERS },
    );
  });

  globalThis.fetch = mockFetch as unknown as typeof fetch;
  try {
    const rMatch = await verifyTurnstile("tok", LOCALHOST, "secret", {
      expectedAction: "contact",
      expectedHostnames: ["tijaratk.com"],
    });
    assert.equal(rMatch.success, true);
    assert.equal(rMatch.action, "contact");
    assert.equal(rMatch.hostname, "tijaratk.com");

    const rBadAction = await verifyTurnstile("tok", LOCALHOST, "secret", {
      expectedAction: "signup",
    });
    assert.equal(rBadAction.success, false);
    assert.deepEqual(rBadAction.errorCodes, ["action-mismatch"]);

    const rBadHost = await verifyTurnstile("tok", LOCALHOST, "secret", {
      expectedHostnames: ["otherdomain.com"],
    });
    assert.equal(rBadHost.success, false);
    assert.deepEqual(rBadHost.errorCodes, ["hostname-mismatch"]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("verifyTurnstile checks process.env.TURNSTILE_SECRET if secretKey not passed", async () => {
  process.env.TURNSTILE_SECRET = "secret-from-env";
  const originalFetch = globalThis.fetch;
  const mockFetch = mock.fn(
    async (_url: string | URL | Request, init?: RequestInit) => {
      const payload = new URLSearchParams(init?.body as string);
      assert.equal(payload.get("secret"), "secret-from-env");
      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: JSON_HEADERS,
      });
    },
  );

  globalThis.fetch = mockFetch as unknown as typeof fetch;
  try {
    const result = await verifyTurnstile("tok");
    assert.equal(result.success, true);
  } finally {
    globalThis.fetch = originalFetch;
    delete process.env.TURNSTILE_SECRET;
  }
});
