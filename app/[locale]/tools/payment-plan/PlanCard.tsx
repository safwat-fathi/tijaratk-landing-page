import { addMonths } from "@/lib/tools/calc/dates";
import {
  currencyLabel,
  fmtDate,
  fmtMonth,
  fmtNum,
  Lang,
} from "@/lib/tools/calc/format";
import { Frequency, Plan, PlanRow } from "@/lib/tools/calc/paymentPlan";
import { dictionaries } from "@/lib/tools/meta";

export type CardOption = {
  label: string;
  downPct: number;
  handoverPct: number;
  years: number;
  frequency: Frequency;
  plan: Plan;
};

export type CardData = {
  lang: Lang;
  brand: string;
  currency: string;
  compound: string;
  unit: string;
  area: number;
  price: number;
  startDate: string;
  deliveryMonths: number;
  maintenance: number;
  agentName: string;
  agentPhone: string;
  photo: string | null;
  logo: string | null;
  agentPhoto: string | null;
  options: CardOption[];
};

export const copyFor = (lang: Lang) => (k: string) =>
  (dictionaries[lang] as Record<string, string>)[`tools.paymentPlan.${k}`];

export const money = (n: number, d: CardData) =>
  `${fmtNum(n, d.lang)} ${currencyLabel(d.currency, d.lang)}`;
export const deliveryDate = (d: CardData) =>
  addMonths(d.startDate, d.deliveryMonths);

export function PlanCard({ d }: Readonly<{ d: CardData }>) {
  const c = copyFor(d.lang);
  const font = d.lang === "ar" ? "font-arabic" : "font-latin";
  const stat = (label: string, value: string) => (
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: 26, color: "#6b7280" }}>{label}</div>
      <div style={{ fontSize: 34, fontWeight: 700, color: "#111827" }}>
        {value}
      </div>
    </div>
  );

  return (
    <div
      className={font}
      style={{
        width: 1080,
        height: 1350,
        display: "flex",
        flexDirection: "column",
        background: "#fff",
      }}
    >
      <div
        style={{
          height: 400,
          position: "relative",
          background: d.photo ? `url(${d.photo}) center / cover` : d.brand,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(0,0,0,.7), rgba(0,0,0,0) 70%)",
          }}
        />
        {d.logo && (
          <img
            src={d.logo}
            alt=""
            style={{
              position: "absolute",
              top: 36,
              insetInlineStart: 48,
              height: 110,
              maxWidth: 260,
              objectFit: "contain",
              background: "#fff",
              borderRadius: 20,
              padding: 10,
            }}
          />
        )}
        <div
          style={{
            position: "absolute",
            bottom: 32,
            insetInlineStart: 48,
            insetInlineEnd: 48,
            color: "#fff",
          }}
        >
          <div style={{ fontSize: 28, opacity: 0.9 }}>{c("card.offer")}</div>
          <div style={{ fontSize: 62, fontWeight: 800, lineHeight: 1.15 }}>
            {d.compound || "—"}
          </div>
          <div style={{ fontSize: 34 }}>{d.unit}</div>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          gap: 24,
          padding: "28px 48px",
          borderBottom: "2px solid #f3f4f6",
        }}
      >
        {stat(c("card.price"), money(d.price, d))}
        {stat(c("card.area"), `${fmtNum(d.area, d.lang)} ${c("card.sqm")}`)}
        {stat(
          c("card.perSqm"),
          d.area > 0 ? fmtNum(Math.round(d.price / d.area), d.lang) : "—",
        )}
        {stat(c("card.delivery"), fmtMonth(deliveryDate(d), d.lang))}
      </div>

      <div style={{ display: "flex", gap: 24, padding: "28px 48px", flex: 1 }}>
        {d.options.map((o) => {
          const line = (label: string, value: string, sub?: string) => (
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 24, color: "#6b7280" }}>{label}</div>
              <div style={{ fontSize: 34, fontWeight: 700, color: "#111827" }}>
                {value}
              </div>
              {sub && (
                <div style={{ fontSize: 24, color: "#6b7280" }}>{sub}</div>
              )}
            </div>
          );
          const every = c(`card.every.${o.frequency}`);
          const down = o.plan.rows[0];
          const handover = o.plan.rows.find((r) => r.kind === "handover");
          return (
            <div
              key={o.label}
              style={{
                flex: 1,
                border: `3px solid ${d.brand}`,
                borderRadius: 28,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  background: d.brand,
                  color: "#fff",
                  fontSize: 34,
                  fontWeight: 800,
                  padding: "14px 28px",
                }}
              >
                {o.label}
              </div>
              <div style={{ padding: "20px 28px" }}>
                {line(
                  c("card.down"),
                  `${fmtNum(o.downPct, d.lang)}%`,
                  money(down.amount, d),
                )}
                {line(
                  c("card.installments"),
                  money(o.plan.installment, d),
                  `${every} · ${fmtNum(o.years, d.lang)} ${c("card.years")} (${fmtNum(o.plan.count, d.lang)})`,
                )}
                {handover &&
                  line(
                    c("card.handover"),
                    `${fmtNum(o.handoverPct, d.lang)}%`,
                    money(handover.amount, d),
                  )}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ padding: "0 48px 12px", fontSize: 24, color: "#6b7280" }}>
        {d.maintenance > 0 &&
          `${c("card.maintenance")}: ${money(d.maintenance, d)} · `}
        {c("card.note")}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 24,
          background: d.brand,
          color: "#fff",
          padding: "22px 48px",
          height: 150,
        }}
      >
        {d.agentPhoto && (
          <img
            src={d.agentPhoto}
            alt=""
            style={{
              width: 100,
              height: 100,
              borderRadius: "50%",
              objectFit: "cover",
              border: "4px solid #fff",
            }}
          />
        )}
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 40, fontWeight: 800 }}>{d.agentName}</div>
        </div>
        <div dir="ltr" style={{ fontSize: 44, fontWeight: 800 }}>
          {d.agentPhone}
        </div>
      </div>
    </div>
  );
}

