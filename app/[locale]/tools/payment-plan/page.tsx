import { toolMetadata } from "@/lib/tools/meta";
import { ToolAppJsonLd } from "@/lib/tools/ToolJsonLd";

import { PaymentPlanTool } from "./PaymentPlanTool";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>;
}) => toolMetadata((await params).locale, "paymentPlan", "payment-plan");

export default async function Page({
  params,
}: Readonly<{ params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  return (
    <>
      <ToolAppJsonLd
        locale={locale}
        toolKey="paymentPlan"
        slug="payment-plan"
      />
      <PaymentPlanTool />
    </>
  );
}
