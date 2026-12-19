import Link from "next/link";

import { Icon } from "@/lib/components/icons";
import { getCopy, toLang } from "@/lib/site";
import { getDict, toolMetadata } from "@/lib/tools/meta";
import { TOOLS } from "@/lib/tools/registry";
import { ToolsHubJsonLd } from "@/lib/tools/ToolJsonLd";
import { ToolRequestSection } from "@/lib/tools/ToolRequestSection";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}) => toolMetadata((await params).locale, "hub");

const AUDIENCE_LABELS = {
  en: {
    realEstate: "Real Estate",
    fnb: "Restaurants & F&B",
    both: "F&B & Real Estate",
  },
  ar: {
    realEstate: "عقارات",
    fnb: "مطاعم وكافيهات",
    both: "مطاعم وعقارات",
  },
} as const;

function getAudienceTag(
  lang: "en" | "ar",
  audience: "realEstate" | "fnb" | "both",
): string {
  const labels = lang === "ar" ? AUDIENCE_LABELS.ar : AUDIENCE_LABELS.en;
  if (audience === "realEstate") return labels.realEstate;
  if (audience === "fnb") return labels.fnb;
  return labels.both;
}

export default async function ToolsHub({
  params,
}: Readonly<{
  params: Promise<{ locale: string }>;
}>) {
  const lang = toLang((await params).locale);
  const d = getDict(lang);
  const t = getCopy(lang);
  const prefix = lang === "ar" ? "/ar" : "";

  return (
    <>
      <ToolsHubJsonLd locale={lang} />
      <div className="head">
        <span className="by-badge by-badge--brand">{t.toolsLabel}</span>
        <h1 className="hero-title">{d["tools.hub.title"]}</h1>
        <p className="sub">{d["tools.hub.intro"]}</p>
      </div>
      <div className="grid2">
        {TOOLS.map((tool) => {
          const tag = getAudienceTag(lang, tool.audience);
          return (
            <Link
              key={tool.slug}
              href={`${prefix}/tools/${tool.slug}`}
              className="by-card by-card--lg by-card--interactive"
            >
              <div className="by-service">
                <div className="by-service__tags">
                  <span className="by-badge by-badge--brand">{tag}</span>
                </div>
                <h2 className="by-service__title">
                  {d[`tools.${tool.key}.title`]}
                </h2>
                <p className="by-service__text">
                  {d[`tools.${tool.key}.desc`]}
                </p>
                <span className="by-service__link">
                  {d["tools.hub.open"]}
                  <Icon name="arrow" size={18} />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
      <ToolRequestSection lang={lang} />
    </>
  );
}
