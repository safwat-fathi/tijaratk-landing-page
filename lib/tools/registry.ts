export const TOOLS = [
  { slug: "payment-plan", key: "paymentPlan", audience: "realEstate" },
  { slug: "delivery-margin", key: "margin", audience: "fnb" },
  { slug: "promo-card", key: "promo", audience: "both" },
  {
    slug: "listing-compliance-card",
    key: "compliance",
    audience: "realEstate",
  },
  // more tools are appended as they ship
] as const;

export type ToolKey = (typeof TOOLS)[number]["key"];
