import Link from "next/link";

import type { Copy, Lang } from "@/lib/content";

export function Footer({ t, lang }: Readonly<{ t: Copy; lang: Lang }>) {
  const homeHref = lang === "ar" ? "/ar" : "/";
  const toolsHref = lang === "ar" ? "/ar/tools" : "/tools";

  return (
    <footer className="foot print:hidden">
      <div className="wrap">
        <div>
          <div className="foot__brand">{t.brand}</div>
          <p className="foot__text">{t.footText}</p>
        </div>
        <ul className="foot__links">
          {t.nav.map((item) => (
            <li key={item.href}>
              <Link href={`${homeHref}${item.href}`}>{item.label}</Link>
            </li>
          ))}
          <li>
            <Link href={toolsHref}>{t.toolsLabel}</Link>
          </li>
          <li>
            <a href="/llms.txt">{t.llmsLabel}</a>
          </li>
        </ul>
        <p className="foot__copy">{t.copy}</p>
      </div>
    </footer>
  );
}
