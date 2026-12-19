import { toolMetadata } from "@/lib/tools/meta";
import { ToolAppJsonLd } from "@/lib/tools/ToolJsonLd";

import { MarginTool } from "./MarginTool";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}) => toolMetadata((await params).locale, "margin", "delivery-margin");

export default async function Page({
  params,
}: Readonly<{ params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  return (
    <>
      <ToolAppJsonLd locale={locale} toolKey="margin" slug="delivery-margin" />
      <MarginTool />
    </>
  );
}
