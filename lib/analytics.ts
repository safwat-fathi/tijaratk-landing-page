"use client";

export type ClientEventName =
  | "tool_export_png"
  | "tool_share_png"
  | "tool_print"
  | "tool_copy_summary"
  | "tool_download_ics"
  | "tool_first_interact"
  | "whatsapp_click";

export type TrackOptions = {
  tool?: string;
  locale?: string;
};

/**
 * Sends anonymous usage counts to /api/track in production only.
 * Never pass user inputs, numbers, permit codes, images, or PII.
 */
export function track(
  event: ClientEventName,
  options: TrackOptions = {},
): void {
  if (process.env.NODE_ENV !== "production" || typeof window === "undefined") {
    return;
  }

  const locale =
    options.locale ??
    (window.location.pathname === "/ar" ||
    window.location.pathname.startsWith("/ar/")
      ? "ar"
      : "en");

  const body = JSON.stringify({
    event,
    ...(options.tool ? { tool: options.tool } : {}),
    locale,
  });

  try {
    if (typeof navigator.sendBeacon === "function") {
      const blob = new Blob([body], { type: "application/json" });
      if (navigator.sendBeacon("/api/track", blob)) return;
    }
    void fetch("/api/track", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body,
      keepalive: true,
    });
  } catch {
    // Tracking must never break user interactions.
  }
}
