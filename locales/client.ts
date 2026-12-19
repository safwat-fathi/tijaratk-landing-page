"use client";

import { createContext, createElement, ReactNode, useContext } from "react";

import ar from "./ar";
import en from "./en";

type Locale = "en" | "ar";
type Dict = typeof en;
type Key = keyof Dict;

type Scopes<K extends string> = K extends `${infer P}.${infer R}`
  ? P | `${P}.${Scopes<R>}`
  : never;

type ScopedKey<S extends string> =
  Extract<Key, `${S}.${string}`> extends `${S}.${infer R}` ? R : never;

const EN_MAP = new Map<string, string>(Object.entries(en));
const AR_MAP = new Map<string, string>(Object.entries(ar));

const LocaleContext = createContext<Locale>("en");

export function I18nProviderClient({
  locale,
  children,
}: Readonly<{
  locale: string;
  children: ReactNode;
}>) {
  const normalized: Locale = locale === "ar" ? "ar" : "en";
  return createElement(LocaleContext.Provider, { value: normalized }, children);
}

export function useCurrentLocale(): Locale {
  return useContext(LocaleContext);
}

export function useI18n() {
  const locale = useCurrentLocale();
  const map = locale === "ar" ? AR_MAP : EN_MAP;
  return (key: Key): string => map.get(key) ?? key;
}

export function useScopedI18n<S extends Scopes<Key>>(scope: S) {
  const locale = useCurrentLocale();
  const map = locale === "ar" ? AR_MAP : EN_MAP;
  return (key: ScopedKey<S>): string => {
    const full = `${scope}.${key}`;
    return map.get(full) ?? full;
  };
}
