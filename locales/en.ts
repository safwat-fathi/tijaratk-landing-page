import { en as compliance } from "./tools/compliance";
import { en as margin } from "./tools/margin";
import { en as paymentPlan } from "./tools/paymentPlan";
import { en as promo } from "./tools/promo";

export default {
  "common.tools": "Free Tools",
  "common.tryTijaratk": "Try Tijaratk",
  "common.language": "العربية",
  "common.privacyNote":
    "Runs in your browser. Nothing you enter or upload leaves your device — only anonymous action counts are recorded.",
  "common.download": "Download PNG",
  "common.share": "Share",
  "common.exporting": "Preparing…",
  "common.cta":
    "Tijaratk builds websites, mobile apps, online stores, management systems, and WhatsApp & Facebook automation.",
  "tools.hub.metaTitle":
    "Free Tools for Real Estate & Restaurants in MENA | Tijaratk",
  "tools.hub.metaDescription":
    "Free browser tools for brokers and restaurant owners: payment plan offers, delivery margin calculator, promo cards and compliance-ready listing cards. No signup.",
  "tools.hub.title": "Free tools for MENA businesses",
  "tools.hub.intro":
    "Simple tools for real estate brokers and restaurant owners. No signup, no watermark.",
  "tools.hub.open": "Open tool",
  "tools.request.badge": "Request a tool",
  "tools.request.title": "Need a tool we don’t have yet?",
  "tools.request.sub":
    "Tell us the calculation, card, or template you repeat every day. We build the most requested tools for free.",
  "tools.request.idea": "Tool idea",
  "tools.request.ideaPlaceholder":
    "e.g. Commission split calculator for real estate teams",
  "tools.request.ideaHint":
    "Briefly describe what inputs you have and what output you want.",
  "tools.request.send": "Submit tool request",
  "tools.request.sentTitle": "Tool request received",
  "tools.request.sentText":
    "Thanks! We’ll review your idea and reach out when it’s ready.",
  ...paymentPlan,
  ...margin,
  ...promo,
  ...compliance,
} as const;
