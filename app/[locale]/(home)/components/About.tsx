import { Icon } from "@/lib/components/icons";
import type { Copy } from "@/lib/content";

export function About({ t }: Readonly<{ t: Copy }>) {
  return (
    <section className="sec sec--sunken" id="about">
      <div className="wrap about-grid">
        <div>
          <h2 className="h2">{t.about.title}</h2>
          {t.about.paragraphs.map((paragraph) => (
            <p className="sub" key={paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
        <ul className="trust">
          {t.about.points.map((point) => (
            <li key={point}>
              <span className="ico">
                <Icon name="check-circle" />
              </span>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
