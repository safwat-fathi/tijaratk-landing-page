import { Icon } from "@/lib/components/icons";
import type { Copy } from "@/lib/content";

export function Hero({ t }: Readonly<{ t: Copy }>) {
  return (
    <section className="sec" id="top">
      <div className="wrap hero-grid">
        <div>
          <span className="by-badge by-badge--brand">{t.badge}</span>
          <h1 className="hero-title">{t.heroTitle}</h1>
          <p className="hero-lead">{t.heroLead}</p>
          <div className="ctas">
            <a className="by-btn by-btn--primary by-btn--lg" href="#contact">
              {t.cta1}
              <Icon name="arrow" size={18} />
            </a>
            <a className="by-btn by-btn--secondary by-btn--lg" href="#work">
              {t.cta2}
            </a>
          </div>
          <ul className="trust">
            {t.trust.map((item) => (
              <li key={item}>
                <span className="ico">
                  <Icon name="check-circle" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="hero-art" aria-hidden="true">
          <svg viewBox="0 0 384 192" role="presentation" focusable="false">
            <path
              d="M192 192V96A96 96 0 0 1 384 96V192Z"
              style={{ fill: "var(--brand)" }}
            />
            <circle cx="48" cy="48" r="48" style={{ fill: "var(--accent)" }} />
            <path
              d="M96 96V0A96 96 0 0 1 192 96Z"
              style={{ fill: "var(--brand-soft)" }}
            />
            <path
              d="M0 192V144A48 48 0 0 1 96 144V192Z"
              style={{ fill: "var(--ink)" }}
            />
            <path
              d="M96 192V144A48 48 0 0 1 192 144V192Z"
              style={{ fill: "var(--brand-strong)" }}
            />
            <circle cx="288" cy="64" r="24" style={{ fill: "var(--accent)" }} />
          </svg>
        </div>
      </div>
    </section>
  );
}
