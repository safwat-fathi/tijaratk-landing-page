import { Icon } from "@/lib/components/icons";
import type { Copy } from "@/lib/content";

export function Services({ t }: Readonly<{ t: Copy }>) {
  return (
    <section className="sec" id="services">
      <div className="wrap">
        <div className="head">
          <h2 className="h2">{t.servicesTitle}</h2>
          <p className="sub">{t.servicesSub}</p>
        </div>
        <div className="grid5">
          {t.services.map((service) => (
            <a
              key={service.title}
              className="by-card by-card--lg by-card--interactive"
              href="#contact"
            >
              <div className="by-service">
                <span className="by-service__icon">
                  <Icon name={service.icon} size={26} />
                </span>
                <h3 className="by-service__title">{service.title}</h3>
                <p className="by-service__text">{service.text}</p>
                <div className="by-service__tags">
                  {service.tags.map((tag) => (
                    <span className="by-badge" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="by-service__link">
                  {t.more}
                  <Icon name="arrow" size={18} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
