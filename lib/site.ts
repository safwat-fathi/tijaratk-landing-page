import { COPY, type Copy, type Lang } from "./content";

export const SITE = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://tijaratk.com"
).replace(/\/$/, "");

/** English lives at the root, Arabic under /ar. One absolute URL per language, used everywhere (canonical, hreflang, sitemap, JSON-LD). */
export const homeUrl = (lang: Lang) => (lang === "ar" ? `${SITE}/ar` : SITE);

export const toLang = (locale: string): Lang => (locale === "ar" ? "ar" : "en");

export const getCopy = (lang: Lang): Copy =>
  lang === "ar" ? COPY.ar : COPY.en;
