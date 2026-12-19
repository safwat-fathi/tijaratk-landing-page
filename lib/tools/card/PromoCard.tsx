import { CSSProperties, ReactNode } from "react";

import { currencyLabel, fmtNum, Lang } from "@/lib/tools/calc/format";
import { dictionaries } from "@/lib/tools/meta";

export const SIZES = {
  square: [1080, 1080],
  portrait: [1080, 1350],
  story: [1080, 1920],
} as const;
export type CardSize = keyof typeof SIZES;
export type CardLayout = "photoTop" | "fullPhoto" | "bold";

export type PromoData = {
  template: "fnb" | "listing";
  size: CardSize;
  layout: CardLayout;
  lang: Lang;
  brand: string;
  badge: string;
  title: string;
  subtitle: string;
  price: number;
  oldPrice: number;
  currency: string;
  itemsText: string;
  validity: string;
  beds: number;
  baths: number;
  area: number;
  phone: string;
  photo: string | null;
  logo: string | null;
};

type Theme = {
  fg: string;
  muted: string;
  accent: string;
  photoBg: string;
  bold: boolean;
};

function themeOf(d: PromoData): Theme {
  const onPhoto = d.layout !== "photoTop"; // light text on dark backgrounds
  return {
    fg: onPhoto ? "#fff" : "#111827",
    muted: onPhoto ? "rgba(255,255,255,.85)" : "#6b7280",
    accent: onPhoto ? "#fff" : d.brand,
    photoBg: d.photo ? `url(${d.photo}) center / cover` : d.brand,
    bold: d.layout === "bold",
  };
}

const copy = (lang: Lang) => (k: string) =>
  (dictionaries[lang] as Record<string, string>)[`tools.promo.card.${k}`];

function TopRow({ d, th }: Readonly<{ d: PromoData; th: Theme }>) {
  const inset = th.bold ? 80 : 56;
  return (
    <div
      style={{
        position: "absolute",
        top: th.bold ? 80 : 40,
        insetInlineStart: inset,
        insetInlineEnd: inset,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
      }}
    >
      {d.logo ? (
        <img
          src={d.logo}
          alt=""
          style={{
            height: 96,
            maxWidth: 240,
            objectFit: "contain",
            background: "#fff",
            borderRadius: 18,
            padding: 8,
          }}
        />
      ) : (
        <span />
      )}
      {d.badge && (
        <div
          style={{
            background: th.bold ? "#fff" : d.brand,
            color: th.bold ? d.brand : "#fff",
            padding: "10px 30px",
            borderRadius: 999,
            fontSize: 36,
            fontWeight: 800,
          }}
        >
          {d.badge}
        </div>
      )}
    </div>
  );
}

function Details({ d, th }: Readonly<{ d: PromoData; th: Theme }>) {
  const c = copy(d.lang);
  const n = (v: number) => fmtNum(v, d.lang);
  if (d.template === "listing") {
    const chips = [
      d.beds > 0 && `${n(d.beds)} ${c("beds")}`,
      d.baths > 0 && `${n(d.baths)} ${c("baths")}`,
      d.area > 0 && `${n(d.area)} ${c("sqm")}`,
    ].filter(Boolean);
    return (
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        {chips.map((x) => (
          <span
            key={String(x)}
            style={{
              fontSize: 36,
              fontWeight: 700,
              padding: "8px 26px",
              borderRadius: 999,
              border: `3px solid ${th.accent}`,
              color: th.accent,
            }}
          >
            {x}
          </span>
        ))}
      </div>
    );
  }
  const lines = d.itemsText
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(0, 6);
  return (
    <ul
      style={{
        margin: 0,
        padding: 0,
        listStyle: "none",
        fontSize: 42,
        lineHeight: 1.5,
      }}
    >
      {lines.map((l) => (
        <li key={l}>
          <span style={{ color: th.accent, fontWeight: 900 }}>•</span> {l}
        </li>
      ))}
    </ul>
  );
}

