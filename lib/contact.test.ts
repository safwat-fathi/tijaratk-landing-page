import assert from "node:assert/strict";
import { test } from "node:test";

import { hasHoneypot, validate } from "./contact";

const good = {
  name: " Ahmed ",
  phone: "010 1234 5678",
  service: "web",
  message: "hi",
};

test("hasHoneypot detects bots and ignores empty honeypot", () => {
  assert.equal(hasHoneypot(good), false);
  assert.equal(hasHoneypot({ ...good, website: "" }), false);
  assert.equal(hasHoneypot({ ...good, website: "   " }), false);
  assert.equal(hasHoneypot({ ...good, website: "https://spambot.com" }), true);
  assert.equal(hasHoneypot(null), false);
  assert.equal(hasHoneypot(undefined), false);
});

test("valid lead is trimmed", () => {
  const v = validate(good);
  assert.ok(v.ok && !v.spam && v.lead.name === "Ahmed");
});

test("missing name / bad phone", () => {
  const missing = validate({ ...good, name: "" });
  assert.deepEqual(missing, { ok: false, errors: { name: "required" } });
  const bad = validate({ ...good, phone: "abc" });
  assert.ok(!bad.ok && bad.errors.phone === "invalid");
});

test("unknown service is dropped, non-object body is rejected", () => {
  const v = validate({ ...good, service: "hack" });
  assert.ok(v.ok && v.lead.service === "");
  assert.ok(!validate(null).ok);
});

test("honeypot marks spam", () => {
  const v = validate({ ...good, website: "https://spam.example.com" });
  assert.ok(v.ok && v.spam);
});

test("automation is an accepted service", () => {
  const v = validate({ ...good, service: "automation" });
  assert.ok(v.ok && v.lead.service === "automation");
});

test("tool-request is accepted and requires a message", () => {
  const missing = validate({ ...good, service: "tool-request", message: "" });
  assert.deepEqual(missing, { ok: false, errors: { message: "required" } });
  const ok = validate({
    ...good,
    service: "tool-request",
    message: "Broker commission calculator",
  });
  assert.ok(ok.ok && ok.lead.service === "tool-request");
});
