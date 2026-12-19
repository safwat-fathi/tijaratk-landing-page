import { en as compliance } from "./tools/compliance";
import { en as margin } from "./tools/margin";
import { en as paymentPlan } from "./tools/paymentPlan";
import { en as promo } from "./tools/promo";

export default {
  "common.tools": "Free Tools",
  "common.tryTijaratk": "Try Tijaratk",
  "common.language": "العربية",
  "common.privacyNote":
    "Runs in your browser. Nothing you enter or upload leaves your device.",
  "common.download": "Download PNG",
  "common.share": "Share",
  "common.exporting": "Preparing…",
  "common.cta":
    "Tijaratk helps you manage your Facebook page comments, messages and sales in one place.",
  "tools.hub.metaTitle":
    "Free Tools for Real Estate & Restaurants in MENA | Tijaratk",
  "tools.hub.metaDescription":
    "Free browser tools for brokers and restaurant owners: payment plan offers, delivery margin calculator, promo cards and compliance-ready listing cards. No signup.",
  "tools.hub.title": "Free tools for MENA businesses",
  "tools.hub.intro":
    "Simple tools for real estate brokers and restaurant owners. No signup, no watermark.",
  "tools.hub.open": "Open tool",
  ...paymentPlan,
  ...margin,
  ...promo,
  ...compliance,
} as const;
