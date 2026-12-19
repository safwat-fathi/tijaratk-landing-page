import assert from "node:assert/strict";
import { test } from "node:test";

import { addMonths } from "./dates";
import { buildPlan, pctOf } from "./paymentPlan";

const base = {
  price: 5_000_000,
  downPayment: 500_000,
  handover: 0,
  years: 8,
  frequency: "quarterly" as const,
  startDate: "2026-01-31",
};

test("rows always sum to the price, remainder lands in the last installment", () => {
  const p = buildPlan({ ...base, price: 5_000_001 })!;
  assert.equal(
    p.rows.reduce((s, r) => s + r.amount, 0),
    5_000_001,
  );
  const inst = p.rows.filter((r) => r.kind === "installment");
  assert.equal(inst.length, 32);
  assert.ok(inst[31].amount >= inst[0].amount);
  assert.ok(inst[31].amount - inst[0].amount < 32);
});

test("installment count follows years x frequency", () => {
  assert.equal(
    buildPlan({ ...base, years: 5, frequency: "monthly" })!.count,
    60,
  );
  assert.equal(
    buildPlan({ ...base, years: 10, frequency: "annual" })!.count,
    10,
  );
});

test("month-end dates clamp without drifting", () => {
  assert.equal(addMonths("2026-01-31", 1), "2026-02-28");
  assert.equal(addMonths("2026-01-31", 3), "2026-04-30");
  assert.equal(addMonths("2026-01-31", 12), "2027-01-31");
  assert.equal(addMonths("2026-11-30", 3), "2027-02-28");
});

test("zero down payment and handover row", () => {
  const p = buildPlan({
    ...base,
    downPayment: 0,
    handover: pctOf(5_000_000, 10),
    handoverDate: "2028-06-01",
  })!;
  assert.equal(p.rows[0].kind, "down");
  assert.equal(p.rows[0].amount, 0);
  assert.equal(
    p.rows.reduce((s, r) => s + r.amount, 0),
    5_000_000,
  );
  assert.equal(p.rows.filter((r) => r.kind === "handover")[0].amount, 500_000);
});

test("invalid inputs return null", () => {
  assert.equal(buildPlan({ ...base, downPayment: 6_000_000 }), null);
  assert.equal(buildPlan({ ...base, price: 0 }), null);
  assert.equal(buildPlan({ ...base, handover: 1000 }), null); // handover without a date
});
