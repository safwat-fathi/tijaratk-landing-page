import { PromoStudio } from "@/lib/tools/card/PromoStudio";
import { toolMetadata } from "@/lib/tools/meta";
import { ToolAppJsonLd } from "@/lib/tools/ToolJsonLd";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}) =>
  toolMetadata((await params).locale, "compliance", "listing-compliance-card");

export default async function Page({
  params,
}: Readonly<{ params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  return (
    <>
      <ToolAppJsonLd
        locale={locale}
        toolKey="compliance"
        slug="listing-compliance-card"
      />
      <PromoStudio mode="compliance" />
    </>
  );
}
