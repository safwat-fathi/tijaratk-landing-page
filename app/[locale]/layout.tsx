import "../globals.css";

import type { Metadata, Viewport } from "next";
import { Cairo, Inter } from "next/font/google";
import { ReactNode } from "react";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo" });

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "ar" }];
}

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Tijaratk - تجارتك",
    description:
      "Automatically tag, analyze, and understand your Facebook page interactions using advanced AI",
  };
}

export const viewport: Viewport = {
  initialScale: 1,
  width: "device-width",
};

export default function RootLayout({
  children,
  params: { locale },
}: Readonly<{
  params: { locale: string };
  children: ReactNode;
}>) {
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html lang={locale} dir={dir} data-theme="light" translate="no">
      <body
        className={`${inter.variable} ${cairo.variable} ${
          locale === "ar" ? "font-arabic" : "font-latin"
        } bg-base-200`}
      >
        {children}
      </body>
    </html>
  );
}
