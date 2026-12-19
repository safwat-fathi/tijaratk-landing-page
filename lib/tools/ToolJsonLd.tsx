import { COPY } from "@/lib/content";
import { SITE, toLang } from "@/lib/site";

import { getDict } from "./meta";
import { type ToolKey, TOOLS } from "./registry";

const org = `${SITE}/#organization`;

function toolUrl(locale: string, slug?: string) {
  const prefix = locale === "ar" ? "/ar" : "";
  return slug ? `${SITE}${prefix}/tools/${slug}` : `${SITE}${prefix}/tools`;
}

export function ToolsHubJsonLd({ locale }: Readonly<{ locale: string }>) {
  const lang = toLang(locale);
  const d = getDict(lang);
  const pageUrl = toolUrl(lang);

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: d["tools.hub.metaTitle"],
        description: d["tools.hub.metaDescription"],
        inLanguage: lang,
        isPartOf: { "@id": `${SITE}/#website` },
        publisher: {
          "@type": "Organization",
          "@id": org,
          name: COPY.en.brand,
          alternateName: COPY.ar.brand,
          url: SITE,
        },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: TOOLS.map((tool, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: toolUrl(lang, tool.slug),
            name: d[`tools.${tool.key}.title`],
            description: d[`tools.${tool.key}.desc`],
          })),
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function ToolAppJsonLd({
  locale,
  toolKey,
  slug,
}: Readonly<{ locale: string; toolKey: ToolKey; slug: string }>) {
  const lang = toLang(locale);
  const d = getDict(lang);
  const url = toolUrl(lang, slug);

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${url}#app`,
    name: d[`tools.${toolKey}.title`],
    description: d[`tools.${toolKey}.metaDescription`],
    url,
    inLanguage: lang,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    provider: {
      "@type": "Organization",
      "@id": org,
      name: COPY.en.brand,
      alternateName: COPY.ar.brand,
      url: SITE,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
