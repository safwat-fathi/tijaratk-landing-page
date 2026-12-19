import { appendFile, mkdir } from "node:fs/promises";

export type Lead = {
  name: string;
  phone: string;
  service: string;
  message: string;
};
export type Field = "name" | "phone" | "message";
export type Validation =
  | { ok: true; spam: boolean; lead: Lead }
  | { ok: false; errors: Partial<Record<Field, "required" | "invalid">> };

export const SERVICES = [
  "web",
  "mobile",
  "store",
  "erp",
  "automation",
  "tool-request",
  "other",
];
const PHONE = /^\+?[\d\s-]{7,20}$/;

const str = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

/** Honeypot check: returns true if the hidden honeypot field contains any data. */
export function hasHoneypot(body: unknown): boolean {
  if (!body || typeof body !== "object") return false;
  const b = body as Record<string, unknown>;
  if (typeof b.website === "string") return b.website.trim() !== "";
  return Boolean(b.website);
}

/** Trust boundary: everything from the request body goes through here. */
export function validate(body: unknown): Validation {
  const b = (body && typeof body === "object" ? body : {}) as Record<
    string,
    unknown
  >;
  const lead: Lead = {
    name: str(b.name, 100),
    phone: str(b.phone, 20),
    service: SERVICES.includes(str(b.service, 20)) ? str(b.service, 20) : "",
    message: str(b.message, 2000),
  };
  const errors: Partial<Record<Field, "required" | "invalid">> = {};
  if (!lead.name) errors.name = "required";
  if (!lead.phone) errors.phone = "required";
  else if (!PHONE.test(lead.phone)) errors.phone = "invalid";
  if (lead.service === "tool-request" && !lead.message) {
    errors.message = "required";
  }
  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, spam: hasHoneypot(body), lead };
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

async function sendBrevo(lead: Lead) {
  const {
    BREVO_API_KEY,
    MAIL_FROM = "hello@tijaratk.com",
    MAIL_TO = "hello@tijaratk.com",
  } = process.env;
  if (!BREVO_API_KEY) throw new Error("BREVO_API_KEY not set");
  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": BREVO_API_KEY,
      "content-type": "application/json",
      accept: "application/json",
    },
    body: JSON.stringify({
      sender: { name: "Tijaratk website", email: MAIL_FROM },
      to: [{ email: MAIL_TO }],
      subject: `${lead.service === "tool-request" ? "New tool request" : "New lead"}: ${lead.name.replace(/[\r\n]+/g, " ")}`,
      htmlContent:
        `<p><b>Name:</b> ${esc(lead.name)}</p><p><b>Phone:</b> ${esc(lead.phone)}</p>` +
        `<p><b>Service:</b> ${esc(lead.service || "-")}</p><p><b>Message:</b><br>${esc(lead.message || "-").replace(/\n/g, "<br>")}</p>`,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Brevo ${res.status}: ${await res.text()}`);
}

/** Emails the lead; on any failure appends it to data/leads.jsonl so it is never lost. */
export async function sendLead(lead: Lead) {
  try {
    await sendBrevo(lead);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error(
      "sendLead failed, saving to data/leads.jsonl:",
      (err as Error).message,
    );
    await mkdir("data", { recursive: true });
    await appendFile(
      "data/leads.jsonl",
      JSON.stringify({ at: new Date().toISOString(), ...lead }) + "\n",
    );
  }
}
