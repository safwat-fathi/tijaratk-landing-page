import type { Metadata } from "next";
import { ReactNode } from "react";

import { getCopy, homeUrl, SITE, toLang } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const lang = toLang((await params).locale);
  const other = lang === "ar" ? "en" : "ar";
  const t = getCopy(lang);
  const otherCopy = getCopy(other);
  const ogImage = `${SITE}/images/og.png`;

  return {
    title: t.pageTitle,
    description: t.metaDescription,
    alternates: {
      canonical: homeUrl(lang),
      languages: {
        en: homeUrl("en"),
        ar: homeUrl("ar"),
        "x-default": homeUrl("en"),
      },
      types: {
        "text/plain": `${SITE}/llms.txt`,
      },
    },
    openGraph: {
      type: "website",
      siteName: t.brand,
      title: t.pageTitle,
      description: t.metaDescription,
      url: homeUrl(lang),
      locale: t.locale,
      alternateLocale: [otherCopy.locale],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: t.ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t.pageTitle,
      description: t.metaDescription,
      images: [ogImage],
    },
  };
}

export default function HomeLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <>{children}</>;
}