function Price({ d, th }: Readonly<{ d: PromoData; th: Theme }>) {
  const n = (v: number) => fmtNum(v, d.lang);
  return (
    <>
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 24,
          flexWrap: "wrap",
        }}
      >
        <span
          style={{
            fontSize: 100,
            fontWeight: 900,
            color: th.accent,
            lineHeight: 1,
          }}
        >
          {n(d.price)}{" "}
          <span style={{ fontSize: 48 }}>
            {currencyLabel(d.currency, d.lang)}
          </span>
        </span>
        {d.oldPrice > 0 && (
          <span
            style={{
              fontSize: 46,
              textDecoration: "line-through",
              color: th.muted,
            }}
          >
            {n(d.oldPrice)}
          </span>
        )}
      </div>
      {d.validity && (
        <div style={{ fontSize: 32, color: th.muted }}>{d.validity}</div>
      )}
    </>
  );
}

function PhoneStrip({ d }: Readonly<{ d: PromoData }>) {
  const stripBg: Record<CardLayout, string> = {
    photoTop: d.brand,
    fullPhoto: "rgba(0,0,0,.55)",
    bold: "rgba(0,0,0,.18)",
  };
  const style: CSSProperties = {
    position: "relative",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "24px 56px",
    background: stripBg[d.layout],
    color: "#fff",
    fontSize: 38,
    fontWeight: 700,
  };
  return (
    <div style={style}>
      <span>{copy(d.lang)("contact")}</span>
      <span dir="ltr" style={{ fontSize: 52, fontWeight: 900 }}>
        {d.phone}
      </span>
    </div>
  );
}

function PhotoBlock({
  d,
  th,
  h,
}: Readonly<{ d: PromoData; th: Theme; h: number }>) {
  if (d.layout === "fullPhoto") {
    return (
      <>
        <div
          style={{ position: "absolute", inset: 0, background: th.photoBg }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(0,0,0,.85) 10%, rgba(0,0,0,.1) 70%)",
          }}
        />
      </>
    );
  }
  if (th.bold) {
    return (
      <div
        style={{
          margin: "56px 56px 0",
          height: h * 0.34,
          borderRadius: 36,
          background: th.photoBg,
          flexShrink: 0,
        }}
      />
    );
  }
  return (
    <div style={{ height: h * 0.4, background: th.photoBg, flexShrink: 0 }} />
  );
}

/**
 * One card engine for promo and listing cards. `footer` is rendered full-width at the very
 * bottom on a solid white background (used for the locked compliance block).
 */
export function PromoCard({
  d,
  footer,
}: Readonly<{ d: PromoData; footer?: ReactNode }>) {
  const [W, H] = SIZES[d.size];
  const th = themeOf(d);

  return (
    <div
      className={d.lang === "ar" ? "font-arabic" : "font-latin"}
      style={{
        width: W,
        height: H,
        position: "relative",
        display: "flex",
        flexDirection: "column",
        background: th.bold ? d.brand : "#fff",
        color: th.fg,
      }}
    >
      <PhotoBlock d={d} th={th} h={H} />
      <TopRow d={d} th={th} />

      <div
        style={{
          position: "relative",
          flex: 1,
          minHeight: 0,
          padding: "36px 56px",
          display: "flex",
          flexDirection: "column",
          gap: 16,
          justifyContent: d.layout === "fullPhoto" ? "flex-end" : "flex-start",
        }}
      >
        <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.15 }}>
          {d.title}
        </div>
        {d.subtitle && (
          <div style={{ fontSize: 40, color: th.muted }}>{d.subtitle}</div>
        )}
        <Details d={d} th={th} />
        <div style={{ flex: d.layout === "fullPhoto" ? undefined : 1 }} />
        <Price d={d} th={th} />
      </div>

      {d.phone && <PhoneStrip d={d} />}
      {footer && (
        <div
          style={{ position: "relative", background: "#fff", color: "#111827" }}
        >
          {footer}
        </div>
      )}
    </div>
  );
}
