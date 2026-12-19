export type MarginInput = {
  /** Menu price as the customer sees it. */
  price: number;
  priceIncludesVat: boolean;
  vatRate: number; // %
  foodCost: number; // per order, ex VAT
  packaging: number; // delivery orders only
  commissionPct: number; // aggregator, charged on net (ex-VAT) revenue
  /** Restaurant-funded promo on aggregator orders. */
  promoPct: number;
  /** Discount you give customers who order direct (WhatsApp). */
  directDiscountPct: number;
  adFee: number; // per aggregator order, ex VAT
  /** True when VAT on fees isn't reclaimable, so it is a real cost. */
  feeVatIsCost: boolean;
  targetMarginPct: number;
  fixedCostsPerDay: number;
};

export type Channel = "dineIn" | "direct" | "aggregator";

export type Economics = {
  netRevenue: number;
  fees: number;
  foodCost: number;
  packaging: number;
  profit: number;
  marginPct: number;
  breakEvenOrders: number | null;
};

const netOf = (i: MarginInput, price: number) =>
  i.priceIncludesVat ? price / (1 + i.vatRate / 100) : price;

function channel(i: MarginInput, ch: Channel): Economics {
  const discounts: Record<Channel, number> = {
    dineIn: 0,
    direct: i.directDiscountPct,
    aggregator: i.promoPct,
  };
  const discount = discounts[ch];
  const netRevenue = netOf(i, i.price * (1 - discount / 100));
  const feeVat = i.feeVatIsCost ? 1 + i.vatRate / 100 : 1;
  const fees =
    ch === "aggregator"
      ? ((netRevenue * i.commissionPct) / 100 + i.adFee) * feeVat
      : 0;
  const packaging = ch === "dineIn" ? 0 : i.packaging;
  const profit = netRevenue - i.foodCost - packaging - fees;
  return {
    netRevenue,
    fees,
    foodCost: i.foodCost,
    packaging,
    profit,
    marginPct: netRevenue > 0 ? (profit / netRevenue) * 100 : 0,
    breakEvenOrders: profit > 0 ? Math.ceil(i.fixedCostsPerDay / profit) : null,
  };
}

/** Aggregator menu price that reaches the target margin; null if the fees make it impossible. */
export function adjustedAggregatorPrice(i: MarginInput): number | null {
  const m = i.targetMarginPct / 100;
  const c = i.commissionPct / 100;
  const feeVat = i.feeVatIsCost ? 1 + i.vatRate / 100 : 1;
  const denom = 1 - m - c * feeVat;
  if (denom <= 0) return null;
  const net = (i.foodCost + i.packaging + i.adFee * feeVat) / denom;
  const gross = i.priceIncludesVat ? net * (1 + i.vatRate / 100) : net;
  return gross / (1 - i.promoPct / 100);
}

export function computeMargins(i: MarginInput) {
  return {
    dineIn: channel(i, "dineIn"),
    direct: channel(i, "direct"),
    aggregator: channel(i, "aggregator"),
    adjustedPrice: adjustedAggregatorPrice(i),
  };
}
