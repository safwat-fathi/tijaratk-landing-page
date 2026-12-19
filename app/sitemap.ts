import type { MetadataRoute } from "next";

import { homeUrl, SITE } from "@/lib/site";
import { TOOLS } from "@/lib/tools/registry";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const homeAlternates = {
    languages: {
      en: homeUrl("en"),
      ar: homeUrl("ar"),
      "x-default": homeUrl("en"),
    },
  };
  const homeEntries: MetadataRoute.Sitemap = [
    { url: homeUrl("en"), lastModified, alternates: homeAlternates },
    { url: homeUrl("ar"), lastModified, alternates: homeAlternates },
  ];

  const paths = ["/tools", ...TOOLS.map((t) => `/tools/${t.slug}`)];
  const tools = paths.map((p) => ({
    url: `${SITE}${p}`,
    lastModified,
    alternates: {
      languages: {
        en: `${SITE}${p}`,
        ar: `${SITE}/ar${p}`,
        "x-default": `${SITE}${p}`,
      },
    },
  }));
  const arabic = paths.map((p) => ({
    url: `${SITE}/ar${p}`,
    lastModified,
    alternates: {
      languages: {
        en: `${SITE}${p}`,
        ar: `${SITE}/ar${p}`,
        "x-default": `${SITE}${p}`,
      },
    },
  }));
  return [...homeEntries, ...tools, ...arabic];
}
