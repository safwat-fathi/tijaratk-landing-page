import { ReactNode } from "react";

import { Footer } from "@/lib/components/Footer";
import { Navbar } from "@/lib/components/Navbar";
import { getCopy, toLang } from "@/lib/site";
import { I18nProviderClient } from "@/locales/client";

export default async function ToolsLayout({
  children,
  params,
}: Readonly<{ children: ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  const lang = toLang(locale);
  const t = getCopy(lang);

  return (
    <I18nProviderClient locale={lang}>
      <Navbar t={t} lang={lang} />
      <main className="sec print:p-0">
        <div className="wrap print:max-w-none print:p-0">{children}</div>
      </main>
      <Footer t={t} lang={lang} />
    </I18nProviderClient>
  );
}
