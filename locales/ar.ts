import type en from "./en";
import { ar as compliance } from "./tools/compliance";
import { ar as margin } from "./tools/margin";
import { ar as paymentPlan } from "./tools/paymentPlan";
import { ar as promo } from "./tools/promo";

const ar: Record<keyof typeof en, string> = {
  "common.tools": "أدوات مجانية",
  "common.tryTijaratk": "جرّب تجارتك",
  "common.language": "English",
  "common.privacyNote":
    "تعمل على جهازك. لا يتم رفع أي بيانات أو صور — نسجّل فقط إحصاءات استخدام مجهولة.",
  "common.download": "تحميل PNG",
  "common.share": "مشاركة",
  "common.exporting": "جارٍ التحضير…",
  "common.cta":
    "تجارتك شريك تقني للشركات الصغيرة والمتوسطة: مواقع، تطبيقات، متاجر إلكترونية وأتمتة واتساب وفيسبوك.",
  "tools.hub.metaTitle": "أدوات مجانية للعقارات والمطاعم في المنطقة | تجارتك",
  "tools.hub.metaDescription":
    "أدوات مجانية على المتصفح للسماسرة وأصحاب المطاعم: عروض خطط السداد، حاسبة هامش التوصيل، كروت العروض وكروت الإعلانات العقارية المتوافقة. بدون تسجيل.",
  "tools.hub.title": "أدوات مجانية لأصحاب الأعمال في المنطقة",
  "tools.hub.intro":
    "أدوات بسيطة للسماسرة وأصحاب المطاعم. بدون تسجيل وبدون علامة مائية.",
  "tools.hub.open": "افتح الأداة",
  "tools.request.badge": "اطلب أداة",
  "tools.request.title": "محتاج أداة غير موجودة هنا؟",
  "tools.request.sub":
    "احكِ لنا عن الحسبة أو الكارت أو القالب الذي تكرره يومياً، ونبني أكثر الأدوات طلباً مجاناً.",
  "tools.request.idea": "فكرة الأداة",
  "tools.request.ideaPlaceholder":
    "مثال: حاسبة تقسيم العمولة لفرق المبيعات العقارية",
  "tools.request.ideaHint":
    "اكتب باختصار البيانات التي تدخلها والنتيجة التي تحتاجها.",
  "tools.request.send": "أرسل طلب الأداة",
  "tools.request.sentTitle": "تم استلام طلب الأداة",
  "tools.request.sentText": "شكراً لك! سنراجع فكرتك ونتواصل معك عند جاهزيتها.",
  ...paymentPlan,
  ...margin,
  ...promo,
  ...compliance,
};

export default ar;
