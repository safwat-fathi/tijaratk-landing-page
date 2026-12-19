"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Icon } from "@/lib/components/icons";
import { COPY } from "@/lib/content";

export function NotFoundView() {
  const pathname = usePathname() ?? "/";
  const isAr = pathname === "/ar" || pathname.startsWith("/ar/");
  const t = isAr ? COPY.ar : COPY.en;
  const homeHref = isAr ? "/ar" : "/";

  return (
    <>
      <header className="by-nav">
        <div className="by-nav__inner">
          <Link className="by-nav__brand" href={homeHref}>
            {t.brand}
          </Link>
        </div>
      </header>
      <main>
        <section className="sec">
          <div className="wrap nf">
            <span className="nf__code" dir="ltr" aria-hidden="true">
              404
            </span>
            <h1 className="hero-title">{t.notFoundTitle}</h1>
            <p className="hero-lead">{t.notFoundText}</p>
            <div className="ctas">
              <Link
                className="by-btn by-btn--primary by-btn--lg"
                href={homeHref}
              >
                {t.backHome}
                <Icon name="arrow" size={18} />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
