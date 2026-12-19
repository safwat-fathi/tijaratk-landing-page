"use client";

import { useRef, useState } from "react";

import { track } from "@/lib/analytics";
import { currencyLabel, fmtNum } from "@/lib/tools/calc/format";
import {
  computeMargins,
  Economics,
  MarginInput,
} from "@/lib/tools/calc/margin";
import { VAT_PRESETS } from "@/lib/tools/presets";
import {
  NumberField,
  Section,
  SelectField,
  TextField,
  Toggle,
} from "@/lib/tools/ui";
import { useStoredState } from "@/lib/tools/useStoredState";
import { useCurrentLocale, useI18n, useScopedI18n } from "@/locales/client";

const defaults = {
  country: "eg",
  currency: "EGP",
  price: 200,
  priceIncludesVat: true,
  vatRate: 14,
  foodCost: 80,
  packaging: 5,
  commissionPct: 20,
  promoPct: 0,
  adFee: 0,
  feeVatIsCost: true,
  directDiscountPct: 0,
  targetMarginPct: 30,
  fixedCostsPerDay: 0,
};

export function MarginTool() {
  const t = useScopedI18n("tools.margin");
  const common = useI18n();
  const lang = useCurrentLocale();
  const [s, setS] = useStoredState("tool.margin.v1", defaults);
  const [copied, setCopied] = useState(false);
  const interactedRef = useRef(false);
  const set = <K extends keyof typeof defaults>(
    k: K,
    v: (typeof defaults)[K],
  ) => {
    if (!interactedRef.current) {
      interactedRef.current = true;
      track("tool_first_interact", { tool: "delivery-margin" });
    }
    setS((p) => ({ ...p, [k]: v }));
  };

  const input: MarginInput = { ...s };
  const r = computeMargins(input);
  const n = (v: number, d = 2) => fmtNum(v, lang, d);
  const cols = [
    { key: "dineIn", e: r.dineIn },
    { key: "direct", e: r.direct },
    { key: "aggregator", e: r.aggregator },
  ] as const;
  const rows: {
    label: string;
    get: (e: Economics) => string;
    strong?: boolean;
    negate?: boolean;
  }[] = [
    { label: t("row.net"), get: (e) => n(e.netRevenue) },
    { label: t("row.food"), get: (e) => `−${n(e.foodCost)}` },
    {
      label: t("row.pack"),
      get: (e) => (e.packaging ? `−${n(e.packaging)}` : "—"),
    },
    { label: t("row.fees"), get: (e) => (e.fees ? `−${n(e.fees)}` : "—") },
    { label: t("row.profit"), get: (e) => n(e.profit), strong: true },
    {
      label: t("row.margin"),
      get: (e) => `${n(e.marginPct, 1)}%`,
      strong: true,
    },
    {
      label: t("row.be"),
      get: (e) =>
        e.breakEvenOrders === null || s.fixedCostsPerDay <= 0
          ? "—"
          : n(e.breakEvenOrders, 0),
    },
  ];

  const colTitle = (k: (typeof cols)[number]["key"]) => t(`col.${k}`);
  const raise =
    r.adjustedPrice === null ? null : (r.adjustedPrice / s.price - 1) * 100;

  const summary = [
    `${t("title")} (${s.currency})`,
    ...cols.map(
      ({ key, e }) =>
        `${colTitle(key)}: ${n(e.profit)} / ${n(e.marginPct, 1)}%`,
    ),
    r.adjustedPrice === null
      ? t("adjusted.impossible")
      : `${t("adjusted.listAt")} ${n(r.adjustedPrice)}`,
  ].join("\n");

  const copy = async () => {
    await navigator.clipboard.writeText(summary);
    track("tool_copy_summary", { tool: "delivery-margin" });
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div>
      <div className="head">
        <h1 className="h2">{t("title")}</h1>
        <p className="sub">{t("desc")}</p>
        <p className="by-hint mt-2">{common("common.privacyNote")}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <Section title={t("sec.price")}>
            <SelectField
              label={t("f.country")}
              value={s.country}
              onChange={(v) => {
                const p = VAT_PRESETS.find((x) => x.id === v);
                setS((o) => ({
                  ...o,
                  country: v,
                  ...(p ? { vatRate: p.rate, currency: p.currency } : {}),
                }));
              }}
              options={[
                ...VAT_PRESETS.map((p) => ({
                  value: p.id,
                  label: t(`country.${p.id}`),
                })),
                { value: "custom", label: t("country.custom") },
              ]}
            />
            <NumberField
              label={t("f.vatRate")}
              value={s.vatRate}
              onChange={(v) =>
                setS((o) => ({ ...o, vatRate: v, country: "custom" }))
              }
              min={0}
              max={100}
            />
            <NumberField
              label={t("f.price")}
              value={s.price}
              onChange={(v) => set("price", v)}
              min={0}
            />
            <TextField
              label={t("f.currency")}
              value={s.currency}
              onChange={(v) => set("currency", v)}
              maxLength={6}
            />
            <Toggle
              label={t("f.priceIncludesVat")}
              checked={s.priceIncludesVat}
              onChange={(v) => set("priceIncludesVat", v)}
            />
          </Section>
          <Section title={t("sec.costs")}>
            <NumberField
              label={t("f.foodCost")}
              value={s.foodCost}
              onChange={(v) => set("foodCost", v)}
              min={0}
            />
            <NumberField
              label={t("f.packaging")}
              value={s.packaging}
              onChange={(v) => set("packaging", v)}
              min={0}
            />
          </Section>
          <Section title={t("sec.app")}>
            <NumberField
              label={t("f.commission")}
              hint={t("hint.commission")}
              value={s.commissionPct}
              onChange={(v) => set("commissionPct", v)}
              min={0}
              max={100}
            />
            <NumberField
              label={t("f.promo")}
              value={s.promoPct}
              onChange={(v) => set("promoPct", v)}
              min={0}
              max={100}
            />
            <NumberField
              label={t("f.adFee")}
              value={s.adFee}
              onChange={(v) => set("adFee", v)}
              min={0}
            />
            <NumberField
              label={t("f.directDiscount")}
              value={s.directDiscountPct}
              onChange={(v) => set("directDiscountPct", v)}
              min={0}
              max={100}
            />
            <Toggle
              label={t("f.feeVatIsCost")}
              checked={s.feeVatIsCost}
              onChange={(v) => set("feeVatIsCost", v)}
            />
          </Section>
          <Section title={t("sec.goal")}>
            <NumberField
              label={t("f.target")}
              value={s.targetMarginPct}
              onChange={(v) => set("targetMarginPct", v)}
              min={0}
              max={99}
            />
            <NumberField
              label={t("f.fixed")}
              value={s.fixedCostsPerDay}
              onChange={(v) => set("fixedCostsPerDay", v)}
              min={0}
            />
          </Section>
        </div>

        <div className="space-y-4 lg:sticky lg:top-4 lg:self-start">
          <div className="by-card by-card--flush overflow-x-auto">
            <table className="w-full min-w-[420px] text-sm">
              <caption className="p-4 text-start font-display font-semibold text-[var(--ink)]">
                {t("res.title")}{" "}
                <span className="font-sans font-normal text-[var(--ink-muted)]">
                  ({currencyLabel(s.currency, lang)})
                </span>
              </caption>
              <thead>
                <tr className="border-y border-[var(--line)] bg-[var(--surface-300)] text-[var(--ink-muted)]">
                  <th className="p-2.5 text-start" />
                  {cols.map(({ key }) => (
                    <th key={key} className="p-2.5 text-end font-semibold">
                      {colTitle(key)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label} className="border-b border-[var(--line)]">
                    <th
                      className={`p-2.5 text-start ${row.strong ? "font-semibold text-[var(--ink)]" : "font-normal text-[var(--ink-muted)]"}`}
                    >
                      {row.label}
                    </th>
                    {cols.map(({ key, e }) => (
                      <td
                        key={key}
                        className={`p-2.5 text-end tabular-nums ${row.strong ? "font-semibold" : ""} ${row.strong && e.profit < 0 ? "text-[var(--danger)]" : ""}`}
                      >
                        <bdi dir="ltr">{row.get(e)}</bdi>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            {cols.some(({ e }) => e.profit < 0) && (
              <p
                role="alert"
                className="border-t border-[var(--danger)] bg-[var(--danger-soft)] p-3 text-sm text-[var(--danger)]"
              >
                ⚠ {t("loss")}:{" "}
                {cols
                  .filter(({ e }) => e.profit < 0)
                  .map(({ key }) => colTitle(key))
                  .join("، ")}
              </p>
            )}
          </div>

          <div className="by-card border-[var(--brand)] bg-[var(--brand-soft)]">
            <h2 className="font-display font-semibold text-[var(--brand-text)]">
              {t("adjusted.title")} ({n(s.targetMarginPct, 0)}%)
            </h2>
            {r.adjustedPrice === null ? (
              <p className="mt-1 text-sm text-[var(--ink)]">
                {t("adjusted.impossible")}
              </p>
            ) : (
              <p className="mt-1 text-[var(--ink)]">
                {t("adjusted.listAt")}{" "}
                <strong className="font-display text-2xl text-[var(--brand-text)]">
                  <bdi dir="ltr">{n(r.adjustedPrice)}</bdi>{" "}
                  {currencyLabel(s.currency, lang)}
                </strong>
                {raise !== null && (
                  <span className="text-sm text-[var(--ink-muted)]">
                    {" "}
                    (
                    <bdi dir="ltr">
                      {raise >= 0 ? "+" : "−"}
                      {n(Math.abs(raise), 1)}%
                    </bdi>{" "}
                    {t("adjusted.vs")})
                  </span>
                )}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={copy}
            className="by-btn by-btn--primary by-btn--lg w-full"
          >
            {copied ? t("copied") : t("copy")}
          </button>

          <div className="faq">
            <details>
              <summary>{t("assume.title")}</summary>
              <p>{t("assume.body")}</p>
            </details>
          </div>
        </div>
      </div>
    </div>
  );
}
