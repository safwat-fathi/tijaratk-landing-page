"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import type { Copy, Lang } from "@/lib/content";

import { Icon } from "./icons";

type NavbarProps = {
  t: Copy;
  lang: Lang;
};

export function Navbar({ t, lang }: Readonly<NavbarProps>) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() ?? (lang === "ar" ? "/ar" : "/");
  const other: Lang = lang === "ar" ? "en" : "ar";

  const barePath = pathname.replace(/^\/(ar|en)(?=\/|$)/, "") || "/";
  const isHome = barePath === "/";
  const isTools = barePath === "/tools" || barePath.startsWith("/tools/");

  const homeHref = lang === "ar" ? "/ar" : "/";
  const toolsHref = lang === "ar" ? "/ar/tools" : "/tools";
  const arPath = barePath === "/" ? "/ar" : `/ar${barePath}`;
  const otherHref = other === "ar" ? arPath : barePath;

  const resolveSectionHref = (hash: string) =>
    isHome ? hash : `${homeHref}${hash}`;

  return (
    <header
      className={
        open ? "by-nav by-nav--open print:hidden" : "by-nav print:hidden"
      }
    >
      <div className="by-nav__inner">
        {isHome ? (
          <a className="by-nav__brand" href="#top">
            {t.brand}
          </a>
        ) : (
          <Link className="by-nav__brand" href={homeHref}>
            {t.brand}
          </Link>
        )}
        <button
          type="button"
          className="by-nav__toggle"
          aria-expanded={open}
          aria-label={t.menuLabel}
          onClick={() => setOpen((prev) => !prev)}
        >
          <Icon name="menu" size={22} className="i-menu" />
          <Icon name="close" size={22} className="i-close" />
        </button>
        <nav
          className="by-nav__links-wrap"
          style={{ display: "contents" }}
          aria-label={t.navLabel}
        >
          <ul className="by-nav__links">
            {t.nav.map((item) => (
              <li key={item.href}>
                {isHome ? (
                  <a
                    className="by-nav__link"
                    href={item.href}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    className="by-nav__link"
                    href={resolveSectionHref(item.href)}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
            <li>
              <Link
                className="by-nav__link"
                href={toolsHref}
                aria-current={isTools ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {t.toolsLabel}
              </Link>
            </li>
          </ul>
        </nav>
        <div className="by-nav__actions">
          <Link
            className="by-lang"
            href={otherHref}
            hrefLang={other}
            lang={other}
          >
            <Icon name="globe" size={16} />
            {t.switchLabel}
          </Link>
        </div>
      </div>
    </header>
  );
}
