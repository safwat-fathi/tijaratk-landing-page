import type { Copy } from "@/lib/content";

export function Faq({ t }: Readonly<{ t: Copy }>) {
  return (
    <section className="sec sec--sunken" id="faq">
      <div className="wrap">
        <div className="head">
          <h2 className="h2">{t.faqTitle}</h2>
        </div>
        <div className="faq">
          {t.faq.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