function rowLabel(r: PlanRow, d: CardData) {
  const c = copyFor(d.lang);
  if (r.kind === "down") return c("card.down");
  if (r.kind === "handover") return c("card.handover");
  return `${c("card.installmentN")} ${fmtNum(r.n ?? 0, d.lang)}`;
}

/** Full schedule for A4 printing / saving as PDF. Visible only when printing. */
export function PlanPrint({ d }: Readonly<{ d: CardData }>) {
  const c = copyFor(d.lang);
  return (
    <div
      dir={d.lang === "ar" ? "rtl" : "ltr"}
      className={`${d.lang === "ar" ? "font-arabic" : "font-latin"} hidden text-gray-900 print:block`}
    >
      <h1 className="text-2xl font-bold" style={{ color: d.brand }}>
        {d.compound} — {d.unit}
      </h1>
      <p className="mt-1 text-sm">
        {c("card.price")}: {money(d.price, d)} · {c("card.area")}:{" "}
        {fmtNum(d.area, d.lang)} {c("card.sqm")} · {c("card.delivery")}:{" "}
        {fmtDate(deliveryDate(d), d.lang)}
      </p>
      {d.options.map((o) => (
        <section key={o.label} className="mt-6 break-before-auto">
          <h2 className="text-lg font-bold" style={{ color: d.brand }}>
            {o.label}
          </h2>
          <table className="mt-2 w-full border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-gray-400 text-start">
                <th className="py-1 text-start">{c("card.date")}</th>
                <th className="py-1 text-start">{c("card.payment")}</th>
                <th className="py-1 text-end">{c("card.amount")}</th>
              </tr>
            </thead>
            <tbody>
              {o.plan.rows.map((r, i) => (
                <tr
                  key={i}
                  className="break-inside-avoid border-b border-gray-200"
                >
                  <td className="py-1">{fmtDate(r.date, d.lang)}</td>
                  <td className="py-1">{rowLabel(r, d)}</td>
                  <td className="py-1 text-end">{money(r.amount, d)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-gray-400 font-bold">
                <td className="py-1" colSpan={2}>
                  {c("card.total")}
                </td>
                <td className="py-1 text-end">
                  {money(
                    o.plan.rows.reduce((s, r) => s + r.amount, 0),
                    d,
                  )}
                </td>
              </tr>
            </tfoot>
          </table>
        </section>
      ))}
      {d.maintenance > 0 && (
        <p className="mt-4 text-sm">
          {c("card.maintenance")}: {money(d.maintenance, d)}
        </p>
      )}
      <p className="mt-4 text-xs text-gray-500">{c("card.note")}</p>
      <p className="mt-2 text-sm font-semibold">
        {d.agentName} · <span dir="ltr">{d.agentPhone}</span>
      </p>
    </div>
  );
}
