import assert from "node:assert/strict";
import { test } from "node:test";

import {
  COMPLIANCE_RULES,
  isExpired,
  missingFields,
} from "../compliance/rules";
import { reminderIcs } from "./ics";

test("reminder is an all-day event 7 days before expiry", () => {
  const ics = reminderIcs({
    expiry: "2026-03-05",
    title: "Renew; ad",
    description: "x",
  });
  assert.match(ics, /DTSTART;VALUE=DATE:20260226/);
  assert.match(ics, /DTEND;VALUE=DATE:20260227/);
  assert.ok(ics.includes("SUMMARY:Renew\\; ad"));
  assert.ok(ics.startsWith("BEGIN:VCALENDAR") && ics.endsWith("END:VCALENDAR"));
});

test("KSA needs every field, Dubai expiry is optional", () => {
  assert.deepEqual(missingFields("ksa", {}), [
    "adLicenseNo",
    "falNo",
    "expiry",
    "qr",
  ]);
  assert.deepEqual(
    missingFields("dubai", { permitNo: "123", qr: "data:x" }),
    [],
  );
  assert.deepEqual(missingFields("dubai", { permitNo: "  ", qr: "data:x" }), [
    "permitNo",
  ]);
  assert.equal(COMPLIANCE_RULES.ksa.length, 4);
});

test("expiry check", () => {
  assert.equal(isExpired("2026-01-01", "2026-06-01"), true);
  assert.equal(isExpired("2026-06-01", "2026-06-01"), false);
  assert.equal(isExpired(undefined, "2026-06-01"), false);
});
