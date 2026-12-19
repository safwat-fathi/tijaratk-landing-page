"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

import type { Lang } from "@/lib/content";

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      action?: string;
      language?: string;
      theme?: "auto" | "light" | "dark";
      callback?: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
    },
  ) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId?: string) => void;
};

function getTurnstile(): TurnstileApi | undefined {
  if (typeof window === "undefined") return undefined;
  return (window as Window & { turnstile?: TurnstileApi }).turnstile;
}

/**
 * Renders Cloudflare Turnstile explicitly so it reliably mounts on both
 * full page loads and Next.js client-side navigations.
 */
export function TurnstileWidget({
  siteKey,
  lang,
  resetKey,
}: Readonly<{
  siteKey: string;
  lang: Lang;
  resetKey: number;
}>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const [token, setToken] = useState("");
  const [scriptReady, setScriptReady] = useState(() => Boolean(getTurnstile()));

  useEffect(() => {
    const el = containerRef.current;
    const api = getTurnstile();
    if (!el || !api) return;

    const id = api.render(el, {
      sitekey: siteKey,
      action: "contact",
      language: lang,
      theme: "auto",
      callback: (value) => setToken(value),
      "expired-callback": () => setToken(""),
      "error-callback": () => setToken(""),
    });
    widgetIdRef.current = id;

    return () => {
      try {
        api.remove(id);
      } catch {
        // Widget container may already be detached by navigation.
      }
      widgetIdRef.current = null;
      setToken("");
    };
  }, [siteKey, lang, scriptReady]);

  useEffect(() => {
    if (resetKey === 0) return;
    setToken("");
    const api = getTurnstile();
    if (api && widgetIdRef.current) {
      try {
        api.reset(widgetIdRef.current);
      } catch {
        // Ignore stale widget reset errors.
      }
    }
  }, [resetKey]);

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={() => setScriptReady(true)}
      />
      <div className="cf-turnstile" ref={containerRef} />
      <input type="hidden" name="cf-turnstile-response" value={token} />
    </>
  );
}
