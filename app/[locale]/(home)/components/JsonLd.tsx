import { COPY, type Copy, type Lang, WHATSAPP } from "@/lib/content";
import { homeUrl, SITE } from "@/lib/site";

function buildGraph(lang: Lang, t: Copy) {
  const page = homeUrl(lang);
  const org = `${SITE}/#organization`;
  const ogImage = `${SITE}/images/og.png`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": org,
        name: COPY.en.brand,
        alternateName: COPY.ar.brand,
        url: `${SITE}/`,
        logo: {
          "@type": "ImageObject",
          url: `${SITE}/images/logo.png`,
          width: 512,
          height: 512,
        },
        image: ogImage,
        description: t.description,
        slogan: t.heroTitle,
        knowsLanguage: ["ar", "en"],
        telephone: `+${WHATSAPP}`,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: `+${WHATSAPP}`,
          availableLanguage: ["Arabic", "English"],
          url: `https://wa.me/${WHATSAPP}`,
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: t.servicesTitle,
          itemListElement: t.services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.text,
              provider: { "@id": org },
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        url: `${SITE}/`,
        name: t.brand,
        inLanguage: ["en", "ar"],
        publisher: { "@id": org },
      },
      {
        "@type": "WebPage",
        "@id": `${page}#webpage`,
        url: page,
        name: t.pageTitle,
        description: t.description,
        inLanguage: lang,
        isPartOf: { "@id": `${SITE}/#website` },
        about: { "@id": org },
        primaryImageOfPage: { "@type": "ImageObject", url: ogImage },
      },
      {
        "@type": "FAQPage",
        "@id": `${page}#faq`,
        inLanguage: lang,
        mainEntity: t.faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}

export function JsonLd({ lang, t }: Readonly<{ lang: Lang; t: Copy }>) {
  const json = JSON.stringify(buildGraph(lang, t)).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
