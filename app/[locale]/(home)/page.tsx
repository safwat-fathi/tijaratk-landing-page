import { Footer } from "@/lib/components/Footer";
import { Navbar } from "@/lib/components/Navbar";
import { getCopy, toLang } from "@/lib/site";

import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Faq } from "./components/Faq";
import { Hero } from "./components/Hero";
import { JsonLd } from "./components/JsonLd";
import { Process } from "./components/Process";
import { Services } from "./components/Services";
import { Work } from "./components/Work";

export default async function Home({
  params,
}: Readonly<{
  params: Promise<{ locale: string }>;
}>) {
  const lang = toLang((await params).locale);
  const t = getCopy(lang);

  return (
    <>
      <JsonLd lang={lang} t={t} />
      <Navbar t={t} lang={lang} />
      <main>
        <Hero t={t} />
        <About t={t} />
        <Services t={t} />
        <Process t={t} />
        <Work t={t} />
        <Faq t={t} />
        <Contact t={t} lang={lang} />
      </main>
      <Footer t={t} lang={lang} />
    </>
  );
}
