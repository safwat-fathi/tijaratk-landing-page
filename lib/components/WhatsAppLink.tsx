"use client";

import type { ReactNode } from "react";

import { track } from "@/lib/analytics";

export function WhatsAppLink({
  href,
  source,
  children,
}: Readonly<{
  href: string;
  source: "contact" | "tools";
  children: ReactNode;
}>) {
  return (
    <a
      className="wa"
      href={href}
      onClick={() => track("whatsapp_click", { tool: source })}
    >
      {children}
    </a>
  );
}
