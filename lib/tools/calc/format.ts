export type Lang = "en" | "ar";

/** Arabic text but Western digits by default: brokers' WhatsApp numbers/prices read more reliably that way. */
export function fmtNum(n: number, lang: Lang, digits = 0): string {
  return new Intl.NumberFormat(lang === "ar" ? "ar-EG-u-nu-latn" : "en-US", {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  }).format(n);
}

export function fmtDate(iso: string, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}

export function fmtMonth(iso: string, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}

const AR_CURRENCY: Record<string, string> = {
  EGP: "ج.م",
  AED: "د.إ",
  SAR: "ر.س",
  KWD: "د.ك",
  QAR: "ر.ق",
  USD: "$",
};
export const currencyLabel = (code: string, lang: Lang) =>
  lang === "ar" ? AR_CURRENCY[code.toUpperCase()] ?? code : code;
