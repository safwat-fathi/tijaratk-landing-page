"use client";

import { track } from "@/lib/analytics";

export function WhatsAppLink({
  href,
  label,
  source,
}: Readonly<{
  href: string;
  label: string;
  source: "contact" | "tools";
}>) {
  return (
    <a
      href={href}
      dir="ltr"
      style={{ unicodeBidi: "isolate" }}
      onClick={() => track("whatsapp_click", { tool: source })}
    >
      {label}
    </a>
  );
}
