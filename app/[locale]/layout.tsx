import "../globals.css";
import "@/lib/bayan/tokens.css";
import "@/lib/bayan/bayan.css";
import "@/lib/bayan/page.css";

import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { ReactNode } from "react";

import { bayanFontClasses } from "@/lib/bayan/fonts";
import { getCopy, SITE, toLang } from "@/lib/site";

// Unknown locales (e.g. /.env, /admin.php from scanners) 404 instead of rendering the homepage.
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "ar" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const lang = toLang((await params).locale);
  const t = getCopy(lang);
  const googleVerification = process.env.GOOGLE_SITE_VERIFICATION;

  return {
    metadataBase: new URL(SITE),
    title: t.pageTitle,
    description: t.metaDescription,
    alternates: {
      types: {
        "text/plain": `${SITE}/llms.txt`,
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
      },
    },
    icons: {
      icon: [
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/favicon.png", type: "image/png", sizes: "192x192" },
      ],
      apple: "/apple-touch-icon.png",
    },
    ...(googleVerification
      ? { verification: { google: googleVerification } }
      : {}),
  };
}

export const viewport: Viewport = {
  initialScale: 1,
  width: "device-width",
  themeColor: "#0e6b6b",
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  params: Promise<{ locale: string }>;
  children: ReactNode;
}>) {
  const { locale } = await params;
  const dir = locale === "ar" ? "rtl" : "ltr";
  const cfToken = process.env.NEXT_PUBLIC_CF_WEB_ANALYTICS_TOKEN;

  return (
    <html lang={locale} dir={dir} data-theme="light" translate="no">
      <body className={`by-root pg ${bayanFontClasses}`}>
        {children}
        {process.env.NODE_ENV === "production" && cfToken && (
          <Script
            src="https://static.cloudflareinsights.com/beacon.min.js"
            strategy="afterInteractive"
            data-cf-beacon={JSON.stringify({ token: cfToken })}
          />
        )}
      </body>
    </html>
  );
}
