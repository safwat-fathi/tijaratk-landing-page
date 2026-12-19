import type en from "./en";
import { ar as compliance } from "./tools/compliance";
import { ar as margin } from "./tools/margin";
import { ar as paymentPlan } from "./tools/paymentPlan";
import { ar as promo } from "./tools/promo";

const ar: Record<keyof typeof en, string> = {
  "common.tools": "أدوات مجانية",
  "common.tryTijaratk": "جرّب تجارتك",
  "common.language": "English",
  "common.privacyNote": "تعمل على جهازك. لا يتم رفع أي بيانات أو صور.",
  "common.download": "تحميل PNG",
  "common.share": "مشاركة",
  "common.exporting": "جارٍ التحضير…",
  "common.cta":
    "تجارتك تساعدك على إدارة تعليقات ورسائل ومبيعات صفحتك على فيسبوك في مكان واحد.",
  "tools.hub.metaTitle": "أدوات مجانية للعقارات والمطاعم في المنطقة | تجارتك",
  "tools.hub.metaDescription":
    "أدوات مجانية على المتصفح للسماسرة وأصحاب المطاعم: عروض خطط السداد، حاسبة هامش التوصيل، كروت العروض وكروت الإعلانات العقارية المتوافقة. بدون تسجيل.",
  "tools.hub.title": "أدوات مجانية لأصحاب الأعمال في المنطقة",
  "tools.hub.intro":
    "أدوات بسيطة للسماسرة وأصحاب المطاعم. بدون تسجيل وبدون علامة مائية.",
  "tools.hub.open": "افتح الأداة",
  ...paymentPlan,
  ...margin,
  ...promo,
  ...compliance,
};

export default ar;
