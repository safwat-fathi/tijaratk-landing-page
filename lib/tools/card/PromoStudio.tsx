"use client";

import { useRef, useState } from "react";

import { track } from "@/lib/analytics";
import { todayISO } from "@/lib/tools/calc/dates";
import { fmtDate, Lang } from "@/lib/tools/calc/format";
import { reminderIcs } from "@/lib/tools/calc/ics";
import {
  COMPLIANCE_RULES,
  isExpired,
  Market,
  missingFields,
} from "@/lib/tools/compliance/rules";
import { FixedCanvas } from "@/lib/tools/FixedCanvas";
import { dictionaries } from "@/lib/tools/meta";
import {
  ColorField,
  ExportBar,
  ImagePicker,
  NumberField,
  Section,
  SelectField,
  TextAreaField,
  TextField,
} from "@/lib/tools/ui";
import { useExport } from "@/lib/tools/useExport";
import { useStoredState } from "@/lib/tools/useStoredState";
import { useI18n, useScopedI18n } from "@/locales/client";

import { CardLayout, CardSize, PromoCard, PromoData, SIZES } from "./PromoCard";

const defaults = {
  template: "fnb" as PromoData["template"],
  size: "portrait" as CardSize,
  layout: "photoTop" as CardLayout,
  lang: "ar" as Lang,
  brand: "#0e6b6b",
  badge: "",
  title: "",
  subtitle: "",
  price: 0,
  oldPrice: 0,
  currency: "EGP",
  itemsText: "",
  validity: "",
  beds: 3,
  baths: 2,
  area: 0,
  phone: "",
  // compliance (only used in compliance mode)
  market: "dubai" as Market,
  permitNo: "",
  adLicenseNo: "",
  falNo: "",
  expiry: "",
};

