import assert from "node:assert/strict";
import { test } from "node:test";

import { adjustedAggregatorPrice, computeMargins, MarginInput } from "./margin";

const base: MarginInput = {
  price: 200,
  priceIncludesVat: true,
  vatRate: 14,
  foodCost: 60,
  packaging: 5,
  commissionPct: 20,
  promoPct: 0,
  directDiscountPct: 0,
  adFee: 0,
  feeVatIsCost: true,
  targetMarginPct: 30,
  fixedCostsPerDay: 1000,
};

test("direct order with no discount only pays packaging extra", () => {
  const r = computeMargins(base);
  assert.ok(Math.abs(r.dineIn.profit - r.direct.profit - 5) < 1e-9);
});

test("aggregator is worse than direct by commission (+VAT on fees)", () => {
  const r = computeMargins(base);
  const net = 200 / 1.14;
  assert.ok(
    Math.abs(r.direct.profit - r.aggregator.profit - net * 0.2 * 1.14) < 1e-9,
  );
});

test("adjusted price plugs back to the target margin", () => {
  for (const extra of [
    {},
    { promoPct: 15 },
    { adFee: 3 },
    { priceIncludesVat: false },
    { feeVatIsCost: false },
  ]) {
    const i = { ...base, ...extra };
    const price = adjustedAggregatorPrice(i)!;
    const r = computeMargins({ ...i, price });
    assert.ok(
      Math.abs(r.aggregator.marginPct - 30) < 1e-9,
      JSON.stringify(extra),
    );
  }
});

test("impossible target returns null, losing channel has no break-even", () => {
  assert.equal(adjustedAggregatorPrice({ ...base, commissionPct: 70 }), null);
  assert.equal(
    computeMargins({ ...base, foodCost: 500 }).aggregator.breakEvenOrders,
    null,
  );
});

test("break-even orders", () => {
  const r = computeMargins(base);
  assert.equal(r.dineIn.breakEvenOrders, Math.ceil(1000 / r.dineIn.profit));
});
