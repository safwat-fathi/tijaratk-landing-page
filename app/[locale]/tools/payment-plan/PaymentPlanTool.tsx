"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { track } from "@/lib/analytics";
import { addMonths, todayISO } from "@/lib/tools/calc/dates";
import { Lang } from "@/lib/tools/calc/format";
import { buildPlan, Frequency, pctOf } from "@/lib/tools/calc/paymentPlan";
import { FixedCanvas } from "@/lib/tools/FixedCanvas";
import {
  ColorField,
  ExportBar,
  ImagePicker,
  NumberField,
  Section,
  SelectField,
  TextField,
  Toggle,
} from "@/lib/tools/ui";
import { useExport } from "@/lib/tools/useExport";
import { useStoredState } from "@/lib/tools/useStoredState";
import { useI18n, useScopedI18n } from "@/locales/client";

import { CardData, CardOption, copyFor, PlanCard, PlanPrint } from "./PlanCard";

type Opt = {
  downPct: number;
  handoverPct: number;
  years: number;
  frequency: Frequency;
};

const defaults = {
  outLang: "ar" as Lang,
  currency: "EGP",
  compound: "",
  unit: "",
  area: 150,
  price: 6_000_000,
  startDate: "",
  deliveryMonths: 36,
  maintenancePct: 8,
  optA: {
    downPct: 10,
    handoverPct: 0,
    years: 8,
    frequency: "quarterly",
  } as Opt,
  useB: true,
  optB: {
    downPct: 20,
    handoverPct: 0,
    years: 6,
    frequency: "quarterly",
  } as Opt,
  agentName: "",
  agentPhone: "",
  brand: "#0e6b6b",
};

