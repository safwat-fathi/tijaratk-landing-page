import type { Copy } from "@/lib/content";

export function Process({ t }: Readonly<{ t: Copy }>) {
  return (
    <section className="sec sec--sunken" id="process">
      <div className="wrap">
        <div className="head">
          <h2 className="h2">{t.processTitle}</h2>
        </div>
        <ol className="steps">
          {t.steps.map((step) => (
            <li className="step" key={step.no}>
              <span className="step__no" aria-hidden="true">
                {step.no}
              </span>
              <h3 className="step__title">{step.title}</h3>
              <p className="step__text">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
