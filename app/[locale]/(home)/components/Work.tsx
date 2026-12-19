import Image from "next/image";

import type { Copy } from "@/lib/content";

const IMG_SIZE = new Map<string, [number, number]>([
  ["/images/almutesim.png", [160, 113]],
  ["/images/booklnk.jpeg", [1080, 347]],
  ["/images/mit-cv.jpeg", [87, 59]],
]);

export function Work({ t }: Readonly<{ t: Copy }>) {
  return (
    <section className="sec" id="work">
      <div className="wrap">
        <div className="head">
          <h2 className="h2">{t.workTitle}</h2>
          <p className="sub">{t.workSub}</p>
        </div>
        <div className="grid2">
          {t.cases.map((item) => {
            const [width, height] = IMG_SIZE.get(item.logo) ?? [160, 113];
            return (
              <div className="by-card by-card--flush" key={item.title}>
                <div className="by-case">
                  <div className="by-case__media by-case__media--logo">
                    <Image
                      src={item.logo}
                      alt={`${item.title} — ${item.client}`}
                      width={width}
                      height={height}
                      loading="lazy"
                    />
                  </div>
                  <div className="by-case__body">
                    <span className="by-case__client">{item.client}</span>
                    <h3 className="by-case__title">{item.title}</h3>
                    <p className="by-case__text">{item.text}</p>
                    <div className="by-service__tags">
                      {item.tags.map((tag) => (
                        <span className="by-badge by-badge--brand" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