export function PaymentPlanTool() {
  const t = useScopedI18n("tools.paymentPlan");
  const common = useI18n();
  const [s, setS] = useStoredState("tool.paymentPlan.v1", defaults);
  const [photo, setPhoto] = useState<string | null>(null);
  const [logo, setLogo] = useState<string | null>(null);
  const [agentPhoto, setAgentPhoto] = useState<string | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const interactedRef = useRef(false);
  const exp = useExport(cardRef, "payment-plan-offer", "payment-plan");

  const markInteracted = () => {
    if (interactedRef.current) return;
    interactedRef.current = true;
    track("tool_first_interact", { tool: "payment-plan" });
  };

  // Dates are never restored from storage: a stale contract date would silently skew every row.
  useEffect(() => setS((p) => ({ ...p, startDate: todayISO() })), [setS]);

  const set = <K extends keyof typeof defaults>(
    k: K,
    v: (typeof defaults)[K],
  ) => {
    markInteracted();
    setS((p) => ({ ...p, [k]: v }));
  };
  const setOpt = (k: "optA" | "optB", patch: Partial<Opt>) => {
    markInteracted();
    setS((p) => ({ ...p, [k]: { ...p[k], ...patch } }));
  };

  const data = useMemo<CardData | null>(() => {
    if (!s.startDate) return null;
    const c = copyFor(s.outLang);
    const handoverDate = addMonths(s.startDate, s.deliveryMonths);
    const make = (label: string, o: Opt): CardOption | null => {
      const plan = buildPlan({
        price: s.price,
        downPayment: pctOf(s.price, o.downPct),
        handover: pctOf(s.price, o.handoverPct),
        handoverDate,
        years: o.years,
        frequency: o.frequency,
        startDate: s.startDate,
      });
      return plan && { label, ...o, plan };
    };
    const [letterA, letterB] = s.outLang === "ar" ? ["أ", "ب"] : ["A", "B"];
    const option = c("card.option");
    const a = make(s.useB ? `${option} ${letterA}` : option, s.optA);
    const b = s.useB ? make(`${option} ${letterB}`, s.optB) : null;
    if (!a || (s.useB && !b)) return null;
    return {
      lang: s.outLang,
      brand: s.brand,
      currency: s.currency,
      compound: s.compound,
      unit: s.unit,
      area: s.area,
      price: s.price,
      startDate: s.startDate,
      deliveryMonths: s.deliveryMonths,
      maintenance: pctOf(s.price, s.maintenancePct),
      agentName: s.agentName,
      agentPhone: s.agentPhone,
      photo,
      logo,
      agentPhoto,
      options: b ? [a, b] : [a],
    };
  }, [s, photo, logo, agentPhoto]);

  const freqOptions = (
    ["monthly", "quarterly", "semiannual", "annual"] as const
  ).map((f) => ({ value: f, label: t(`freq.${f}`) }));
  const optionFields = (k: "optA" | "optB") => (
    <>
      <NumberField
        label={t("f.downPct")}
        value={s[k].downPct}
        onChange={(v) => setOpt(k, { downPct: v })}
        min={0}
        max={100}
      />
      <NumberField
        label={t("f.handoverPct")}
        value={s[k].handoverPct}
        onChange={(v) => setOpt(k, { handoverPct: v })}
        min={0}
        max={100}
      />
      <NumberField
        label={t("f.years")}
        value={s[k].years}
        onChange={(v) => setOpt(k, { years: v })}
        min={0}
        max={30}
      />
      <SelectField
        label={t("f.frequency")}
        value={s[k].frequency}
        onChange={(v) => setOpt(k, { frequency: v as Frequency })}
        options={freqOptions}
      />
    </>
  );

  return (
    <>
      <div className="print:hidden">
        <div className="head">
          <h1 className="h2">{t("title")}</h1>
          <p className="sub">{t("desc")}</p>
          <p className="by-hint mt-2">{common("common.privacyNote")}</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <Section title={t("sec.unit")}>
              <TextField
                label={t("f.compound")}
                value={s.compound}
                onChange={(v) => set("compound", v)}
              />
              <TextField
                label={t("f.unit")}
                value={s.unit}
                onChange={(v) => set("unit", v)}
              />
              <ImagePicker
                label={t("f.photo")}
                hint={t("hint.photo")}
                value={photo}
                onChange={setPhoto}
              />
            </Section>
            <Section title={t("sec.price")}>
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
              <NumberField
                label={t("f.area")}
                value={s.area}
                onChange={(v) => set("area", v)}
                min={0}
              />
              <NumberField
                label={t("f.delivery")}
                value={s.deliveryMonths}
                onChange={(v) => set("deliveryMonths", v)}
                min={0}
              />
              <NumberField
                label={t("f.maintenancePct")}
                value={s.maintenancePct}
                onChange={(v) => set("maintenancePct", v)}
                min={0}
                max={100}
              />
            </Section>
            <Section title={t("sec.optA")}>{optionFields("optA")}</Section>
            <Toggle
              label={t("f.useB")}
              checked={s.useB}
              onChange={(v) => set("useB", v)}
            />
            {s.useB && (
              <Section title={t("sec.optB")}>{optionFields("optB")}</Section>
            )}
            <Section title={t("sec.agent")}>
              <TextField
                label={t("f.agentName")}
                value={s.agentName}
                onChange={(v) => set("agentName", v)}
              />
              <TextField
                label={t("f.agentPhone")}
                value={s.agentPhone}
                onChange={(v) => set("agentPhone", v)}
                type="tel"
              />
              <ImagePicker
                label={t("f.logo")}
                value={logo}
                onChange={setLogo}
                max={600}
                png
              />
              <ImagePicker
                label={t("f.agentPhoto")}
                value={agentPhoto}
                onChange={setAgentPhoto}
                max={400}
              />
              <ColorField
                label={t("f.brand")}
                value={s.brand}
                onChange={(v) => set("brand", v)}
              />
              <SelectField
                label={t("f.outLang")}
                value={s.outLang}
                onChange={(v) => set("outLang", v as Lang)}
                options={[
                  { value: "ar", label: t("lang.ar") },
                  { value: "en", label: t("lang.en") },
                ]}
              />
            </Section>
          </div>

          <div className="space-y-3 lg:sticky lg:top-4 lg:self-start">
            {data ? (
              <>
                <FixedCanvas
                  ref={cardRef}
                  width={1080}
                  height={1350}
                  dir={s.outLang === "ar" ? "rtl" : "ltr"}
                >
                  <PlanCard d={data} />
                </FixedCanvas>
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
                <button
                  type="button"
                  onClick={() => {
                    track("tool_print", { tool: "payment-plan" });
                    window.print();
                  }}
                  className="by-btn by-btn--secondary w-full"
                >
                  {t("print")}
                </button>
              </>
            ) : (
              <div role="alert" className="by-alert by-alert--warning">
                <div className="by-alert__body">{t("invalid")}</div>
              </div>
            )}
          </div>
        </div>
      </div>
      {data && <PlanPrint d={data} />}
    </>
  );
}