/** Promo card maker; `mode="compliance"` locks the listing template and adds the permit block. */
export function PromoStudio({
  mode,
}: Readonly<{ mode: "promo" | "compliance" }>) {
  const t = useScopedI18n("tools.promo");
  const tc = useScopedI18n("tools.compliance");
  const common = useI18n();
  const compliance = mode === "compliance";
  const [s, setS] = useStoredState(
    `tool.${mode}.v1`,
    compliance ? { ...defaults, currency: "AED" } : defaults,
  );
  const [photo, setPhoto] = useState<string | null>(null);
  const [logo, setLogo] = useState<string | null>(null);
  const [qr, setQr] = useState<string | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const interactedRef = useRef(false);
  const trackTool = compliance ? "listing-compliance-card" : "promo-card";
  const exp = useExport(
    cardRef,
    compliance ? "listing-card" : "promo-card",
    trackTool,
  );
  const set = <K extends keyof typeof defaults>(
    k: K,
    v: (typeof defaults)[K],
  ) => {
    if (!interactedRef.current) {
      interactedRef.current = true;
      track("tool_first_interact", { tool: trackTool });
    }
    setS((p) => ({ ...p, [k]: v }));
  };

  const template = compliance ? "listing" : s.template;
  const data: PromoData = { ...s, template, photo, logo };

  const cd = dictionaries[s.lang] as Record<string, string>;
  const rules = COMPLIANCE_RULES[s.market];
  const values: Record<string, string | null> = {
    permitNo: s.permitNo,
    adLicenseNo: s.adLicenseNo,
    falNo: s.falNo,
    expiry: s.expiry,
    qr,
  };
  const missing = compliance ? missingFields(s.market, values) : [];
  const expired = compliance && isExpired(s.expiry || undefined, todayISO());
  const [W, H] = SIZES[s.size];

  const footer = !compliance ? undefined : (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 28,
        padding: "20px 56px",
        borderTop: `6px solid ${s.brand}`,
      }}
    >
      {qr && (
        <img
          src={qr}
          alt=""
          style={{ width: 150, height: 150, objectFit: "contain" }}
        />
      )}
      <div style={{ fontSize: 30, lineHeight: 1.45, fontWeight: 600 }}>
        {rules
          .filter((f) => f.kind !== "qr" && values[f.id])
          .map((f) => (
            <div key={f.id}>
              {cd[`tools.compliance.card.${f.id}`]}:{" "}
              <span dir="ltr" style={{ fontWeight: 800 }}>
                {f.kind === "date"
                  ? fmtDate(values[f.id]!, s.lang)
                  : values[f.id]}
              </span>
            </div>
          ))}
      </div>
    </div>
  );

  const downloadIcs = () => {
    const ics = reminderIcs({
      expiry: s.expiry,
      title: `${tc("reminderTitle")} ${s.expiry}`,
      description: s.title,
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = "permit-reminder.ics";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    track("tool_download_ics", { tool: "listing-compliance-card" });
  };

  const key = compliance ? "compliance" : "promo";
  const fieldLabel = (id: string, required: boolean) =>
    tc(`field.${id}` as "field.permitNo") + (required ? " *" : "");
  const blocked = missing.length > 0;

  return (
    <div>
      <div className="head">
        <h1 className="h2">{compliance ? tc("title") : t("title")}</h1>
        <p className="sub">{compliance ? tc("desc") : t("desc")}</p>
        <p className="by-hint mt-2">{common("common.privacyNote")}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <Section title={t("sec.content")}>
            {!compliance && (
              <SelectField
                label={t("f.template")}
                value={s.template}
                onChange={(v) => set("template", v as PromoData["template"])}
                options={[
                  { value: "fnb", label: t("template.fnb") },
                  { value: "listing", label: t("template.listing") },
                ]}
                wide
              />
            )}
            <TextField
              label={t("f.badge")}
              value={s.badge}
              onChange={(v) => set("badge", v)}
            />
            <TextField
              label={t("f.title")}
              value={s.title}
              onChange={(v) => set("title", v)}
            />
            <TextField
              label={
                template === "listing"
                  ? t("f.subtitleListing")
                  : t("f.subtitle")
              }
              value={s.subtitle}
              onChange={(v) => set("subtitle", v)}
              wide
            />
            <NumberField
              label={t("f.price")}
              value={s.price}
              onChange={(v) => set("price", v)}
              min={0}
            />
            <NumberField
              label={t("f.oldPrice")}
              value={s.oldPrice}
              onChange={(v) => set("oldPrice", v)}
              min={0}
            />
            <TextField
              label={t("f.currency")}
              value={s.currency}
              onChange={(v) => set("currency", v)}
              maxLength={6}
            />
            {template === "fnb" ? (
              <>
                <TextAreaField
                  label={t("f.items")}
                  value={s.itemsText}
                  onChange={(v) => set("itemsText", v)}
                  wide
                />
                <TextField
                  label={t("f.validity")}
                  value={s.validity}
                  onChange={(v) => set("validity", v)}
                  wide
                />
              </>
            ) : (
              <>
                <NumberField
                  label={t("f.beds")}
                  value={s.beds}
                  onChange={(v) => set("beds", v)}
                  min={0}
                />
                <NumberField
                  label={t("f.baths")}
                  value={s.baths}
                  onChange={(v) => set("baths", v)}
                  min={0}
                />
                <NumberField
                  label={t("f.area")}
                  value={s.area}
                  onChange={(v) => set("area", v)}
                  min={0}
                />
              </>
            )}
          </Section>

          <Section title={t("sec.design")}>
            <SelectField
              label={t("f.layout")}
              value={s.layout}
              onChange={(v) => set("layout", v as CardLayout)}
              options={(["photoTop", "fullPhoto", "bold"] as const).map(
                (v) => ({ value: v, label: t(`layout.${v}`) }),
              )}
            />
            <SelectField
              label={t("f.size")}
              value={s.size}
              onChange={(v) => set("size", v as CardSize)}
              options={(["square", "portrait", "story"] as const).map((v) => ({
                value: v,
                label: t(`size.${v}`),
              }))}
            />
            <ImagePicker
              label={t("f.photo")}
              value={photo}
              onChange={setPhoto}
            />
            <ImagePicker
              label={t("f.logo")}
              value={logo}
              onChange={setLogo}
              max={600}
              png
            />
            <TextField
              label={t("f.phone")}
              value={s.phone}
              onChange={(v) => set("phone", v)}
              type="tel"
            />
            <ColorField
              label={t("f.brand")}
              value={s.brand}
              onChange={(v) => set("brand", v)}
            />
            <SelectField
              label={t("f.outLang")}
              value={s.lang}
              onChange={(v) => set("lang", v as Lang)}
              options={[
                { value: "ar", label: t("lang.ar") },
                { value: "en", label: t("lang.en") },
              ]}
            />
          </Section>

          {compliance && (
            <Section title={tc("sec.compliance")}>
              <SelectField
                label={tc("f.market")}
                value={s.market}
                onChange={(v) =>
                  setS((p) => ({
                    ...p,
                    market: v as Market,
                    currency: v === "ksa" ? "SAR" : "AED",
                  }))
                }
                options={[
                  { value: "dubai", label: tc("market.dubai") },
                  { value: "ksa", label: tc("market.ksa") },
                ]}
                wide
              />
              {rules.map((f) =>
                f.kind === "qr" ? (
                  <ImagePicker
                    key={f.id}
                    label={`${tc("field.qr")}${f.required ? " *" : ""}`}
                    hint={tc("hint.qr")}
                    value={qr}
                    onChange={setQr}
                    max={800}
                    png
                  />
                ) : (
                  <TextField
                    key={f.id}
                    label={fieldLabel(f.id, f.required)}
                    type={f.kind === "date" ? "date" : "text"}
                    value={values[f.id] ?? ""}
                    onChange={(v) => set(f.id as "permitNo", v)}
                  />
                ),
              )}
              {expired && (
                <p role="alert" className="by-error sm:col-span-2">
                  {tc("expired")}
                </p>
              )}
              {s.expiry && !expired && (
                <button
                  type="button"
                  onClick={downloadIcs}
                  className="by-btn by-btn--secondary sm:col-span-2"
                >
                  {tc("reminder")}
                </button>
              )}
              <p className="by-hint sm:col-span-2">{tc("disclaimer")}</p>
            </Section>
          )}
        </div>

        <div className="space-y-3 lg:sticky lg:top-4 lg:self-start">
          <FixedCanvas
            key={`${key}-${W}x${H}`}
            ref={cardRef}
            width={W}
            height={H}
            dir={s.lang === "ar" ? "rtl" : "ltr"}
          >
            <PromoCard d={data} footer={footer} />
          </FixedCanvas>
          {blocked && (
            <p
              role="alert"
              className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800"
            >
              {tc("missing")}{" "}
              {missing
                .map((id) => tc(`field.${id}` as "field.permitNo"))
                .join("، ")}
            </p>
          )}
          <fieldset disabled={blocked} className={blocked ? "opacity-50" : ""}>
            <ExportBar
              busy={exp.busy}
              error={exp.error}
              onDownload={exp.download}
              onShare={exp.share}
              labels={{
                download: common("common.download"),
                share: common("common.share"),
                busy: common("common.exporting"),
              }}
            />
          </fieldset>
        </div>
      </div>
    </div>
  );
}
