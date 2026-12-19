import type { Metadata } from "next";

import ar from "@/locales/ar";
import en from "@/locales/en";

import type { ToolKey } from "./registry";

export const dictionaries = { en, ar } as const;
export const getDict = (locale: string) =>
  dictionaries[locale === "ar" ? "ar" : "en"];

export const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tijaratk.com";

export function toolMetadata(
  locale: string,
  key: ToolKey | "hub",
  slug = "",
): Metadata {
  const d = getDict(locale);
  const path = slug ? `/tools/${slug}` : "/tools";
  const url = (l: string) => `${SITE}${l === "ar" ? "/ar" : ""}${path}`;
  const title = d[`tools.${key}.metaTitle`];
  const description = d[`tools.${key}.metaDescription`];
  return {
    title,
    description,
    alternates: {
      canonical: url(locale),
      languages: { en: url("en"), ar: url("ar"), "x-default": url("en") },
      types: { "text/plain": `${SITE}/llms.txt` },
    },
    openGraph: {
      title,
      description,
      url: url(locale),
      locale: locale === "ar" ? "ar_EG" : "en_US",
      type: "website",
    },
  };
}
